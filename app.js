/**
 * Botanical & Horticultural Knowledge Repository Application
 */

(function () {
  const ARCH = window.BOTANICAL_ARCHITECTURE;
  const ALL_SPECIMENS = [
    ...(window.SPECIMENS_PLANTS_FLOWERS || []),
    ...(window.SPECIMENS_VEG_FRUITS || [])
  ];

  const state = {
    domain: 'all',
    category: 'all',
    colour: 'all',
    sort: 'default',
    query: '',
    visionMode: 'camera',
    activeImageDataUrl: null,
    activeFilenameHint: ''
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function specimenSearchText(s) {
    const parts = [
      s.commonName,
      s.scientificName,
      s.family,
      s.domain,
      s.group,
      s.categoryName,
      s.visualProfile,
      s.colorFamily,
      ...(s.localNames || []),
      ...(s.keywords || []),
      s.geography && s.geography.nativeOrigin,
      ...((s.geography && s.geography.producingNations) || []),
      s.cultivation && s.cultivation.climate,
      s.cultivation && s.cultivation.traits
    ];
    if (s.plantInfo) parts.push(s.plantInfo.growthHabit, s.plantInfo.uses);
    if (s.floriculture) parts.push(s.floriculture.colours, s.floriculture.floweringSeason, s.floriculture.fragrance, s.floriculture.uses);
    if (s.produceInfo) parts.push(s.produceInfo.nutritionalInfo, s.produceInfo.healthInfo, s.produceInfo.seasonalAvailability);
    return parts.filter(Boolean).join(' ').toLowerCase();
  }

  const SEARCH_INDEX = new Map(ALL_SPECIMENS.map((s) => [s.id, specimenSearchText(s)]));

  /* -------------------- RENDER OVERVIEW & ARCHITECTURE -------------------- */
  function renderDomainCards() {
    const grid = $('#domain-cards-grid');
    if (!grid) return;

    grid.innerHTML = ARCH.domains
      .map(
        (d) => `
      <article class="domain-card">
        <div class="domain-card-rule" style="background: ${d.accentColor};"></div>
        <div class="domain-card-media">
          <img src="${esc(d.heroImage)}" alt="${esc(d.databaseTitle)}" loading="lazy" />
        </div>
        <div class="domain-card-body">
          <div class="domain-card-code">${esc(d.code)}</div>
          <div class="domain-card-count" style="color: ${d.accentColor};">${esc(d.targetDisplay)}</div>
          <h3 class="domain-card-title">${esc(d.databaseTitle)}</h3>
          <p class="domain-card-sub">${esc(d.subtitle)}</p>
          <p class="domain-card-desc">${esc(d.description)}</p>
          <button type="button" class="domain-card-cta" data-jump-domain="${esc(d.id)}">
            Explore ${esc(d.name)} Catalog &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderVolumeBars() {
    const container = $('#volume-bars-container');
    if (!container) return;
    const maxCount = 3800;

    // Order matching slide 4: Plants, Flowers, Fruits, Vegetables
    const orderedIds = ['plants', 'flowers', 'fruits', 'vegetables'];
    const orderedDomains = orderedIds.map((id) => ARCH.domains.find((d) => d.id === id)).filter(Boolean);

    container.innerHTML = orderedDomains
      .map((d) => {
        const pct = Math.round((d.targetCount / maxCount) * 100);
        return `
          <div class="volume-row">
            <div class="volume-label">${esc(d.name)} (${d.categoryCount} Groups)</div>
            <div class="volume-track">
              <div class="volume-fill" style="width: ${pct}%; background: ${d.barColor};"></div>
            </div>
            <div class="volume-val" style="color: ${d.barColor};">${esc(d.targetDisplay)}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderArchitectureBreakdown() {
    const container = $('#architecture-breakdown');
    if (!container) return;

    container.innerHTML = ARCH.domains
      .map(
        (d) => `
      <article class="arch-card">
        <div class="arch-card-head">
          <h3>${esc(d.databaseTitle)}: ${esc(d.targetDisplay)} Entries</h3>
          <span class="arch-target">${d.categoryCount} Categories • ${d.fieldCount} Fields</span>
        </div>
        ${d.groups
          .map(
            (g) => `
          <div class="arch-group">
            <h4 class="arch-group-title">${esc(g.name)} (${g.target.toLocaleString()})</h4>
            <div class="arch-pills">
              ${g.categories
                .map(
                  (c) => `
                <button type="button" class="arch-pill" data-jump-domain="${esc(d.id)}" data-jump-category="${esc(c.id)}">
                  ${esc(c.name)} <span>(${c.target})</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </article>
    `
      )
      .join('');
  }

  function renderSchemas() {
    const coreGrid = $('#core-fields-grid');
    const specGrid = $('#specialized-schemas-grid');

    const icons = {
      tag: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
      camera: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 8a2 2 0 012-2h2l1.5-2h5L16 6h2a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="13" r="3.2" stroke="currentColor" stroke-width="1.8"/></svg>`,
      sprout: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 21V10M12 10c0-4 4-6 8-6 0 4-3 7-8 6zM12 14c0-4-4-6-8-6 0 4 3 7 8 6z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      globe: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" stroke="currentColor" stroke-width="1.6"/></svg>`
    };

    if (coreGrid) {
      coreGrid.innerHTML = ARCH.coreFields
        .map(
          (f) => `
        <div class="core-field-card">
          <div class="core-field-icon">${icons[f.icon] || ''}</div>
          <h4>${esc(f.title)}</h4>
          <p>${esc(f.summary)}</p>
          <ul class="core-sublist">
            ${f.subfields.map((sf) => `<li>${esc(sf)}</li>`).join('')}
          </ul>
        </div>
      `
        )
        .join('');
    }

    if (specGrid) {
      const fl = ARCH.specializedSchemas.floriculture;
      const pr = ARCH.specializedSchemas.produce;
      specGrid.innerHTML = [fl, pr]
        .map(
          (schema) => `
        <div class="specialized-card">
          <h4 style="color: ${schema.accent === 'amber' ? '#D47706' : '#14281D'};">${esc(schema.title)}</h4>
          <div class="specialized-list">
            ${schema.fields
              .map((fld) => `<div class="specialized-item"><strong>${esc(fld.label)}:</strong> ${esc(fld.detail)}</div>`)
              .join('')}
          </div>
        </div>
      `
        )
        .join('');
    }
  }

  /* -------------------- CATALOG FILTERING & RENDERING -------------------- */
  function updateDomainTabCounts() {
    const counts = {
      all: ALL_SPECIMENS.length,
      plants: ALL_SPECIMENS.filter((s) => s.domain === 'plants').length,
      flowers: ALL_SPECIMENS.filter((s) => s.domain === 'flowers').length,
      vegetables: ALL_SPECIMENS.filter((s) => s.domain === 'vegetables').length,
      fruits: ALL_SPECIMENS.filter((s) => s.domain === 'fruits').length
    };
    Object.entries(counts).forEach(([key, val]) => {
      const el = $(`#count-${key}`);
      if (el) el.textContent = val;
    });
    const liveEl = $('#live-exemplar-count');
    if (liveEl) liveEl.textContent = counts.all;
  }

  function renderCategoryPills() {
    const row = $('#category-pills-row');
    if (!row) return;

    const relevantDomains = state.domain === 'all'
      ? ARCH.domains
      : ARCH.domains.filter((d) => d.id === state.domain);

    const categories = [];
    relevantDomains.forEach((d) => {
      d.groups.forEach((g) => {
        g.categories.forEach((c) => {
          categories.push({ ...c, domainName: d.name, domainId: d.id });
        });
      });
    });

    row.innerHTML = `
      <button type="button" class="cat-pill ${state.category === 'all' ? 'active' : ''}" data-category="all">
        All Categories (${categories.length})
      </button>
      ${categories
        .map(
          (c) => `
        <button type="button" class="cat-pill ${state.category === c.id ? 'active' : ''}" data-category="${esc(c.id)}">
          ${state.domain === 'all' ? `${esc(c.domainName)} • ` : ''}${esc(c.name)}
        </button>
      `
        )
        .join('')}
    `;
  }

  function getFilteredSpecimens() {
    const q = state.query.trim().toLowerCase();
    const list = ALL_SPECIMENS.filter((s) => {
      if (state.domain !== 'all' && s.domain !== state.domain) return false;
      if (state.category !== 'all' && s.categoryId !== state.category) return false;
      if (state.colour !== 'all' && s.colorFamily !== state.colour) return false;
      if (q && !(SEARCH_INDEX.get(s.id) || '').includes(q)) return false;
      return true;
    });

    if (state.sort === 'name-asc') {
      list.sort((a, b) => a.commonName.localeCompare(b.commonName));
    } else if (state.sort === 'sci-asc') {
      list.sort((a, b) => a.scientificName.localeCompare(b.scientificName));
    }
    return list;
  }

  function getQuickHighlight(s) {
    if (s.domain === 'flowers' && s.floriculture) {
      return `Season: ${s.floriculture.floweringSeason} • Fragrance: ${s.floriculture.fragranceIntensity}`;
    }
    if ((s.domain === 'vegetables' || s.domain === 'fruits') && s.produceInfo) {
      return `Season: ${s.produceInfo.seasonalAvailability}`;
    }
    if (s.plantInfo) {
      return `Habit: ${s.plantInfo.growthHabit}`;
    }
    return s.visualProfile;
  }

  function renderCatalog() {
    const grid = $('#specimen-grid');
    const empty = $('#empty-state');
    const counter = $('#catalog-results-count');
    if (!grid) return;

    const list = getFilteredSpecimens();
    if (counter) {
      counter.textContent = `Showing ${list.length} of ${ALL_SPECIMENS.length} specimens`;
    }

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.classList.remove('hidden');
      return;
    }

    if (empty) empty.classList.add('hidden');
    grid.innerHTML = list
      .map((s) => {
        const localPreview = (s.localNames || []).slice(0, 2).join(' • ');
        const swatches = (s.dominantColors || [])
          .slice(0, 3)
          .map((hex) => `<span class="swatch-dot" style="background: ${esc(hex)};" title="${esc(hex)}"></span>`)
          .join('');
        return `
          <article class="specimen-card" data-specimen-id="${esc(s.id)}" tabindex="0" role="button" aria-label="View details for ${esc(s.commonName)}">
            <div class="specimen-plate-wrap">
              ${window.BotanicalArt.createPlateSVG(s, false)}
              <span class="specimen-domain-badge badge-${esc(s.domain)}">${esc(s.domain)}</span>
            </div>
            <div class="specimen-body">
              <div class="specimen-meta-row">
                <span class="specimen-cat-tag">${esc(s.categoryName)}</span>
                <span class="swatch-dots">${swatches}</span>
              </div>
              <h3 class="specimen-title">${esc(s.commonName)}</h3>
              <p class="specimen-sci"><em>${esc(s.scientificName)}</em> • ${esc(s.family)}</p>
              ${localPreview ? `<p class="specimen-local">${esc(localPreview)}</p>` : ''}
              <p class="specimen-desc">${esc(s.visualProfile)}</p>
              <div class="specimen-card-footer">
                <span class="specimen-origin" title="${esc(getQuickHighlight(s))}">${esc(s.geography.nativeOrigin)}</span>
                <span class="view-link">Full Details &rarr;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncSearchInputs(val) {
    state.query = val;
    const heroIn = $('#hero-search-input');
    const headIn = $('#header-search-input');
    const catIn = $('#catalog-search-input');
    const clearBtn = $('#hero-search-clear');

    if (heroIn && heroIn.value !== val) heroIn.value = val;
    if (headIn && headIn.value !== val) headIn.value = val;
    if (catIn && catIn.value !== val) catIn.value = val;
    if (clearBtn) clearBtn.classList.toggle('hidden', !val);

    renderCatalog();
  }

  function renderHeroDropdown(query) {
    const dropdown = $('#hero-search-dropdown');
    if (!dropdown) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.classList.add('hidden');
      dropdown.innerHTML = '';
      return;
    }

    const matches = ALL_SPECIMENS.filter((s) => (SEARCH_INDEX.get(s.id) || '').includes(q)).slice(0, 8);
    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="dropdown-item"><span>No direct specimen matches for "${esc(query)}"</span></div>`;
      dropdown.classList.remove('hidden');
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (s) => `
      <button type="button" class="dropdown-item" data-open-specimen="${esc(s.id)}">
        <span class="dropdown-main">
          <strong>${esc(s.commonName)}</strong>
          <small><em>${esc(s.scientificName)}</em> • ${(s.localNames || []).slice(0, 2).join(', ')}</small>
        </span>
        <span class="dropdown-badge">${esc(s.domain)} • ${esc(s.categoryName)}</span>
      </button>
    `
      )
      .join('');
    dropdown.classList.remove('hidden');
  }

  function jumpToDomain(domainId, categoryId) {
    state.domain = domainId || 'all';
    state.category = categoryId || 'all';

    $$('#domain-tabs .domain-tab').forEach((btn) => {
      const active = btn.dataset.domain === state.domain;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderCategoryPills();
    renderCatalog();

    const catalogEl = $('#catalog');
    if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* -------------------- SPECIMEN DETAIL MODAL -------------------- */
  function openSpecimenModal(specimenId) {
    const s = ALL_SPECIMENS.find((item) => item.id === specimenId);
    if (!s) return;

    const modal = $('#specimen-modal');
    const body = $('#specimen-modal-body');

    const paletteHtml = (s.dominantColors || [])
      .map((hex) => `<span class="palette-chip"><i style="background:${esc(hex)}"></i>${esc(hex)}</span>`)
      .join('');

    const localsHtml = (s.localNames || [])
      .map((ln) => `<span class="local-pill">${esc(ln)}</span>`)
      .join('');

    let domainPanelTitle = 'Botanical & Ecological Traits';
    let domainRows = [];
    if (s.domain === 'flowers' && s.floriculture) {
      domainPanelTitle = 'Floriculture Specialized Fields (13-Field Schema)';
      domainRows = [
        ['Colours', s.floriculture.colours],
        ['Flowering Season', s.floriculture.floweringSeason],
        ['Fragrance', `${s.floriculture.fragrance} (${s.floriculture.fragranceIntensity})`],
        ['Uses', s.floriculture.uses]
      ];
    } else if ((s.domain === 'vegetables' || s.domain === 'fruits') && s.produceInfo) {
      domainPanelTitle = 'Produce Nutrition & Harvest Fields (11–12 Field Schema)';
      domainRows = [
        ['Nutritional Info', s.produceInfo.nutritionalInfo],
        ['Health Info', s.produceInfo.healthInfo],
        ['Seasonal Availability', s.produceInfo.seasonalAvailability],
        ['Plant / Tree Info', s.produceInfo.plantTreeInfo]
      ];
    } else if (s.plantInfo) {
      domainPanelTitle = 'Plant Structure & Utility Profile';
      domainRows = [
        ['Growth Habit', s.plantInfo.growthHabit],
        ['Mature Height', s.plantInfo.matureHeight],
        ['Lifespan', s.plantInfo.lifespan],
        ['Uses & Role', s.plantInfo.uses]
      ];
    }

    body.innerHTML = `
      <div class="detail-top">
        <div class="detail-plate">
          ${window.BotanicalArt.createPlateSVG(s, false)}
          <div class="detail-palette">${paletteHtml}</div>
        </div>
        <div>
          <div class="detail-badges">
            <span class="specimen-domain-badge badge-${esc(s.domain)}" style="position:static;">${esc(s.domain)}</span>
            <span class="specimen-cat-tag">${esc(s.group)} &rsaquo; ${esc(s.categoryName)}</span>
          </div>
          <h2 id="modal-common-name" class="detail-title">${esc(s.commonName)}</h2>
          <p class="detail-scientific"><em>${esc(s.scientificName)}</em> &bull; Family: <strong>${esc(s.family)}</strong></p>
          <div class="local-names-list">${localsHtml}</div>
          <p class="detail-morphology"><strong>Visual Profile:</strong> ${esc(s.visualProfile)}</p>
        </div>
      </div>

      <div class="detail-sections-grid">
        <div class="detail-panel">
          <h4>Cultivation &amp; Botanical Traits</h4>
          <dl class="kv-list">
            <div class="kv-row"><dt>Sunlight</dt><dd>${esc(s.cultivation.sunlight)}</dd></div>
            <div class="kv-row"><dt>Soil</dt><dd>${esc(s.cultivation.soil)}</dd></div>
            <div class="kv-row"><dt>Watering</dt><dd>${esc(s.cultivation.water)}</dd></div>
            <div class="kv-row"><dt>Climate</dt><dd>${esc(s.cultivation.climate)}</dd></div>
            <div class="kv-row"><dt>Key Traits</dt><dd>${esc(s.cultivation.traits)}</dd></div>
          </dl>
        </div>

        <div class="detail-panel">
          <h4>Geography &amp; ${esc(domainPanelTitle)}</h4>
          <dl class="kv-list">
            <div class="kv-row"><dt>Native Origin</dt><dd>${esc(s.geography.nativeOrigin)}</dd></div>
            <div class="kv-row"><dt>Producing Nations</dt><dd>${esc((s.geography.producingNations || []).join(', '))}</dd></div>
            ${domainRows
              .map(([k, v]) => `<div class="kv-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
              .join('')}
          </dl>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeSpecimenModal() {
    const modal = $('#specimen-modal');
    if (modal) modal.classList.add('hidden');
    if ($('#vision-modal').classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  /* -------------------- CAPTURE A PHOTO & FIND IT MODAL -------------------- */
  const SAMPLE_IDS = [
    'fl-damask-rose',
    'fr-mango',
    'pl-aloe-vera',
    'vg-eggplant',
    'fl-sacred-lotus',
    'vg-carrot',
    'fr-dragonfruit',
    'fl-sunflower'
  ];

  function populateVisionSamples() {
    const grid = $('#vision-samples-grid');
    if (!grid) return;
    const samples = SAMPLE_IDS.map((id) => ALL_SPECIMENS.find((s) => s.id === id)).filter(Boolean);
    grid.innerHTML = samples
      .map(
        (s) => `
      <button type="button" class="sample-btn" data-sample-id="${esc(s.id)}">
        <span class="sample-thumb">${window.BotanicalArt.createPlateSVG(s, true)}</span>
        <span>
          <strong>${esc(s.commonName)}</strong>
          <small>${esc(s.domain)} • ${esc(s.categoryName)}</small>
        </span>
      </button>
    `
      )
      .join('');
  }

  async function runPhotoIdentification(dataUrl, filenameHint) {
    state.activeImageDataUrl = dataUrl;
    state.activeFilenameHint = filenameHint || '';

    const previewCard = $('#vision-preview-card');
    const previewImg = $('#vision-preview-img');
    const telemetry = $('#vision-telemetry');
    const resultsList = $('#vision-results-list');

    if (previewImg) previewImg.src = dataUrl;
    if (previewCard) previewCard.classList.remove('hidden');
    if (resultsList) {
      resultsList.innerHTML = `<div class="vision-placeholder"><p>Analyzing pigment spectrum, chlorophyll index, and botanical features...</p></div>`;
    }

    const domainHint = $('#vision-domain-hint').value || 'all';
    const { analysis, semantic, matches } = await window.VisionFinder.identifyDataUrl(
      dataUrl,
      ALL_SPECIMENS,
      { domainHint, filenameHint }
    );

    if (telemetry) {
      const swatches = analysis.dominantPalette
        .map((c) => `<span class="palette-chip"><i style="background:${esc(c.hex)}"></i>${esc(c.hex)} (${esc(c.family)})</span>`)
        .join('');
      const mlTags = semantic.mlPredictions && semantic.mlPredictions.length
        ? `<span>Vision AI: ${esc(semantic.mlPredictions[0].className)}</span>`
        : '';
      telemetry.innerHTML = `
        <div class="telemetry-swatches">${swatches}</div>
        <div class="telemetry-metrics">
          <span>Chlorophyll: ${Math.round(analysis.greenRatio * 100)}%</span>
          <span>Warm Chroma: ${Math.round(analysis.warmRatio * 100)}%</span>
          <span>Primary Spectrum: ${esc(analysis.primaryFamily)}</span>
          ${mlTags}
        </div>
      `;
    }

    if (resultsList) {
      resultsList.innerHTML = matches
        .map(
          ({ specimen, confidence, reasons }) => `
        <button type="button" class="match-card" data-open-specimen="${esc(specimen.id)}">
          <div class="match-plate">${window.BotanicalArt.createPlateSVG(specimen, true)}</div>
          <div class="match-info">
            <strong>${esc(specimen.commonName)}</strong>
            <small><em>${esc(specimen.scientificName)}</em> &bull; ${esc(specimen.domain)} / ${esc(specimen.categoryName)}</small>
            <div class="match-reasons">
              ${reasons.map((r) => `<span class="reason-tag">${esc(r)}</span>`).join('')}
            </div>
          </div>
          <span class="match-score">${confidence}%</span>
        </button>
      `
        )
        .join('');
    }
  }

  async function activateVisionTab(mode) {
    state.visionMode = mode;
    $$('.vision-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.visionTab === mode);
    });

    $('#vision-pane-camera').classList.toggle('hidden', mode !== 'camera');
    $('#vision-pane-upload').classList.toggle('hidden', mode !== 'upload');
    $('#vision-pane-samples').classList.toggle('hidden', mode !== 'samples');

    const overlay = $('#camera-status-overlay');
    const retryBtn = $('#retry-camera-btn');

    if (mode === 'camera') {
      overlay.classList.remove('hidden');
      overlay.querySelector('p').textContent = 'Starting live camera viewfinder...';
      retryBtn.classList.add('hidden');
      try {
        await window.VisionFinder.startCamera($('#vision-video'));
        overlay.classList.add('hidden');
      } catch (err) {
        overlay.querySelector('p').textContent =
          err && err.message
            ? err.message
            : 'Camera access was denied or unavailable. You can switch to Upload Photo or Sample Photos.';
        retryBtn.classList.remove('hidden');
      }
    } else {
      window.VisionFinder.stopCamera();
    }
  }

  function openVisionModal(mode) {
    const modal = $('#vision-modal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    activateVisionTab(mode || 'camera');
  }

  function closeVisionModal() {
    window.VisionFinder.stopCamera();
    $('#vision-modal').classList.add('hidden');
    if ($('#specimen-modal').classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  /* -------------------- EVENT WIRING -------------------- */
  function bindEvents() {
    // Search inputs
    const heroIn = $('#hero-search-input');
    const headIn = $('#header-search-input');
    const catIn = $('#catalog-search-input');

    if (heroIn) {
      heroIn.addEventListener('input', (e) => {
        syncSearchInputs(e.target.value);
        renderHeroDropdown(e.target.value);
      });
      heroIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          $('#hero-search-dropdown').classList.add('hidden');
          $('#catalog').scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (headIn) {
      headIn.addEventListener('input', (e) => syncSearchInputs(e.target.value));
      headIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          $('#catalog').scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (catIn) {
      catIn.addEventListener('input', (e) => syncSearchInputs(e.target.value));
    }

    const clearBtn = $('#hero-search-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        syncSearchInputs('');
        $('#hero-search-dropdown').classList.add('hidden');
      });
    }

    // Keyboard shortcut '/' to focus search
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (heroIn) heroIn.focus();
      }
      if (e.key === 'Escape') {
        closeSpecimenModal();
        closeVisionModal();
        const dd = $('#hero-search-dropdown');
        if (dd) dd.classList.add('hidden');
      }
    });

    // Global click delegation
    document.addEventListener('click', async (e) => {
      // Close hero dropdown if clicked outside
      if (!e.target.closest('.hero-search-container')) {
        const dd = $('#hero-search-dropdown');
        if (dd) dd.classList.add('hidden');
      }

      // Open specimen detail modal
      const specTrigger = e.target.closest('[data-specimen-id], [data-open-specimen]');
      if (specTrigger) {
        const id = specTrigger.dataset.specimenId || specTrigger.dataset.openSpecimen;
        openSpecimenModal(id);
        return;
      }

      // Jump to domain / category
      const jumpBtn = e.target.closest('[data-jump-domain]');
      if (jumpBtn) {
        jumpToDomain(jumpBtn.dataset.jumpDomain, jumpBtn.dataset.jumpCategory || 'all');
        return;
      }

      // Domain tabs
      const domTab = e.target.closest('.domain-tab');
      if (domTab) {
        jumpToDomain(domTab.dataset.domain, 'all');
        return;
      }

      // Category pills
      const catPill = e.target.closest('.cat-pill');
      if (catPill) {
        state.category = catPill.dataset.category;
        renderCategoryPills();
        renderCatalog();
        return;
      }

      // Open Vision modal triggers
      const visionBtn = e.target.closest('.open-vision-btn');
      if (visionBtn) {
        openVisionModal(visionBtn.dataset.mode || 'camera');
        return;
      }

      // Switch Vision mode tab
      const vTab = e.target.closest('.vision-tab');
      if (vTab) {
        activateVisionTab(vTab.dataset.visionTab);
        return;
      }

      // Sample snapshot selection
      const sampleBtn = e.target.closest('.sample-btn');
      if (sampleBtn) {
        const specimen = ALL_SPECIMENS.find((s) => s.id === sampleBtn.dataset.sampleId);
        if (specimen) {
          const dataUrl = await window.VisionFinder.createDemoSnapshotDataUrl(specimen);
          await runPhotoIdentification(dataUrl, specimen.commonName);
        }
      }
    });

    // Keyboard accessibility on specimen cards
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('specimen-card')) {
        e.preventDefault();
        openSpecimenModal(e.target.dataset.specimenId);
      }
    });

    // Filters
    $('#colour-filter').addEventListener('change', (e) => {
      state.colour = e.target.value;
      renderCatalog();
    });

    $('#sort-select').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    const resetAll = () => {
      state.domain = 'all';
      state.category = 'all';
      state.colour = 'all';
      state.sort = 'default';
      $('#colour-filter').value = 'all';
      $('#sort-select').value = 'default';
      syncSearchInputs('');
      jumpToDomain('all', 'all');
    };

    $('#reset-filters-btn').addEventListener('click', resetAll);
    $('#empty-reset-btn').addEventListener('click', resetAll);

    // Modals close
    $('#close-specimen-modal').addEventListener('click', closeSpecimenModal);
    $('#specimen-modal').addEventListener('click', (e) => {
      if (e.target.id === 'specimen-modal') closeSpecimenModal();
    });

    $('#close-vision-modal').addEventListener('click', closeVisionModal);
    $('#vision-modal').addEventListener('click', (e) => {
      if (e.target.id === 'vision-modal') closeVisionModal();
    });

    // Camera capture & controls
    $('#capture-photo-btn').addEventListener('click', async () => {
      const video = $('#vision-video');
      if (!video.srcObject) return;
      const dataUrl = window.VisionFinder.captureVideoFrame(video);
      await runPhotoIdentification(dataUrl, 'camera_capture');
    });

    $('#switch-camera-btn').addEventListener('click', () => {
      window.VisionFinder.toggleFacingMode();
      activateVisionTab('camera');
    });

    $('#retry-camera-btn').addEventListener('click', () => activateVisionTab('camera'));

    $('#retake-photo-btn').addEventListener('click', () => {
      $('#vision-preview-card').classList.add('hidden');
      activateVisionTab(state.visionMode);
    });

    // File upload & drag/drop
    const fileInput = $('#vision-file-input');
    const dropzone = $('#vision-dropzone');

    function handleImageFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        await runPhotoIdentification(ev.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImageFile(e.dataTransfer.files[0]);
      }
    });

    // Domain hint re-run
    $('#vision-domain-hint').addEventListener('change', () => {
      if (state.activeImageDataUrl) {
        runPhotoIdentification(state.activeImageDataUrl, state.activeFilenameHint);
      }
    });
  }

  /* -------------------- INITIALIZE -------------------- */
  function init() {
    renderDomainCards();
    renderVolumeBars();
    renderArchitectureBreakdown();
    renderSchemas();
    updateDomainTabCounts();
    renderCategoryPills();
    renderCatalog();
    populateVisionSamples();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
