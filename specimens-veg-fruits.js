/**
 * Standardized Olericulture (Vegetables) & Pomology (Fruits) Specimen Dataset
 * Covers all 12 Vegetable categories (Domain 03) and all 8 Fruit categories (Domain 04).
 */

window.SPECIMENS_VEG_FRUITS = [
  // ======================== DOMAIN 03: VEGETABLES (12 CATEGORIES) ========================
  // 1. Leafy
  {
    id: 'vg-spinach',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'leafy',
    categoryName: 'Leafy',
    commonName: 'Spinach',
    scientificName: 'Spinacia oleracea',
    family: 'Amaranthaceae',
    localNames: ['Palak (Hindi)', 'Palakura (Telugu)', 'Pasalai Keerai (Tamil)'],
    visualProfile: 'Basal rosette of tender, crisp, dark emerald ovate-to-arrowhead leaves with succulent petioles and rich chlorophyll density.',
    dominantColors: ['#1B4332', '#2D6A4F', '#52B788'],
    colorFamily: 'green',
    shapeType: 'veg-leafy',
    keywords: ['spinach', 'palak', 'leafy green', 'palakura', 'iron rich'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Nitrogen-rich, moist loamy soil (pH 6.5–7.5)',
      water: 'Frequent even moisture',
      climate: 'Cool Temperate & Subtropical Winter',
      traits: 'Rapid 40–50 day harvest; bolts in prolonged high heat'
    },
    geography: {
      nativeOrigin: 'Ancient Persia (Iran)',
      producingNations: ['China', 'United States', 'Japan', 'India', 'Turkey']
    },
    produceInfo: {
      nutritionalInfo: '23 kcal / 100g • 2.2g fiber • Rich in Vitamin K (483 µg), Vitamin A, Folate, Iron (2.7 mg), Magnesium',
      healthInfo: 'Supports blood oxygenation, retinal macular protection (lutein/zeaxanthin), bone mineralization, and cardiovascular nitric oxide balance.',
      seasonalAvailability: 'Winter & Cool Spring (Nov–Mar in plains; Spring–Autumn in temperate zones)',
      plantTreeInfo: 'Low annual herb (20–30 cm); multiple cut-and-come-again leaf harvests'
    }
  },
  {
    id: 'vg-lacinato-kale',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'leafy',
    categoryName: 'Leafy',
    commonName: 'Tuscan Lacinato Kale',
    scientificName: 'Brassica oleracea var. palmifolia',
    family: 'Brassicaceae',
    localNames: ['Dinosaur Kale', 'Cavolo Nero (Italian)', 'Karam Saag'],
    visualProfile: 'Strap-like, deeply blistered blue-green leaves arranged in an architectural palm-like crown atop a sturdy fibrous stalk.',
    dominantColors: ['#1E3F35', '#345E52', '#709775'],
    colorFamily: 'green',
    shapeType: 'veg-leafy',
    keywords: ['kale', 'lacinato', 'cavolo nero', 'leafy vegetable', 'superfood'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile organic loam (pH 6.0–7.0)',
      water: 'Moderate regular watering',
      climate: 'Cool Temperate (frost sweetens leaves)',
      traits: 'Cold-hardy biennial grown as annual; resists frost down to -10°C'
    },
    geography: {
      nativeOrigin: 'Tuscany, Italy / Eastern Mediterranean',
      producingNations: ['Italy', 'United States', 'United Kingdom', 'Netherlands']
    },
    produceInfo: {
      nutritionalInfo: '49 kcal / 100g • 3.6g fiber • 120 mg Vitamin C, Vitamin K, Calcium (150 mg), Sulforaphane precursors',
      healthInfo: 'Potent glucosinolate antioxidant profile; supports liver detoxification pathways, vascular health, and immune resilience.',
      seasonalAvailability: 'Autumn through Early Spring',
      plantTreeInfo: 'Stout upright brassica (60–90 cm); harvested leaf-by-leaf from base upward'
    }
  },

  // 2. Fruit (Vegetables)
  {
    id: 'vg-tomato',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'fruit-veg',
    categoryName: 'Fruit',
    commonName: 'Vine-Ripened Tomato',
    scientificName: 'Solanum lycopersicum',
    family: 'Solanaceae',
    localNames: ['Tamatar (Hindi)', 'Tamata (Telugu)', 'Thakkali (Tamil)'],
    visualProfile: 'Glossy crimson-red fleshy berries (culinary fruit-vegetables) crowned by green star-shaped calyces on fragrant glandular-hairy vines.',
    dominantColors: ['#DC2626', '#EF4444', '#3F6212'],
    colorFamily: 'red',
    shapeType: 'veg-tomato',
    keywords: ['tomato', 'tamatar', 'lycopene', 'red vegetable', 'solanum'],
    cultivation: {
      sunlight: 'Full Sun (6–8 hours)',
      soil: 'Deep fertile loam enriched with calcium & compost',
      water: 'Deep consistent root watering (prevents blossom-end rot)',
      climate: 'Warm Temperate & Tropical Winter',
      traits: 'Determinate bush or indeterminate climbing vine; yellow buzz-pollinated flowers'
    },
    geography: {
      nativeOrigin: 'Andean South America (Peru & Ecuador)',
      producingNations: ['China', 'India', 'Turkey', 'United States', 'Italy']
    },
    produceInfo: {
      nutritionalInfo: '18 kcal / 100g • 1.2g fiber • Rich in Lycopene, Vitamin C (14 mg), Potassium (237 mg), Vitamin K',
      healthInfo: 'Bioavailable lycopene supports prostate & cardiovascular health, UV skin defense, and anti-inflammatory balance.',
      seasonalAvailability: 'Year-round (Peak Summer in temperate; Winter–Spring in tropical plains)',
      plantTreeInfo: 'Herbaceous sprawling vine (1–2.5 m staked); first harvest 60–80 days after transplant'
    }
  },
  {
    id: 'vg-eggplant',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'fruit-veg',
    categoryName: 'Fruit',
    commonName: 'Aubergine / Brinjal',
    scientificName: 'Solanum melongena',
    family: 'Solanaceae',
    localNames: ['Baingan (Hindi)', 'Vankaya (Telugu)', 'Kathirikai (Tamil)'],
    visualProfile: 'Mirror-glossy deep aubergine-purple ovoid or elongated fruits topped by thorny green calyces on broad velvety grey-green bushes.',
    dominantColors: ['#4C1D95', '#6D28D9', '#365314'],
    colorFamily: 'purple',
    shapeType: 'veg-eggplant',
    keywords: ['eggplant', 'brinjal', 'aubergine', 'baingan', 'vankaya', 'purple vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Warm, well-drained organic loam',
      water: 'Moderate regular moisture',
      climate: 'Warm Tropical & Summer Temperate',
      traits: 'Purple skin packed with nasunin anthocyanin antioxidant'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent & Southeast Asia',
      producingNations: ['China', 'India', 'Egypt', 'Turkey', 'Indonesia']
    },
    produceInfo: {
      nutritionalInfo: '25 kcal / 100g • 3.0g fiber • Manganese, Folate, Potassium, Chlorogenic acid & Nasunin',
      healthInfo: 'Low-glycemic fiber aids blood sugar regulation; nasunin protects neuronal cell membranes from lipid peroxidation.',
      seasonalAvailability: 'Year-round in tropics; Late Summer–Autumn in temperate regions',
      plantTreeInfo: 'Woody-stemmed annual/short-lived perennial bush (60–120 cm); 65–85 days to harvest'
    }
  },

  // 3. Pod
  {
    id: 'vg-okra',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'pod',
    categoryName: 'Pod',
    commonName: 'Okra (Lady’s Finger)',
    scientificName: 'Abelmoschus esculentus',
    family: 'Malvaceae',
    localNames: ['Bhindi (Hindi)', 'Bendakaya (Telugu)', 'Vendakkai (Tamil)'],
    visualProfile: 'Upright fibrous stems bearing hibiscus-like yellow crimson-eyed flowers followed by ribbed pentagonal emerald green seed pods.',
    dominantColors: ['#3F6212', '#65A30D', '#FEF08A'],
    colorFamily: 'green',
    shapeType: 'veg-pod',
    keywords: ['okra', 'bhindi', 'bendakaya', 'ladys finger', 'pod vegetable'],
    cultivation: {
      sunlight: 'Full Hot Sun',
      soil: 'Fertile sandy loam or black cotton soil',
      water: 'Moderate; heat tolerant',
      climate: 'Tropical & Warm Summer',
      traits: 'Pods must be picked young (7–10 cm) every 2–3 days before lignifying'
    },
    geography: {
      nativeOrigin: 'Northeast Africa (Ethiopia/Sudan) & South Asia',
      producingNations: ['India', 'Nigeria', 'Sudan', 'Mali', 'Pakistan']
    },
    produceInfo: {
      nutritionalInfo: '33 kcal / 100g • 3.2g soluble mucilage fiber • Vitamin C (23 mg), Vitamin K, Folate, Magnesium',
      healthInfo: 'Natural mucilage polysaccharides soothe digestive mucosa and slow glucose absorption; supports prenatal folate intake.',
      seasonalAvailability: 'Warm Summer & Monsoon (Peak Mar–Oct)',
      plantTreeInfo: 'Tall annual mallow (1–2 m); starts bearing 50–60 days from sowing'
    }
  },
  {
    id: 'vg-green-pea',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'pod',
    categoryName: 'Pod',
    commonName: 'Garden Green Pea',
    scientificName: 'Pisum sativum',
    family: 'Fabaceae',
    localNames: ['Matar (Hindi)', 'Batani (Telugu)', 'Pattani (Tamil)'],
    visualProfile: 'Tendril-climbing cool-season vine producing crisp arched green pods enclosing sweet, round emerald seeds.',
    dominantColors: ['#4D7C0F', '#84CC16', '#ECFCCB'],
    colorFamily: 'green',
    shapeType: 'veg-pod',
    keywords: ['pea', 'matar', 'green peas', 'pod', 'legume'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Well-drained loamy soil; fixes atmospheric nitrogen via Rhizobium nodules',
      water: 'Moderate during flowering & pod fill',
      climate: 'Cool Temperate & Tropical Winter',
      traits: 'Classic Mendel genetics model organism; thrives at 13°C–20°C'
    },
    geography: {
      nativeOrigin: 'Eastern Mediterranean & Fertile Crescent',
      producingNations: ['China', 'India', 'France', 'United States', 'United Kingdom']
    },
    produceInfo: {
      nutritionalInfo: '81 kcal / 100g • 5.4g Plant Protein • 5.7g Fiber • Vitamin C (40 mg), Vitamin K, Thiamine',
      healthInfo: 'High plant-based protein & prebiotic fiber; supports satiety, muscle synthesis, and gut microbiome diversity.',
      seasonalAvailability: 'Winter (Nov–Feb in India) & Spring–Early Summer in temperate zones',
      plantTreeInfo: 'Climbing annual legume (0.6–1.8 m); 60–70 days to harvest'
    }
  },

  // 4. Stem
  {
    id: 'vg-asparagus',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'stem',
    categoryName: 'Stem',
    commonName: 'Garden Asparagus',
    scientificName: 'Asparagus officinalis',
    family: 'Asparagaceae',
    localNames: ['Shatavari cousin', 'Spargel (German)', 'Asperge (French)'],
    visualProfile: 'Tender, erect jade-green culinary spears tipped with tightly imbricated purple-flushed bract scales emerging from underground perennial crowns.',
    dominantColors: ['#365314', '#65A30D', '#7E22CE'],
    colorFamily: 'green',
    shapeType: 'veg-stem',
    keywords: ['asparagus', 'stem vegetable', 'spears', 'spring vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep, loose, sandy loam (pH 6.5–7.5)',
      water: 'Moderate; deep root crowns',
      climate: 'Temperate (requires winter dormancy)',
      traits: 'Long-lived perennial producing harvests for 15–20+ consecutive years'
    },
    geography: {
      nativeOrigin: 'Europe, Western Asia & North Africa',
      producingNations: ['China', 'Peru', 'Mexico', 'Germany', 'United States']
    },
    produceInfo: {
      nutritionalInfo: '20 kcal / 100g • 2.1g fiber • Folate (52 µg), Vitamin K, Glutathione, Asparagine',
      healthInfo: 'Natural diuretic amino acid asparagine, high folate for cellular DNA repair, and prebiotic inulin fiber.',
      seasonalAvailability: 'Spring (March–June in temperate regions)',
      plantTreeInfo: 'Perennial fern-frond crown (1.5 m summer ferns); harvested at 18–22 cm spear height'
    }
  },
  {
    id: 'vg-kohlrabi',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'stem',
    categoryName: 'Stem',
    commonName: 'Kohlrabi (Stem Turnip)',
    scientificName: 'Brassica oleracea var. gongylodes',
    family: 'Brassicaceae',
    localNames: ['Ganth Gobi (Hindi)', 'Noolkol (Tamil/Malayalam)', 'Knol Khol'],
    visualProfile: 'Sputnik-like swollen pale-green or violet-purple above-ground stem bulb radiating crisp petioled brassica leaves.',
    dominantColors: ['#A3E635', '#4D7C0F', '#7E22CE'],
    colorFamily: 'green',
    shapeType: 'veg-stem',
    keywords: ['kohlrabi', 'knol khol', 'ganth gobi', 'noolkol', 'stem vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Moist, fertile loam',
      water: 'Consistent moisture for crisp, non-woody stems',
      climate: 'Cool Temperate & Winter Subtropics',
      traits: 'Swollen edible organ is a modified above-ground stem, not a root'
    },
    geography: {
      nativeOrigin: 'Northern Europe (bred from wild cabbage)',
      producingNations: ['Germany', 'India (Kashmir & South India)', 'United States', 'Poland']
    },
    produceInfo: {
      nutritionalInfo: '27 kcal / 100g • 3.6g fiber • 62 mg Vitamin C (over 100% RDI), Potassium, Vitamin B6',
      healthInfo: 'Crisp low-calorie hydration, rich glucosinolates, and high Vitamin C supporting collagen & immunity.',
      seasonalAvailability: 'Autumn & Winter (Oct–Mar)',
      plantTreeInfo: 'Compact annual brassica (30–40 cm); fast 45–60 day crop'
    }
  },

  // 5. Flower (Vegetables)
  {
    id: 'vg-broccoli',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'flower-veg',
    categoryName: 'Flower',
    commonName: 'Calabrese Broccoli',
    scientificName: 'Brassica oleracea var. italica',
    family: 'Brassicaceae',
    localNames: ['Hari Phoolgobi', 'Broccoli'],
    visualProfile: 'Dense domed tree-like cluster of thousands of tightly packed deep forest-green unopened floral buds atop a thick succulent stalk.',
    dominantColors: ['#14532D', '#166534', '#4ADE80'],
    colorFamily: 'green',
    shapeType: 'veg-broccoli',
    keywords: ['broccoli', 'flower vegetable', 'cruciferous', 'sulforaphane'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile, boron-sufficient, moist loam (pH 6.0–7.0)',
      water: 'Regular even moisture',
      climate: 'Cool Temperate & Highland Winter',
      traits: 'Harvested prior to yellow crucifer flower opening; side shoots follow main crown'
    },
    geography: {
      nativeOrigin: 'Italian Peninsula (Etruscan/Roman cultivation)',
      producingNations: ['China', 'India', 'United States', 'Spain', 'Italy']
    },
    produceInfo: {
      nutritionalInfo: '34 kcal / 100g • 2.8g protein • 89 mg Vitamin C, Vitamin K, Sulforaphane, Folate',
      healthInfo: 'Benchmark source of sulforaphane activating Nrf2 cellular antioxidant defenses and cardiometabolic health.',
      seasonalAvailability: 'Autumn, Winter & Cool Spring',
      plantTreeInfo: 'Stout cool-season brassica (60–80 cm); matures in 60–85 days'
    }
  },
  {
    id: 'vg-cauliflower',
    domain: 'vegetables',
    group: 'Above-Ground Crops',
    categoryId: 'flower-veg',
    categoryName: 'Flower',
    commonName: 'Cauliflower',
    scientificName: 'Brassica oleracea var. botrytis',
    family: 'Brassicaceae',
    localNames: ['Phool Gobi (Hindi)', 'Gobi Puvvu (Telugu)', 'Cauliflower'],
    visualProfile: 'Compact ivory-white curd of arrested floral meristems nestled inside broad blue-green wrapper leaves.',
    dominantColors: ['#FAF8F5', '#E5E7EB', '#2D6A4F'],
    colorFamily: 'white',
    shapeType: 'veg-broccoli',
    keywords: ['cauliflower', 'phool gobi', 'flower vegetable', 'white curd'],
    cultivation: {
      sunlight: 'Full Sun (leaves blanched over curd to keep snowy white)',
      soil: 'Rich, moisture-retentive loam',
      water: 'Steady consistent irrigation',
      climate: 'Cool Season (15°C–22°C)',
      traits: 'Naturally occurs in white, purple anthocyanin, orange beta-carotene, and fractal Romanesco lime forms'
    },
    geography: {
      nativeOrigin: 'Cyprus & Eastern Mediterranean',
      producingNations: ['China', 'India', 'United States', 'Spain', 'France']
    },
    produceInfo: {
      nutritionalInfo: '25 kcal / 100g • 2.0g fiber • Vitamin C (48 mg), Choline (44 mg), Vitamin K, Indole-3-carbinol',
      healthInfo: 'Choline supports neurotransmitter & cognitive function; low-carb cruciferous matrix aids metabolic wellness.',
      seasonalAvailability: 'Peak Winter (Nov–Mar in India; Autumn in temperate zones)',
      plantTreeInfo: 'Broad-leaved annual brassica (50–70 cm); 70–100 days to harvest'
    }
  },

  // 6. Root
  {
    id: 'vg-carrot',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'root',
    categoryName: 'Root',
    commonName: 'Garden Carrot',
    scientificName: 'Daucus carota subsp. sativus',
    family: 'Apiaceae',
    localNames: ['Gajar (Hindi)', 'Carrot (Telugu/Tamil)', 'Gajjar'],
    visualProfile: 'Conical crisp tangerine-orange (or heritage purple-black) storage taproot topped by feathery finely dissected green foliage.',
    dominantColors: ['#EA580C', '#FB923C', '#2D6A4F'],
    colorFamily: 'orange',
    shapeType: 'veg-root',
    keywords: ['carrot', 'gajar', 'root vegetable', 'beta carotene', 'orange'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep, stone-free sandy loam (prevents forked roots)',
      water: 'Even moisture during germination & root swelling',
      climate: 'Cool Temperate & Winter Subtropics',
      traits: 'Biennial grown as annual; winter cold converts starches into sugars'
    },
    geography: {
      nativeOrigin: 'Persia / Afghanistan (originally purple & yellow)',
      producingNations: ['China', 'Uzbekistan', 'United States', 'Russia', 'India']
    },
    produceInfo: {
      nutritionalInfo: '41 kcal / 100g • 2.8g fiber • 8,285 µg Beta-Carotene (93% Vitamin A RDI), Biotin, Vitamin K1, Potassium',
      healthInfo: 'Essential precursor for retinal rhodopsin night vision, immune barrier integrity, and skin photoprotection.',
      seasonalAvailability: 'Winter & Spring (Deep red-orange Deshi Gajar in Indian winters)',
      plantTreeInfo: 'Taprooted biennial herb (30 cm foliage); harvested 65–80 days after sowing'
    }
  },
  {
    id: 'vg-beetroot',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'root',
    categoryName: 'Root',
    commonName: 'Red Beetroot',
    scientificName: 'Beta vulgaris',
    family: 'Amaranthaceae',
    localNames: ['Chukandar (Hindi)', 'Beetroot (Telugu/Tamil)'],
    visualProfile: 'Globular deep burgundy-crimson taproot revealing concentric ruby rings when sliced, crowned by crimson-veined glossy green chard-like leaves.',
    dominantColors: ['#881337', '#BE123C', '#166534'],
    colorFamily: 'red',
    shapeType: 'veg-root',
    keywords: ['beetroot', 'beet', 'chukandar', 'root vegetable', 'betalain'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Loose sandy-loam (pH 6.2–7.5)',
      water: 'Moderate steady watering',
      climate: 'Cool Temperate & Winter Plains',
      traits: 'Rich in betalain pigments & natural dietary nitrates; both root and greens are edible'
    },
    geography: {
      nativeOrigin: 'Mediterranean Coastline',
      producingNations: ['Russia', 'France', 'United States', 'Poland', 'India']
    },
    produceInfo: {
      nutritionalInfo: '43 kcal / 100g • 2.8g fiber • Folate (109 µg), Manganese, Potassium, Inorganic Nitrates, Betalains',
      healthInfo: 'Dietary nitrates boost vascular nitric oxide to support blood pressure balance and athletic endurance stamina.',
      seasonalAvailability: 'Autumn through Spring',
      plantTreeInfo: 'Biennial root crop (35 cm tops); harvested 55–70 days from sowing'
    }
  },

  // 7. Tuber
  {
    id: 'vg-potato',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'tuber',
    categoryName: 'Tuber',
    commonName: 'Culinary Potato',
    scientificName: 'Solanum tuberosum',
    family: 'Solanaceae',
    localNames: ['Aloo (Hindi)', 'Bangaladumpa (Telugu)', 'Urulaikizhangu (Tamil)'],
    visualProfile: 'Starchy buff-golden or russet-skinned underground stem tubers with recessed bud "eyes", borne beneath bushy compound-leaved vines.',
    dominantColors: ['#D4A373', '#E9C46A', '#386641'],
    colorFamily: 'yellow',
    shapeType: 'veg-tuber',
    keywords: ['potato', 'aloo', 'bangaladumpa', 'tuber', 'staple crop'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Loose, slightly acidic (pH 5.5–6.5) well-drained loam; mounded ("hilled")',
      water: 'Consistent moisture during tuber initiation',
      climate: 'Cool Temperate & Subtropical Winter',
      traits: 'World’s 4th largest food crop; modified underground stolon tubers'
    },
    geography: {
      nativeOrigin: 'Andes Mountains (Peru & Bolivia)',
      producingNations: ['China', 'India', 'Ukraine', 'Russia', 'United States']
    },
    produceInfo: {
      nutritionalInfo: '77 kcal / 100g • 2.2g fiber • Potassium (421 mg), Vitamin C (19.7 mg), Vitamin B6, Resistant Starch (when cooled)',
      healthInfo: 'Electrolyte-dense potassium source; cooled boiled potatoes supply gut-nourishing prebiotic resistant starch.',
      seasonalAvailability: 'Year-round storage; fresh harvests Winter–Autumn',
      plantTreeInfo: 'Herbaceous nightshade bush (60–90 cm); 80–110 days to maturity'
    }
  },
  {
    id: 'vg-sweet-potato',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'tuber',
    categoryName: 'Tuber',
    commonName: 'Sweet Potato',
    scientificName: 'Ipomoea batatas',
    family: 'Convolvulaceae',
    localNames: ['Shakarkandi (Hindi)', 'Chilagadadumpa (Telugu)', 'Sakkaravalli (Tamil)'],
    visualProfile: 'Tapered copper-rose or purple-skinned storage roots with sweet orange or creamy-white flesh beneath trailing heart-lobed morning-glory vines.',
    dominantColors: ['#C2410C', '#FB923C', '#4D7C0F'],
    colorFamily: 'orange',
    shapeType: 'veg-tuber',
    keywords: ['sweet potato', 'shakarkandi', 'tuber', 'orange flesh', 'ipomoea'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Warm, sandy, well-drained soil',
      water: 'Moderate; drought-resilient once vined out',
      climate: 'Warm Tropical & Subtropical Summer',
      traits: 'Propagated from vine cuttings ("slips"); unrelated botanically to true potatoes'
    },
    geography: {
      nativeOrigin: 'Central & Tropical South America',
      producingNations: ['China', 'Malawi', 'Nigeria', 'Tanzania', 'India', 'United States']
    },
    produceInfo: {
      nutritionalInfo: '86 kcal / 100g • 3.0g fiber • >14,000 IU Vitamin A (orange cultivars), Vitamin B6, Manganese, Anthocyanins (purple)',
      healthInfo: 'Lower glycemic response than white tubers when boiled; dense provitamin A & adiponectin metabolic support.',
      seasonalAvailability: 'Autumn & Winter (Peak Oct–Mar)',
      plantTreeInfo: 'Sprawling perennial vine grown as 90–120 day warm-season crop'
    }
  },

  // 8. Bulb Vegetables
  {
    id: 'vg-red-onion',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'bulb',
    categoryName: 'Bulb Vegetables',
    commonName: 'Red & Pearl Onion',
    scientificName: 'Allium cepa',
    family: 'Amaranthaceae',
    localNames: ['Pyaaz (Hindi)', 'Ullipaya (Telugu)', 'Vengayam (Tamil)'],
    visualProfile: 'Papery ruby-crimson tunics enclosing concentric crisp magenta-white succulent leaf-base scales topped by hollow tubular blue-green scapes.',
    dominantColors: ['#881337', '#BE185D', '#4D7C0F'],
    colorFamily: 'purple',
    shapeType: 'veg-bulb',
    keywords: ['onion', 'pyaaz', 'ullipaya', 'bulb vegetable', 'allium'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Friable sandy-loam enriched with sulfur',
      water: 'Steady until bulb maturity, then withheld to cure skins',
      climate: 'Temperate to Subtropical (photoperiod-matched cultivars)',
      traits: 'Organosulfur thiosulfinates & quercetin concentrated in outer rings'
    },
    geography: {
      nativeOrigin: 'Central Asia',
      producingNations: ['India', 'China', 'Egypt', 'United States', 'Turkey']
    },
    produceInfo: {
      nutritionalInfo: '40 kcal / 100g • 1.7g prebiotic FOS fiber • Quercetin flavonoid, Vitamin C, Vitamin B6, Sulfur compounds',
      healthInfo: 'Prebiotic fructans feed beneficial Bifidobacteria; quercetin exhibits cardiovascular & anti-allergy support.',
      seasonalAvailability: 'Year-round (Kharif & Rabi harvests)',
      plantTreeInfo: 'Biennial bulbous herb (40–60 cm); 100–130 days to cured bulb'
    }
  },
  {
    id: 'vg-garlic',
    domain: 'vegetables',
    group: 'Underground Storage',
    categoryId: 'bulb',
    categoryName: 'Bulb Vegetables',
    commonName: 'Culinary Garlic',
    scientificName: 'Allium sativum',
    family: 'Amaranthaceae',
    localNames: ['Lahsun (Hindi)', 'Vellulli (Telugu)', 'Poondu (Tamil)'],
    visualProfile: 'Composite papery silver-white or violet-streaked bulb dividing cleanly into 8–16 crescent-shaped pungent cloves.',
    dominantColors: ['#F3F4F6', '#DDD6FE', '#4D7C0F'],
    colorFamily: 'white',
    shapeType: 'veg-bulb',
    keywords: ['garlic', 'lahsun', 'vellulli', 'bulb', 'allicin'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained fertile loam',
      water: 'Moderate during leafing; dry before harvest',
      climate: 'Cool Winter / Temperate',
      traits: 'Crushing cloves activates alliinase to convert alliin into antimicrobial allicin'
    },
    geography: {
      nativeOrigin: 'Central Asia & Northeastern Iran',
      producingNations: ['China', 'India', 'Bangladesh', 'Egypt', 'Spain']
    },
    produceInfo: {
      nutritionalInfo: '149 kcal / 100g • Manganese (1.7 mg), Vitamin B6 (1.2 mg), Vitamin C, Selenium, Allicin',
      healthInfo: 'Clinically studied for lipid & blood pressure balance, antimicrobial defense, and immune cell activation.',
      seasonalAvailability: 'Year-round cured bulbs; Spring–Summer fresh harvests',
      plantTreeInfo: 'Flat-bladed bulbous perennial grown as annual (40–60 cm); 150–180 days'
    }
  },

  // 9. Indian (Vegetables)
  {
    id: 'vg-bitter-gourd',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'indian-veg',
    categoryName: 'Indian',
    commonName: 'Bitter Gourd (Karela)',
    scientificName: 'Momordica charantia',
    family: 'Cucurbitaceae',
    localNames: ['Karela (Hindi)', 'Kakarakaya (Telugu)', 'Pavakkai (Tamil)'],
    visualProfile: 'Spindle-shaped bright jade-green gourd armored with distinctive bumpy longitudinal ridges and warty tubercles on slender tendril vines.',
    dominantColors: ['#15803D', '#4ADE80', '#FACC15'],
    colorFamily: 'green',
    shapeType: 'veg-pod',
    keywords: ['bitter gourd', 'karela', 'kakarakaya', 'pavakkai', 'indian vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained sandy loam on trellises',
      water: 'Regular moderate moisture',
      climate: 'Tropical & Warm Monsoon',
      traits: 'Contains charantin and polypeptide-p (plant insulin-like peptide)'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent & Tropical Asia',
      producingNations: ['India', 'China', 'Philippines', 'Thailand', 'Sri Lanka']
    },
    produceInfo: {
      nutritionalInfo: '17 kcal / 100g • 2.8g fiber • Vitamin C (84 mg), Folate, Zinc, Charantin & Momordicin',
      healthInfo: 'Renowned in Ayurveda & modern nutrition for glycemic sensitivity support and hepatic cleansing.',
      seasonalAvailability: 'Summer & Monsoon (Peak Apr–Oct)',
      plantTreeInfo: 'Fast-growing tendril cucurbit climber (2–4 m trellis); fruits ready in 55–65 days'
    }
  },
  {
    id: 'vg-drumstick',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'indian-veg',
    categoryName: 'Indian',
    commonName: 'Moringa Drumstick Pod',
    scientificName: 'Moringa oleifera',
    family: 'Moringaceae',
    localNames: ['Sahjan (Hindi)', 'Munagakaya (Telugu)', 'Murungakkai (Tamil)'],
    visualProfile: 'Slender three-angled pendant emerald pods (30–50 cm long) hanging beneath airy tripinnate feathery leaf canopies and fragrant creamy panicles.',
    dominantColors: ['#3F6212', '#65A30D', '#FEF9C3'],
    colorFamily: 'green',
    shapeType: 'veg-pod',
    keywords: ['moringa', 'drumstick', 'sahjan', 'munagakaya', 'indian vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Sandy or loamy dry-tolerant soil',
      water: 'Low; remarkably drought-hardy ("Miracle Tree")',
      climate: 'Tropical & Semi-Arid Subtropical',
      traits: 'Every organ—pods, leaves, flowers, seeds—is nutrient-dense and edible'
    },
    geography: {
      nativeOrigin: 'Foothills of the Himalayas, Northwestern India',
      producingNations: ['India (80%+ global output)', 'Philippines', 'Kenya', 'Ethiopia']
    },
    produceInfo: {
      nutritionalInfo: '37 kcal / 100g (pods) • 141 mg Vitamin C, Calcium, Iron, Potassium, Isothiocyanates',
      healthInfo: 'Anti-inflammatory powerhouse supporting bone strength, lactation nutrition, and blood glucose balance.',
      seasonalAvailability: 'Peak Spring–Summer & Monsoon (Feb–Sep)',
      plantTreeInfo: 'Fast-growing softwood tree (6–10 m); bears pods within 6–8 months of planting'
    }
  },

  // 10. Wild (Vegetables)
  {
    id: 'vg-fiddlehead',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'wild-veg',
    categoryName: 'Wild',
    commonName: 'Ostrich Fern Fiddlehead',
    scientificName: 'Matteuccia struthiopteris',
    family: 'Onocleaceae',
    localNames: ['Linguda / Kasrod (Himalayan India)', 'Fiddlehead Greens'],
    visualProfile: 'Tightly coiled emerald-green spiral crozier shoots resembling violin scrolls, emerging from streamside forest crowns in spring.',
    dominantColors: ['#166534', '#4ADE80', '#78350F'],
    colorFamily: 'green',
    shapeType: 'fern',
    keywords: ['fiddlehead', 'linguda', 'wild vegetable', 'foraged', 'fern shoot'],
    cultivation: {
      sunlight: 'Filtered Woodland Shade',
      soil: 'Moist, humus-rich riparian alluvial soil',
      water: 'High moisture along forest streams',
      climate: 'Cool Temperate & Himalayan Montane',
      traits: 'Traditional spring wild-foraged delicacy (must always be boiled/steamed before eating)'
    },
    geography: {
      nativeOrigin: 'Northern Hemisphere Temperate Riverbanks & Himalayas',
      producingNations: ['India (Himachal, Uttarakhand)', 'Canada', 'United States', 'Japan']
    },
    produceInfo: {
      nutritionalInfo: '34 kcal / 100g • 4.5g protein • Omega-3 & Omega-6 fatty acids, Vitamin A, Vitamin C, Potassium',
      healthInfo: 'Antioxidant polyphenol-rich forest green providing plant omega fatty acids and trace iron.',
      seasonalAvailability: 'Brief Spring Flush (April–June)',
      plantTreeInfo: 'Perennial woodland fern crown (1 m fronds); tender shoots harvested at 10–15 cm'
    }
  },
  {
    id: 'vg-purslane',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'wild-veg',
    categoryName: 'Wild',
    commonName: 'Wild Common Purslane',
    scientificName: 'Portulaca oleracea',
    family: 'Portulacaceae',
    localNames: ['Kulfa (Hindi)', 'Gangavalli Kura (Telugu)', 'Paruppu Keerai (Tamil)'],
    visualProfile: 'Prostrate succulent wild green with reddish stems, glossy paddle-shaped fleshy leaves, and tiny sunny yellow blossoms.',
    dominantColors: ['#3F6212', '#84CC16', '#9F1239'],
    colorFamily: 'green',
    shapeType: 'veg-leafy',
    keywords: ['purslane', 'kulfa', 'gangavalli', 'wild vegetable', 'omega 3'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Dry to moist sandy soils; thrives spontaneously in gardens',
      water: 'Very low; CAM/C4 drought resilience',
      climate: 'Tropical, Mediterranean & Summer Temperate',
      traits: 'Highest plant-based ALA Omega-3 fatty acid level among leafy greens'
    },
    geography: {
      nativeOrigin: 'North Africa, Middle East & Indian Subcontinent',
      producingNations: ['India', 'Greece', 'Turkey', 'Mexico', 'Middle East']
    },
    produceInfo: {
      nutritionalInfo: '20 kcal / 100g • 300–400 mg ALA Omega-3 / 100g • Vitamin E, Vitamin C, Magnesium, Potassium',
      healthInfo: 'Cooling succulent summer green supporting vascular omega balance, hydration, and electrolyte recovery.',
      seasonalAvailability: 'Warm Summer & Monsoon',
      plantTreeInfo: 'Trailing succulent annual herb (10–25 cm); matures in 30–40 days'
    }
  },

  // 11. Exotic (Vegetables)
  {
    id: 'vg-artichoke',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'exotic-veg',
    categoryName: 'Exotic',
    commonName: 'Globe Artichoke',
    scientificName: 'Cynara cardunculus var. scolymus',
    family: 'Asteraceae',
    localNames: ['Hathichak (Hindi)', 'Carciofo (Italian)', 'Artichaut (French)'],
    visualProfile: 'Architectural rosette of silvery sage-green jagged leaves cradling sculpted green-purple scaly flower buds with tender fleshy hearts.',
    dominantColors: ['#4D7C0F', '#84A98C', '#7E22CE'],
    colorFamily: 'green',
    shapeType: 'veg-broccoli',
    keywords: ['artichoke', 'globe artichoke', 'exotic vegetable', 'cynarin'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep, fertile, well-drained loam',
      water: 'Regular moisture during bud formation',
      climate: 'Mild Coastal Mediterranean',
      traits: 'Edible portion is the immature thistle flower bud before violet petals open'
    },
    geography: {
      nativeOrigin: 'Mediterranean Basin',
      producingNations: ['Italy', 'Egypt', 'Spain', 'Peru', 'United States (California)']
    },
    produceInfo: {
      nutritionalInfo: '47 kcal / 100g • 5.4g fiber • Cynarin, Inulin, Folate, Vitamin K, Magnesium',
      healthInfo: 'Cynarin stimulates healthy bile flow & liver lipid metabolism; high inulin acts as a premier prebiotic.',
      seasonalAvailability: 'Spring & Autumn',
      plantTreeInfo: 'Stately perennial thistle (1.2–1.6 m); produces 6–10 buds per plant'
    }
  },
  {
    id: 'vg-romanesco',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'exotic-veg',
    categoryName: 'Exotic',
    commonName: 'Romanesco Cauliflower',
    scientificName: 'Brassica oleracea var. botrytis',
    family: 'Brassicaceae',
    localNames: ['Romanesco Broccoli', 'Fractal Cauliflower'],
    visualProfile: 'Hypnotic chartreuse-lime inflorescence arranged in logarithmic Fibonacci spirals of pointed conical fractal florets.',
    dominantColors: ['#84CC16', '#A3E635', '#365314'],
    colorFamily: 'green',
    shapeType: 'veg-broccoli',
    keywords: ['romanesco', 'fractal vegetable', 'exotic vegetable', 'lime green'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rich, evenly moist brassica loam',
      water: 'Consistent moisture',
      climate: 'Cool Temperate',
      traits: 'Famous biological demonstration of Fibonacci spiral phyllotaxis'
    },
    geography: {
      nativeOrigin: 'Lazio / Rome Region, Italy (documented 16th century)',
      producingNations: ['Italy', 'France', 'United States', 'United Kingdom']
    },
    produceInfo: {
      nutritionalInfo: '25 kcal / 100g • 2.5g fiber • Vitamin C (88 mg), Vitamin K, Carotenoids, Zinc',
      healthInfo: 'Nutty-sweet brassica rich in carotenoids and sulfur-containing glucosinolates for cellular wellness.',
      seasonalAvailability: 'Autumn to Winter',
      plantTreeInfo: 'Upright cool-season annual (60–75 cm); 75–90 days to harvest'
    }
  },

  // 12. Other Vegetables
  {
    id: 'vg-sweet-corn',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'other-veg',
    categoryName: 'Other Vegetables',
    commonName: 'Golden Sweet Corn',
    scientificName: 'Zea mays convar. saccharata',
    family: 'Poaceae',
    localNames: ['Bhutta / Makka (Hindi)', 'Mokkajonna (Telugu)', 'Cholam (Tamil)'],
    visualProfile: 'Tall jointed grass stalks producing silk-tasseled ears packed with rows of glossy golden-yellow sweet kernels wrapped in emerald husks.',
    dominantColors: ['#FACC15', '#EAB308', '#3F6212'],
    colorFamily: 'yellow',
    shapeType: 'veg-corn',
    keywords: ['corn', 'sweet corn', 'maize', 'bhutta', 'yellow kernels'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rich nitrogen-fed loam planted in blocks for wind pollination',
      water: 'High during tasseling and ear fill',
      climate: 'Warm Temperate & Tropical',
      traits: 'C4 photosynthetic grass; each silk strand leads to one kernel ovule'
    },
    geography: {
      nativeOrigin: 'Balsas River Valley, Mexico (domesticated from teosinte)',
      producingNations: ['United States', 'China', 'Brazil', 'India', 'Mexico']
    },
    produceInfo: {
      nutritionalInfo: '86 kcal / 100g • 2.0g fiber • Lutein & Zeaxanthin, Folate, Vitamin B1, Magnesium',
      healthInfo: 'Carotenoids lutein & zeaxanthin concentrate in retinal macula to filter blue light.',
      seasonalAvailability: 'Summer & Monsoon',
      plantTreeInfo: 'Tall monoecious grass (1.8–2.5 m); ready 70–90 days from sowing'
    }
  },
  {
    id: 'vg-zucchini',
    domain: 'vegetables',
    group: 'Regional & Specialty',
    categoryId: 'other-veg',
    categoryName: 'Other Vegetables',
    commonName: 'Courgette / Zucchini',
    scientificName: 'Cucurbita pepo',
    family: 'Cucurbitaceae',
    localNames: ['Turai-style Zucchini', 'Courgette (French)', 'Zucchina (Italian)'],
    visualProfile: 'Cylindrical deep glossy emerald-green (or golden-yellow) summer squash with tender creamy white flesh and edible golden blossoms.',
    dominantColors: ['#166534', '#22C55E', '#FACC15'],
    colorFamily: 'green',
    shapeType: 'veg-pod',
    keywords: ['zucchini', 'courgette', 'squash', 'green vegetable'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Compost-rich well-drained soil',
      water: 'Regular deep watering at base',
      climate: 'Warm Temperate & Mild Subtropics',
      traits: 'Compact non-vining bush squash producing abundant fruits rapidly'
    },
    geography: {
      nativeOrigin: 'Mesoamerica (bred in Milan, Italy in 19th century)',
      producingNations: ['Italy', 'Spain', 'United States', 'France', 'India']
    },
    produceInfo: {
      nutritionalInfo: '17 kcal / 100g • 95% water • Potassium (261 mg), Vitamin C, Vitamin B6, Lutein',
      healthInfo: 'Ultra-low calorie hydrating vegetable supporting digestion, eye carotenoids, and potassium balance.',
      seasonalAvailability: 'Late Spring through Early Autumn',
      plantTreeInfo: 'Broad bush cucurbit (75 cm spread); harvests begin 45–55 days after sowing'
    }
  },

  // ======================== DOMAIN 04: FRUITS (8 CATEGORIES) ========================
  // 1. Other Fruits
  {
    id: 'fr-pomegranate',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'other-fruits',
    categoryName: 'Other Fruits',
    commonName: 'Pomegranate',
    scientificName: 'Punica granatum',
    family: 'Lythraceae',
    localNames: ['Anaar (Hindi)', 'Danimma (Telugu)', 'Mathulai (Tamil)'],
    visualProfile: 'Leathery ruby-scarlet crown-topped sphere opening to reveal honeycomb white pith chambers packed with jewel-like translucent crimson arils.',
    dominantColors: ['#9F1239', '#E11D48', '#FDE68A'],
    colorFamily: 'red',
    shapeType: 'fruit-round',
    keywords: ['pomegranate', 'anaar', 'danimma', 'ruby arils', 'punica'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep loamy or calcareous dryland soil',
      water: 'Moderate; drought-tolerant once fruiting',
      climate: 'Semi-Arid Warm Temperate & Tropical Dry',
      traits: 'Rich in punicalagin ellagitannins (3x green tea antioxidant capacity)'
    },
    geography: {
      nativeOrigin: 'Iran to Northern India (Himalayan foothills)',
      producingNations: ['India', 'Iran', 'Turkey', 'United States', 'Spain']
    },
    produceInfo: {
      nutritionalInfo: '83 kcal / 100g • 4.0g fiber • Vitamin C, Vitamin K, Folate, Potassium, Punicalagins',
      healthInfo: 'Clinically studied for endothelial vascular health, gut urolithin-A conversion, and anti-inflammatory recovery.',
      seasonalAvailability: 'Autumn through Winter (Year-round staggered bahar crops in India)',
      plantTreeInfo: 'Multi-stemmed deciduous shrub/small tree (3–5 m); fruits mature 5–7 months post-bloom'
    }
  },
  {
    id: 'fr-watermelon',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'other-fruits',
    categoryName: 'Other Fruits',
    commonName: 'Watermelon',
    scientificName: 'Citrullus lanatus',
    family: 'Cucurbitaceae',
    localNames: ['Tarbooz (Hindi)', 'Puchakaya (Telugu)', 'Tharpoosani (Tamil)'],
    visualProfile: 'Large striped dark-and-light emerald pepo fruit bursting inside with crisp, juicy scarlet-crimson flesh rich in lycopene and citrulline.',
    dominantColors: ['#15803D', '#E11D48', '#86EFAC'],
    colorFamily: 'red',
    shapeType: 'fruit-melon',
    keywords: ['watermelon', 'tarbooz', 'puchakaya', 'summer fruit', 'melon'],
    cultivation: {
      sunlight: 'Full Blazing Sun',
      soil: 'Warm, sandy loam',
      water: 'High during vine growth; reduced near ripening to concentrate Brix sugar',
      climate: 'Hot Tropical & Summer Temperate',
      traits: '92% structured hydration with natural L-citrulline amino acid'
    },
    geography: {
      nativeOrigin: 'Northeastern & Southern Africa (Kalahari)',
      producingNations: ['China', 'Turkey', 'India', 'Brazil', 'United States']
    },
    produceInfo: {
      nutritionalInfo: '30 kcal / 100g • 92% water • Lycopene (4,532 µg), L-Citrulline, Vitamin C, Vitamin A',
      healthInfo: 'Ideal summer electrolyte hydration; L-citrulline supports nitric oxide circulation and muscle recovery.',
      seasonalAvailability: 'Peak Hot Summer (March–July)',
      plantTreeInfo: 'Sprawling ground vine (3–5 m); matures 75–90 days from seed'
    }
  },

  // 2. Tropical (Fruits)
  {
    id: 'fr-mango',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'tropical-fruits',
    categoryName: 'Tropical',
    commonName: 'Alphonso & Banganapalli Mango',
    scientificName: 'Mangifera indica',
    family: 'Anacardiaceae',
    localNames: ['Aam (Hindi)', 'Mamidi (Telugu)', 'Maampazham (Tamil)'],
    visualProfile: 'Kidney-shaped golden-saffron and blush-crimson drupe enveloping velvety, fiberless aromatic amber pulp around a flat fibrous endocarp stone.',
    dominantColors: ['#F59E0B', '#FBBF24', '#EA580C'],
    colorFamily: 'yellow',
    shapeType: 'fruit-mango',
    keywords: ['mango', 'aam', 'mamidi', 'alphonso', 'tropical fruit', 'king of fruits'],
    cultivation: {
      sunlight: 'Full Tropical Sun',
      soil: 'Deep, well-drained alluvial or red laterite loam',
      water: 'Dry cool winter triggers flowering; moisture needed during fruit swell',
      climate: 'Tropical & Monsoon Subtropical',
      traits: 'Over 1,000 named cultivars in India; fragrant terpene-rich skin'
    },
    geography: {
      nativeOrigin: 'Northeast India, Myanmar & Bangladesh',
      producingNations: ['India (~45% global harvest)', 'Indonesia', 'China', 'Mexico', 'Thailand']
    },
    produceInfo: {
      nutritionalInfo: '60 kcal / 100g • Vitamin C (36 mg), Beta-Carotene, Folate, Copper, Mangiferin polyphenols',
      healthInfo: 'Mangiferin & carotenoids nourish eye health, skin glow, digestive amylase enzymes, and immunity.',
      seasonalAvailability: 'Spring & Summer (April–July in India)',
      plantTreeInfo: 'Grand evergreen canopy tree (10–30 m); lives 100+ years'
    }
  },
  {
    id: 'fr-papaya',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'tropical-fruits',
    categoryName: 'Tropical',
    commonName: 'Tropical Papaya',
    scientificName: 'Carica papaya',
    family: 'Caricaceae',
    localNames: ['Papita (Hindi)', 'Boppayi (Telugu)', 'Pappali (Tamil)'],
    visualProfile: 'Elongated pear-shaped melon-like berry turning golden-amber on ripening, enclosing bright coral-orange buttery flesh and glistening peppery black seeds.',
    dominantColors: ['#F97316', '#FACC15', '#1F2937'],
    colorFamily: 'orange',
    shapeType: 'fruit-papaya',
    keywords: ['papaya', 'papita', 'boppayi', 'tropical fruit', 'papain'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rich, ultra-well-drained sandy loam',
      water: 'Regular irrigation without standing water',
      climate: 'Tropical Frost-Free Year-Round',
      traits: 'Fast-growing giant herb; latex contains protein-digesting enzyme papain'
    },
    geography: {
      nativeOrigin: 'Southern Mexico & Central America',
      producingNations: ['India (#1 producer)', 'Dominican Republic', 'Brazil', 'Mexico', 'Indonesia']
    },
    produceInfo: {
      nutritionalInfo: '43 kcal / 100g • Vitamin C (61 mg), Folate, Lycopene, Beta-Cryptoxanthin, Papain enzyme',
      healthInfo: 'Natural papain aids protein digestion; high Vitamin C & carotenoids support immune & skin repair.',
      seasonalAvailability: 'Year-round in tropics',
      plantTreeInfo: 'Unbranched hollow-trunked giant herb (3–6 m); fruits within 9–11 months of planting'
    }
  },

  // 3. Indian (Fruits)
  {
    id: 'fr-amla',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'indian-fruits',
    categoryName: 'Indian',
    commonName: 'Indian Gooseberry (Amla)',
    scientificName: 'Phyllanthus emblica',
    family: 'Phyllanthaceae',
    localNames: ['Amla (Hindi)', 'Usirikaya (Telugu)', 'Nellikai (Tamil)', 'Amalaki (Sanskrit)'],
    visualProfile: 'Translucent pale chartreuse-green six-ribbed spherical berries clustered closely along feathery pinnate branchlets.',
    dominantColors: ['#84CC16', '#BEF264', '#3F6212'],
    colorFamily: 'green',
    shapeType: 'fruit-round',
    keywords: ['amla', 'gooseberry', 'usirikaya', 'nellikai', 'indian fruit', 'vitamin c'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Hardy in sandy, rocky, and moderately alkaline soils',
      water: 'Low once established',
      climate: 'Tropical & Subtropical Drylands',
      traits: 'Heat-stable Vitamin C bound to gallic & ellagic tannins'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent',
      producingNations: ['India', 'Nepal', 'Sri Lanka', 'Thailand']
    },
    produceInfo: {
      nutritionalInfo: '44 kcal / 100g • 445–600 mg Vitamin C / 100g (20x orange), Emblicanin tannins, Chromium',
      healthInfo: 'Foundational Rasayana fruit in Triphala & Chyawanprash; supports immunity, hair vitality, and lipid balance.',
      seasonalAvailability: 'Late Autumn through Winter (Oct–Feb)',
      plantTreeInfo: 'Graceful deciduous tree (8–15 m); begins bearing in 4–5 years'
    }
  },
  {
    id: 'fr-custard-apple',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'indian-fruits',
    categoryName: 'Indian',
    commonName: 'Custard Apple (Sitaphal)',
    scientificName: 'Annona squamosa',
    family: 'Annonaceae',
    localNames: ['Sitaphal / Sharifa (Hindi)', 'Seethaphalam (Telugu)', 'Seetha Pazham (Tamil)'],
    visualProfile: 'Knobby sage-green pine-cone-like aggregate fruit whose segments part softly to expose snow-white aromatic custard-sweet pulp around shiny black seeds.',
    dominantColors: ['#65A30D', '#A3E635', '#F8FAFC'],
    colorFamily: 'green',
    shapeType: 'fruit-round',
    keywords: ['custard apple', 'sitaphal', 'seethaphalam', 'sugar apple', 'indian fruit'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rocky, sandy, well-drained upland soil',
      water: 'Low to moderate; rain-fed hillside hardy',
      climate: 'Semi-Arid Tropics',
      traits: 'Aggregate syncarp formed from fused carpels'
    },
    geography: {
      nativeOrigin: 'Tropical Americas & West Indies (naturalized deeply across Deccan India)',
      producingNations: ['India (Maharashtra, Telangana, AP)', 'Brazil', 'Thailand', 'Taiwan']
    },
    produceInfo: {
      nutritionalInfo: '94 kcal / 100g • 4.4g fiber • Vitamin C (36 mg), Vitamin B6, Magnesium, Potassium',
      healthInfo: 'Rich natural energy, magnesium for muscle relaxation, and acetogenin-free pulp packed with B6.',
      seasonalAvailability: 'Post-Monsoon Autumn (August–December)',
      plantTreeInfo: 'Semi-deciduous spreading small tree (3–6 m)'
    }
  },

  // 4. Common Fruits
  {
    id: 'fr-banana',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'common-fruits',
    categoryName: 'Common Fruits',
    commonName: 'Cavendish & Yelakki Banana',
    scientificName: 'Musa acuminata',
    family: 'Musaceae',
    localNames: ['Kela (Hindi)', 'Aratipandu (Telugu)', 'Vazhaipazham (Tamil)'],
    visualProfile: 'Curved sunshine-yellow crescent berries arranged in tiered hands along a heavy hanging bunch beneath colossal paddle-shaped green leaves.',
    dominantColors: ['#FACC15', '#FEF08A', '#3F6212'],
    colorFamily: 'yellow',
    shapeType: 'fruit-banana',
    keywords: ['banana', 'kela', 'aratipandu', 'common fruit', 'yellow fruit'],
    cultivation: {
      sunlight: 'Full Sun (wind-sheltered)',
      soil: 'Deep, moist, potassium-rich alluvial loam',
      water: 'High consistent irrigation',
      climate: 'Humid Tropical & Subtropical',
      traits: 'World’s largest herbaceous flowering plant; pseudostem formed of overlapping leaf sheaths'
    },
    geography: {
      nativeOrigin: 'Maritime Southeast Asia & New Guinea',
      producingNations: ['India (#1 global producer)', 'China', 'Indonesia', 'Brazil', 'Ecuador']
    },
    produceInfo: {
      nutritionalInfo: '89 kcal / 100g • 2.6g fiber • Potassium (358 mg), Vitamin B6 (0.4 mg), Prebiotic pectin & resistant starch',
      healthInfo: 'Instant clean carbohydrate fuel, potassium blood-pressure support, and soothing prebiotic gut nourishment.',
      seasonalAvailability: 'Year-round',
      plantTreeInfo: 'Giant perennial rhizomatous herb (2–5 m); fruits 10–12 months after sucker planting'
    }
  },
  {
    id: 'fr-apple',
    domain: 'fruits',
    group: 'High-Volume & Regional',
    categoryId: 'common-fruits',
    categoryName: 'Common Fruits',
    commonName: 'Orchard Apple',
    scientificName: 'Malus domestica',
    family: 'Rosaceae',
    localNames: ['Seb (Hindi)', 'Apple (Telugu/Tamil)', 'Pomme (French)'],
    visualProfile: 'Crisp ruby-scarlet and honey-gold pome fruit with creamy-white aromatic juicy flesh surrounding a five-carpel star core.',
    dominantColors: ['#DC2626', '#F87171', '#FEF3C7'],
    colorFamily: 'red',
    shapeType: 'fruit-round',
    keywords: ['apple', 'seb', 'common fruit', 'red apple', 'orchard'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained fertile mountain loam',
      water: 'Moderate regular orchard irrigation',
      climate: 'Cool Temperate (requires 800–1,200 winter chill hours)',
      traits: 'Skin rich in quercetin & ursolic acid; requires cross-pollination by bees'
    },
    geography: {
      nativeOrigin: 'Tian Shan Mountains, Kazakhstan',
      producingNations: ['China', 'United States', 'Turkey', 'Poland', 'India (Himachal, Kashmir)']
    },
    produceInfo: {
      nutritionalInfo: '52 kcal / 100g • 2.4g Pectin fiber • Quercetin, Catechin, Vitamin C, Potassium',
      healthInfo: 'Soluble pectin feeds butyrate-producing gut flora and supports healthy LDL cholesterol clearance.',
      seasonalAvailability: 'Late Summer & Autumn (stores well year-round)',
      plantTreeInfo: 'Deciduous grafted orchard tree (3–6 m); bears for 30–50 years'
    }
  },

  // 5. Exotic (Fruits)
  {
    id: 'fr-dragonfruit',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'exotic-fruits',
    categoryName: 'Exotic',
    commonName: 'Dragon Fruit (Pitaya)',
    scientificName: 'Selenicereus undatus',
    family: 'Cactaceae',
    localNames: ['Kamalam (India)', 'Pitaya', 'Thanh Long (Vietnamese)'],
    visualProfile: 'Flamboyant neon-magenta fruit armored with lime-tipped flame bracts, enclosing speckled snow-white or vibrant ruby flesh dotted with tiny crunchy black seeds.',
    dominantColors: ['#DB2777', '#84CC16', '#F8FAFC'],
    colorFamily: 'pink',
    shapeType: 'fruit-dragon',
    keywords: ['dragon fruit', 'pitaya', 'kamalam', 'exotic fruit', 'pink cactus fruit'],
    cultivation: {
      sunlight: 'Full Sun to Light Afternoon Shade',
      soil: 'Well-drained sandy organic soil on concrete/wood trellis posts',
      water: 'Low to moderate (epiphytic climbing cactus)',
      climate: 'Tropical & Warm Dryland',
      traits: 'Giant fragrant white night-blooming "Moonflower" blossoms open for a single night'
    },
    geography: {
      nativeOrigin: 'Southern Mexico & Central America',
      producingNations: ['Vietnam', 'China', 'Indonesia', 'India (Maharashtra, Gujarat)', 'Thailand']
    },
    produceInfo: {
      nutritionalInfo: '50 kcal / 100g • 3.0g oligosaccharide fiber • Magnesium (40 mg), Iron, Betacyanins (red flesh), Vitamin C',
      healthInfo: 'Prebiotic oligosaccharides nourish gut flora; high magnesium & antioxidant betacyanins combat oxidative stress.',
      seasonalAvailability: 'Summer through Autumn (June–November)',
      plantTreeInfo: 'Climbing triangular-stemmed cactus (2–3 m trellis); fruits 30–40 days post-pollination'
    }
  },
  {
    id: 'fr-mangosteen',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'exotic-fruits',
    categoryName: 'Exotic',
    commonName: 'Purple Mangosteen',
    scientificName: 'Garcinia mangostana',
    family: 'Clusiaceae',
    localNames: ['Queen of Fruits', 'Mangustan (Malay)', 'Mangkut (Thai)'],
    visualProfile: 'Deep velvet aubergine-purple thick rind topped by a 4-lobed green calyx, parting to reveal snow-white citrus-like translucent sweet-tart segments.',
    dominantColors: ['#581C87', '#9333EA', '#FAF8F5'],
    colorFamily: 'purple',
    shapeType: 'fruit-round',
    keywords: ['mangosteen', 'exotic fruit', 'queen of fruits', 'purple rind', 'xanthones'],
    cultivation: {
      sunlight: 'Filtered Shade when young; Sun once mature',
      soil: 'Deep, rich, consistently moist equatorial loam',
      water: 'High year-round humidity & rainfall',
      climate: 'Ultra-Humid Equatorial Tropics (within 15° of Equator)',
      traits: 'Apomictic clonal seed reproduction; pericarp rich in alpha-mangostin xanthones'
    },
    geography: {
      nativeOrigin: 'Sunda Islands & Malay Peninsula',
      producingNations: ['Thailand', 'Indonesia', 'Malaysia', 'Vietnam', 'India (Nilgiris/Kerala)']
    },
    produceInfo: {
      nutritionalInfo: '73 kcal / 100g • 1.8g fiber • Xanthones (alpha-mangostin), Manganese, Folate, Vitamin C',
      healthInfo: 'Prized for rare polyphenol xanthones with potent anti-inflammatory and cellular antioxidant activity.',
      seasonalAvailability: 'Mid-Summer & Monsoon (May–September)',
      plantTreeInfo: 'Slow-growing pyramidal evergreen tree (10–25 m); bears after 7–10 years'
    }
  },

  // 6. Wild (Fruits)
  {
    id: 'fr-jamun',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'wild-fruits',
    categoryName: 'Wild',
    commonName: 'Java Plum (Jamun)',
    scientificName: 'Syzygium cumini',
    family: 'Myrtaceae',
    localNames: ['Jamun (Hindi)', 'Neredu (Telugu)', 'Naaval Pazham (Tamil)'],
    visualProfile: 'Glossy inky-purple oblong wild berries hanging in clusters beneath dense evergreen trees, yielding sweet-astringent magenta pulp that stains tongues violet.',
    dominantColors: ['#3B0764', '#6B21A8', '#14532D'],
    colorFamily: 'purple',
    shapeType: 'fruit-berry',
    keywords: ['jamun', 'java plum', 'neredu', 'wild fruit', 'purple berry'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep loamy or riverine soils; survives seasonal flooding and drought',
      water: 'Low once established',
      climate: 'Tropical & Subtropical Monsoon',
      traits: 'Rich in anthocyanins & jamboline glycoside in seeds'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent & Southeast Asia',
      producingNations: ['India', 'Bangladesh', 'Indonesia', 'Sri Lanka', 'Brazil']
    },
    produceInfo: {
      nutritionalInfo: '60 kcal / 100g • Vitamin C, Iron, Potassium, Anthocyanins, Jamboline (seeds)',
      healthInfo: 'Low-glycemic monsoon fruit traditionally valued for healthy blood-sugar metabolism and digestive astringency.',
      seasonalAvailability: 'Early Monsoon (June–August)',
      plantTreeInfo: 'Stately evergreen avenue & forest tree (15–30 m); lives 100+ years'
    }
  },
  {
    id: 'fr-bael',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'wild-fruits',
    categoryName: 'Wild',
    commonName: 'Wood Apple / Bael Fruit',
    scientificName: 'Aegle marmelos',
    family: 'Rutaceae',
    localNames: ['Bel (Hindi)', 'Maredu (Telugu)', 'Vilvam (Tamil)', 'Bilva (Sanskrit)'],
    visualProfile: 'Armored woody greenish-gold globular shell enclosing fragrant saffron-amber fibrous sweet pulp and sticky aromatic seeds.',
    dominantColors: ['#A16207', '#CA8A04', '#4D7C0F'],
    colorFamily: 'yellow',
    shapeType: 'fruit-round',
    keywords: ['bael', 'bel', 'wood apple', 'maredu', 'vilvam', 'wild fruit'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Dry rocky, swampy, or alkaline wasteland soils',
      water: 'Minimal; extreme drought survivor',
      climate: 'Tropical & Subtropical Dry Forests',
      traits: 'Sacred trifoliate leaves; fruits take 10–11 months on the tree to ripen'
    },
    geography: {
      nativeOrigin: 'India, Nepal & Myanmar',
      producingNations: ['India', 'Sri Lanka', 'Thailand', 'Bangladesh']
    },
    produceInfo: {
      nutritionalInfo: '137 kcal / 100g • Riboflavin (B2), Beta-Carotene, Tannins, Marmelosin, Pectin',
      healthInfo: 'Cooling summer Bel Sherbet restores gut regularity, soothes colitis, and prevents heat exhaustion.',
      seasonalAvailability: 'Peak Hot Summer (March–June)',
      plantTreeInfo: 'Thorny deciduous aromatic citrus-family tree (8–12 m)'
    }
  },

  // 7. Berries
  {
    id: 'fr-strawberry',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'berries',
    categoryName: 'Berries',
    commonName: 'Garden Strawberry',
    scientificName: 'Fragaria × ananassa',
    family: 'Rosaceae',
    localNames: ['Strawberry', 'Fraise (French)'],
    visualProfile: 'Heart-shaped scarlet-red accessory fruit studded externally with golden achenes and crowned by crisp five-lobed green sepals.',
    dominantColors: ['#DC2626', '#F43F5E', '#22C55E'],
    colorFamily: 'red',
    shapeType: 'fruit-berry',
    keywords: ['strawberry', 'berry', 'red fruit', 'mahabaleshwar'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Slightly acidic (pH 5.5–6.5), sandy organic mulch beds',
      water: 'Regular drip moisture',
      climate: 'Cool Temperate & Highland Subtropical',
      traits: 'Propagates via creeping stolon runners; botanically an enlarged receptacle'
    },
    geography: {
      nativeOrigin: 'Bred in Brittany, France (1750s cross of American species)',
      producingNations: ['China', 'United States', 'Egypt', 'Turkey', 'India (Mahabaleshwar)']
    },
    produceInfo: {
      nutritionalInfo: '32 kcal / 100g • 2.0g fiber • Vitamin C (59 mg), Manganese, Folate, Pelargonidin anthocyanins',
      healthInfo: 'Low-sugar antioxidant berry supporting cardiovascular endothelial health, collagen synthesis, and metabolic balance.',
      seasonalAvailability: 'Winter–Spring (Dec–Apr in India); Spring–Summer in temperate zones',
      plantTreeInfo: 'Low stoloniferous perennial herb (15–25 cm)'
    }
  },
  {
    id: 'fr-blueberry',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'berries',
    categoryName: 'Berries',
    commonName: 'Highbush Blueberry',
    scientificName: 'Vaccinium corymbosum',
    family: 'Ericaceae',
    localNames: ['Blueberry', 'Myrtille (French)'],
    visualProfile: 'Plump indigo-blue spherical berries dusted in a natural silvery-white waxy epicuticular bloom and tipped with a star-shaped calyx crown.',
    dominantColors: ['#1E3A8A', '#4338CA', '#93C5FD'],
    colorFamily: 'blue',
    shapeType: 'fruit-berry',
    keywords: ['blueberry', 'berry', 'indigo', 'antioxidant', 'anthocyanin'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Strictly acidic peaty soil (pH 4.2–5.2)',
      water: 'Consistent acidic rainwater/drip moisture',
      climate: 'Temperate (requires winter chill hours)',
      traits: 'Mycorrhizal roots lack root hairs and depend on acidic organic mulch'
    },
    geography: {
      nativeOrigin: 'Eastern North America',
      producingNations: ['United States', 'Peru', 'Canada', 'Chile', 'Poland']
    },
    produceInfo: {
      nutritionalInfo: '57 kcal / 100g • 2.4g fiber • Delphinidin & Malvidin anthocyanins, Vitamin K, Manganese, Vitamin C',
      healthInfo: 'Benchmark neuroprotective berry studied for cognitive memory support, vascular elasticity, and retinal care.',
      seasonalAvailability: 'Summer (June–August Northern Hemisphere; Winter from Southern Hemisphere)',
      plantTreeInfo: 'Deciduous woody heath shrub (1.2–2 m); lives 30–50 years'
    }
  },

  // 8. Citrus Fruits
  {
    id: 'fr-sweet-orange',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'citrus-fruits',
    categoryName: 'Citrus Fruits',
    commonName: 'Nagpur & Valencia Sweet Orange',
    scientificName: 'Citrus × sinensis',
    family: 'Rutaceae',
    localNames: ['Santra / Malta (Hindi)', 'Bathayi / Kamala (Telugu)', 'Saathukudi (Tamil)'],
    visualProfile: 'Dimpled fragrant tangerine-gold hesperidium rind rich in limonene oil glands enclosing juicy translucent amber-orange segmented pulp.',
    dominantColors: ['#EA580C', '#FB923C', '#2D6A4F'],
    colorFamily: 'orange',
    shapeType: 'fruit-citrus',
    keywords: ['orange', 'citrus', 'santra', 'nagpur orange', 'vitamin c'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep, well-drained neutral to slightly acidic sandy loam',
      water: 'Moderate regular irrigation',
      climate: 'Subtropical & Mediterranean',
      traits: 'Evergreen glossy aromatic leaves with winged petioles and white orange-blossom scent'
    },
    geography: {
      nativeOrigin: 'Southern China, Northeast India & Myanmar',
      producingNations: ['Brazil', 'India', 'China', 'United States', 'Spain']
    },
    produceInfo: {
      nutritionalInfo: '47 kcal / 100g • 2.4g pectin fiber • Vitamin C (53 mg), Hesperidin flavonoid, Folate, Potassium',
      healthInfo: 'Hesperidin & Vitamin C strengthen capillary walls, boost iron absorption, and support immune defense.',
      seasonalAvailability: 'Autumn through Spring (Peak Nov–Mar)',
      plantTreeInfo: 'Evergreen grafted citrus tree (4–8 m); produces 300–600+ fruits/tree annually'
    }
  },
  {
    id: 'fr-key-lime',
    domain: 'fruits',
    group: 'Specialty & Botanical',
    categoryId: 'citrus-fruits',
    categoryName: 'Citrus Fruits',
    commonName: 'Kagzi Acid Lime',
    scientificName: 'Citrus aurantiifolia',
    family: 'Rutaceae',
    localNames: ['Nimbu (Hindi)', 'Nimmakaya (Telugu)', 'Elumichai (Tamil)'],
    visualProfile: 'Thin-skinned, ultra-aromatic chartreuse-to-lemon-yellow spherical citrus fruits packed with tart, fragrant emerald-clear juice.',
    dominantColors: ['#84CC16', '#FACC15', '#15803D'],
    colorFamily: 'yellow',
    shapeType: 'fruit-citrus',
    keywords: ['lime', 'lemon', 'nimbu', 'nimmakaya', 'citrus', 'kagzi'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained light loam',
      water: 'Moderate; sensitive to waterlogging',
      climate: 'Tropical & Frost-Free Subtropical',
      traits: 'Ever-bearing thorns & glossy aromatic leaves; blooms & fruits in overlapping waves'
    },
    geography: {
      nativeOrigin: 'Maritime Southeast Asia & Northeastern India',
      producingNations: ['India', 'Mexico', 'China', 'Argentina', 'Brazil']
    },
    produceInfo: {
      nutritionalInfo: '30 kcal / 100g • Citric Acid (5–7%), Vitamin C (29 mg), Limonene, Eriocitrin flavonoids',
      healthInfo: 'Natural citric acid helps prevent kidney stone crystallization, enhances culinary iron uptake, and refreshes hydration.',
      seasonalAvailability: 'Year-round (Peak Summer & Monsoon)',
      plantTreeInfo: 'Spiny bushy evergreen citrus tree (3–5 m)'
    }
  }
];
