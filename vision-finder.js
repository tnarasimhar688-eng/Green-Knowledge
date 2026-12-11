/**
 * Botanical Visual Specimen Finder
 * Supports live camera capture (getUserMedia), image upload / drag-and-drop,
 * built-in specimen snapshots, real pixel HSV/pigment/chlorophyll extraction,
 * and progressive MobileNet classification (when CDN is reachable).
 */

window.VisionFinder = (function () {
  let mediaStream = null;
  let facingMode = 'environment';
  let mobilenetModelPromise = null;

  function hexToRgb(hex) {
    const clean = (hex || '#2D6A4F').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgbToHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()
    );
  }

  function rgbToHsv(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    const s = max === 0 ? 0 : d / max;
    const v = max;

    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: h * 360, s: s * 100, v: v * 100 };
  }

  function classifyColorFamily(r, g, b) {
    const { h, s, v } = rgbToHsv(r, g, b);
    if (s < 18 && v > 72) return 'white';
    if (s < 16 && v <= 72) return 'green';
    if (h >= 340 || h < 15) return s > 45 && v > 70 && r > 200 && g < 160 ? 'red' : s < 55 && v > 70 ? 'pink' : 'red';
    if (h >= 15 && h < 42) return 'orange';
    if (h >= 42 && h < 72) return 'yellow';
    if (h >= 72 && h < 168) return 'green';
    if (h >= 168 && h < 252) return 'blue';
    if (h >= 252 && h < 312) return 'purple';
    return 'pink';
  }

  function colorDistance(rgb1, rgb2) {
    const dr = rgb1.r - rgb2.r;
    const dg = rgb1.g - rgb2.g;
    const db = rgb1.b - rgb2.b;
    return Math.sqrt(dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11);
  }

  function analyzeImageElement(imgEl) {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(imgEl, 0, 0, size, size);

    const { data } = ctx.getImageData(0, 0, size, size);
    const buckets = new Map();
    let greenPixels = 0;
    let warmChromaPixels = 0;
    let totalSaturation = 0;
    let totalPixels = 0;
    let edgeSum = 0;

    // Focus slightly more weight on center 75% subject region
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        if (a < 128) continue;

        const inCenter = x > size * 0.14 && x < size * 0.86 && y > size * 0.14 && y < size * 0.86;
        const weight = inCenter ? 2 : 1;

        const { h, s, v } = rgbToHsv(r, g, b);
        totalPixels += weight;
        totalSaturation += s * weight;

        if (h >= 70 && h <= 165 && s >= 20 && v >= 15) {
          greenPixels += weight;
        }
        if (((h >= 0 && h < 65) || h >= 270) && s >= 35 && v >= 30) {
          warmChromaPixels += weight;
        }

        // Ignore extreme dark shadows and blown-out cream backgrounds for dominant subject swatches
        const isBackgroundLike = (v > 93 && s < 10) || v < 10;
        if (!isBackgroundLike) {
          const qr = Math.round(r / 24) * 24;
          const qg = Math.round(g / 24) * 24;
          const qb = Math.round(b / 24) * 24;
          const key = `${qr},${qg},${qb}`;
          const prev = buckets.get(key) || { count: 0, rSum: 0, gSum: 0, bSum: 0 };
          prev.count += weight;
          prev.rSum += r * weight;
          prev.gSum += g * weight;
          prev.bSum += b * weight;
          buckets.set(key, prev);
        }

        if (x < size - 1 && y < size - 1) {
          const idxR = (y * size + (x + 1)) * 4;
          const lum1 = 0.299 * r + 0.587 * g + 0.114 * b;
          const lum2 = 0.299 * data[idxR] + 0.587 * data[idxR + 1] + 0.114 * data[idxR + 2];
          edgeSum += Math.abs(lum1 - lum2);
        }
      }
    }

    const sortedBuckets = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
    const dominantPalette = [];
    for (const bucket of sortedBuckets) {
      const avg = {
        r: Math.round(bucket.rSum / bucket.count),
        g: Math.round(bucket.gSum / bucket.count),
        b: Math.round(bucket.bSum / bucket.count)
      };
      // Ensure distinct palette swatches
      if (dominantPalette.every((p) => colorDistance(p, avg) > 36)) {
        dominantPalette.push({
          ...avg,
          hex: rgbToHex(avg.r, avg.g, avg.b),
          family: classifyColorFamily(avg.r, avg.g, avg.b)
        });
      }
      if (dominantPalette.length >= 4) break;
    }

    if (dominantPalette.length === 0) {
      dominantPalette.push({ r: 45, g: 106, b: 79, hex: '#2D6A4F', family: 'green' });
    }

    const primaryColor = dominantPalette[0];
    const greenRatio = totalPixels ? greenPixels / totalPixels : 0;
    const warmRatio = totalPixels ? warmChromaPixels / totalPixels : 0;
    const avgSaturation = totalPixels ? totalSaturation / totalPixels : 0;
    const textureDensity = edgeSum / (size * size);

    return {
      dominantPalette,
      primaryFamily: primaryColor.family,
      greenRatio,
      warmRatio,
      avgSaturation,
      textureDensity
    };
  }

  function tryLoadMobileNet() {
    if (mobilenetModelPromise) return mobilenetModelPromise;
    if (!window.mobilenet) return Promise.resolve(null);
    mobilenetModelPromise = window.mobilenet
      .load({ version: 2, alpha: 0.5 })
      .catch(() => null);
    return mobilenetModelPromise;
  }

  async function extractSemanticLabels(imgEl, filenameHint) {
    const tokens = [];
    if (filenameHint) {
      const cleanName = filenameHint
        .replace(/\.[^/.]+$/, '')
        .toLowerCase()
        .replace(/[-_]+/g, ' ');
      tokens.push(...cleanName.split(/\s+/).filter((t) => t.length > 2));
    }

    // Try MobileNet only if script is already available, with a strict 2.2s timeout
    if (window.mobilenet) {
      try {
        const model = await Promise.race([
          tryLoadMobileNet(),
          new Promise((resolve) => setTimeout(() => resolve(null), 2200))
        ]);
        if (model) {
          const preds = await model.classify(imgEl, 5);
          preds.forEach((p) => {
            p.className
              .toLowerCase()
              .split(/[,\s]+/)
              .filter((w) => w.length > 2)
              .forEach((w) => tokens.push(w));
          });
          return { tokens: Array.from(new Set(tokens)), mlPredictions: preds };
        }
      } catch (_err) {
        // Silent graceful fallback to deterministic pixel vision
      }
    }

    return { tokens: Array.from(new Set(tokens)), mlPredictions: [] };
  }

  function matchSpecimens(analysis, semantic, specimens, domainHint) {
    const { dominantPalette, primaryFamily, greenRatio, warmRatio } = analysis;
    const tokens = semantic.tokens || [];

    const scored = specimens
      .filter((s) => !domainHint || domainHint === 'all' || s.domain === domainHint)
      .map((specimen) => {
        let score = 0;
        const reasons = [];

        // 1. Pigment palette proximity (0–44 pts)
        const specColors = (specimen.dominantColors || ['#2D6A4F']).map(hexToRgb);
        let bestDist = Infinity;
        for (const imgColor of dominantPalette.slice(0, 3)) {
          for (const sc of specColors) {
            const d = colorDistance(imgColor, sc);
            if (d < bestDist) bestDist = d;
          }
        }
        const paletteScore = Math.max(0, 44 - bestDist * 0.25);
        score += paletteScore;
        if (paletteScore > 26) {
          reasons.push(`Pigment harmony (${dominantPalette[0].hex})`);
        }

        // 2. Color family alignment (0–24 pts)
        const paletteFamilies = dominantPalette.map((p) => p.family);
        if (specimen.colorFamily === primaryFamily) {
          score += 24;
          reasons.push(`Primary ${primaryFamily} spectrum`);
        } else if (paletteFamilies.includes(specimen.colorFamily)) {
          score += 14;
          reasons.push(`Secondary ${specimen.colorFamily} tone`);
        }

        // 3. Chlorophyll vs Floral/Produce chroma heuristic (0–18 pts)
        if (greenRatio > 0.42 && warmRatio < 0.25) {
          if (specimen.domain === 'plants' || (specimen.domain === 'vegetables' && specimen.colorFamily === 'green')) {
            score += 18;
            reasons.push('High chlorophyll foliage signature');
          }
        } else if (warmRatio > 0.28) {
          if (specimen.domain === 'flowers' || specimen.domain === 'fruits' || specimen.colorFamily !== 'green') {
            score += 16;
            reasons.push('Vibrant floral/fruit pigment profile');
          }
        } else {
          score += 8;
        }

        // 4. Semantic / MobileNet / Filename match (0–55 pts)
        if (tokens.length > 0) {
          const hay = [
            specimen.commonName,
            specimen.scientificName,
            specimen.categoryName,
            specimen.domain,
            ...(specimen.keywords || []),
            ...(specimen.localNames || [])
          ]
            .join(' ')
            .toLowerCase();

          let matchedToken = null;
          for (const tok of tokens) {
            if (hay.includes(tok)) {
              matchedToken = tok;
              break;
            }
          }
          if (matchedToken) {
            score += 50;
            reasons.unshift(`Visual label match: "${matchedToken}"`);
          }
        }

        return {
          specimen,
          rawScore: score,
          reasons: reasons.slice(0, 3)
        };
      });

    scored.sort((a, b) => b.rawScore - a.rawScore);

    // Normalize top scores cleanly into 62%–97% confidence display
    const maxRaw = scored[0] ? Math.max(scored[0].rawScore, 1) : 100;
    return scored.slice(0, 6).map((item, idx) => {
      const normalized = Math.min(97, Math.max(54, Math.round((item.rawScore / maxRaw) * 94 - idx * 3)));
      return {
        specimen: item.specimen,
        confidence: normalized,
        reasons: item.reasons.length ? item.reasons : ['Botanical pigment & form correlation']
      };
    });
  }

  async function startCamera(videoEl) {
    stopCamera();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Camera API is unavailable in this browser context. Please upload a photo or use a sample snapshot.');
    }
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: facingMode },
        width: { ideal: 1280 },
        height: { ideal: 960 }
      },
      audio: false
    });
    videoEl.srcObject = mediaStream;
    await videoEl.play();
    return mediaStream;
  }

  function stopCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
  }

  function toggleFacingMode() {
    facingMode = facingMode === 'environment' ? 'user' : 'environment';
    return facingMode;
  }

  function captureVideoFrame(videoEl) {
    const canvas = document.createElement('canvas');
    canvas.width = videoEl.videoWidth || 640;
    canvas.height = videoEl.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.9);
  }

  /**
   * Renders a clean, realistic specimen plate snapshot onto a PNG dataURL
   * so built-in demo test snapshots pass through the exact same pixel analyzer.
   */
  function createDemoSnapshotDataUrl(specimen) {
    return new Promise((resolve) => {
      const svgMarkup = window.BotanicalArt.createPlateSVG(specimen, true);
      const img = new Image();
      const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 480;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 480, 400);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = url;
    });
  }

  async function identifyDataUrl(dataUrl, specimens, options = {}) {
    const imgEl = new Image();
    imgEl.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      imgEl.onload = resolve;
      imgEl.onerror = reject;
      imgEl.src = dataUrl;
    });

    const analysis = analyzeImageElement(imgEl);
    const semantic = await extractSemanticLabels(imgEl, options.filenameHint || '');
    const matches = matchSpecimens(analysis, semantic, specimens, options.domainHint || 'all');

    return {
      analysis,
      semantic,
      matches
    };
  }

  return {
    startCamera,
    stopCamera,
    toggleFacingMode,
    captureVideoFrame,
    identifyDataUrl,
    createDemoSnapshotDataUrl
  };
})();
