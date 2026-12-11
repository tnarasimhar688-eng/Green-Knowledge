/**
 * Standardized Botanical & Floriculture Specimen Dataset
 * Covers all 15 Plant categories (Domain 01) and all 12 Flower categories (Domain 02).
 */

window.SPECIMENS_PLANTS_FLOWERS = [
  // ======================== DOMAIN 01: PLANTS (15 CATEGORIES) ========================
  // 1. Trees
  {
    id: 'pl-banyan',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'trees',
    categoryName: 'Trees',
    commonName: 'Indian Banyan',
    scientificName: 'Ficus benghalensis',
    family: 'Moraceae',
    localNames: ['Bargad (Hindi)', 'Marri (Telugu)', 'Aalamaram (Tamil)', 'Vata (Sanskrit)'],
    visualProfile: 'Massive evergreen canopy tree with glossy leathery oval leaves and signature aerial prop roots that descend from horizontal branches to form secondary trunks.',
    dominantColors: ['#1E4D2B', '#3E6B48', '#6B4F35'],
    colorFamily: 'green',
    shapeType: 'tree',
    keywords: ['banyan', 'ficus', 'sacred tree', 'aerial roots', 'shade tree', 'ficus benghalensis'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained loamy or sandy loam',
      water: 'Moderate; drought-tolerant once established',
      climate: 'Tropical & Subtropical (18°C–42°C)',
      traits: 'Evergreen broadleaf; produces small red figs (syconia) pollinated by fig wasps'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent',
      producingNations: ['India', 'Bangladesh', 'Sri Lanka', 'Pakistan', 'Nepal']
    },
    plantInfo: {
      growthHabit: 'Spreading strangler fig / canopy tree',
      matureHeight: '20–30 m (canopy spread up to 100+ m)',
      lifespan: '200–500+ years',
      uses: 'Shade forestry, Ayurvedic bark & latex remedies, cultural & sacred groves, urban oxygen sink'
    }
  },
  {
    id: 'pl-neem',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'trees',
    categoryName: 'Trees',
    commonName: 'Neem Tree',
    scientificName: 'Azadirachta indica',
    family: 'Meliaceae',
    localNames: ['Neem (Hindi)', 'Vepa (Telugu)', 'Vembu (Tamil)', 'Nimba (Sanskrit)'],
    visualProfile: 'Fast-growing evergreen tree with pinnate, serrated bright-green leaflets, fragrant white star-like panicles, and smooth olive-yellow oval drupes.',
    dominantColors: ['#2E6F40', '#588157', '#D9E5D6'],
    colorFamily: 'green',
    shapeType: 'tree',
    keywords: ['neem', 'azadirachta', 'medicinal tree', 'pinnate leaf', 'biopesticide'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Sandy, stony, or dry clay; tolerates poor alkaline soils',
      water: 'Low; highly drought-resistant',
      climate: 'Semi-arid & Tropical',
      traits: 'Deep taproot system; rich in azadirachtin terpenoids'
    },
    geography: {
      nativeOrigin: 'India & Myanmar',
      producingNations: ['India', 'Myanmar', 'Nigeria', 'Indonesia', 'Australia']
    },
    plantInfo: {
      growthHabit: 'Broad-crowned hardy evergreen tree',
      matureHeight: '15–20 m',
      lifespan: '150–200 years',
      uses: 'Organic biopesticide (neem oil), dental twigs, dermatological formulations, agroforestry'
    }
  },
  {
    id: 'pl-oak',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'trees',
    categoryName: 'Trees',
    commonName: 'English Oak',
    scientificName: 'Quercus robur',
    family: 'Fagaceae',
    localNames: ['Pedunculate Oak', 'Stieleiche (German)', 'Chêne pédonculé (French)'],
    visualProfile: 'Stately deciduous hardwood with deeply lobed dark green leaves, fissured grey-brown bark, and acorns borne on elongated stalks.',
    dominantColors: ['#2B4C2E', '#4F6D45', '#7A5C3E'],
    colorFamily: 'green',
    shapeType: 'tree',
    keywords: ['oak', 'quercus', 'acorn', 'hardwood', 'temperate tree'],
    cultivation: {
      sunlight: 'Full Sun to Partial Shade',
      soil: 'Deep, fertile, slightly acidic to neutral loam',
      water: 'Moderate; deep-rooted',
      climate: 'Temperate (Zones 4–8)',
      traits: 'Slow-growing mast producer supporting over 2,000 wildlife species'
    },
    geography: {
      nativeOrigin: 'Europe & Western Asia',
      producingNations: ['United Kingdom', 'France', 'Germany', 'Poland', 'United States']
    },
    plantInfo: {
      growthHabit: 'Broad-canopy deciduous hardwood',
      matureHeight: '20–40 m',
      lifespan: '300–1,000 years',
      uses: 'Barrel cooperage, fine furniture timber, ecological keystone habitat, tannin extraction'
    }
  },

  // 2. Shrubs
  {
    id: 'pl-tea',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'shrubs',
    categoryName: 'Shrubs',
    commonName: 'Tea Plant',
    scientificName: 'Camellia sinensis',
    family: 'Theaceae',
    localNames: ['Chai (Hindi)', 'Cha (Chinese)', 'Thee (Dutch)'],
    visualProfile: 'Dense evergreen shrub with glossy, finely serrated emerald leaves, silvery-white young buds, and small fragrant white blossoms with golden stamens.',
    dominantColors: ['#1F5E34', '#4A8B5C', '#F4F1EA'],
    colorFamily: 'green',
    shapeType: 'shrub',
    keywords: ['tea', 'camellia sinensis', 'shrub', 'tea leaves', 'darjeeling', 'assam'],
    cultivation: {
      sunlight: 'Full Sun to Dappled Morning Shade',
      soil: 'Deep, acidic (pH 4.5–5.5), well-drained volcanic or alluvial loam',
      water: 'High humidity and steady rainfall (1,500–2,500 mm/year)',
      climate: 'Subtropical & Highland Monsoon',
      traits: 'Pruned to 1–1.5 m plucking tables in cultivation; rich in polyphenols & L-theanine'
    },
    geography: {
      nativeOrigin: 'Southwest China, Northeast India & Myanmar',
      producingNations: ['China', 'India', 'Kenya', 'Sri Lanka', 'Japan', 'Vietnam']
    },
    plantInfo: {
      growthHabit: 'Branching woody evergreen shrub',
      matureHeight: '1–2 m (cultivated), up to 9 m wild',
      lifespan: '50–100+ years',
      uses: 'Green, black, oolong, and white tea beverage production; cosmetic antioxidant extracts'
    }
  },
  {
    id: 'pl-curry-leaf',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'shrubs',
    categoryName: 'Shrubs',
    commonName: 'Curry Leaf Shrub',
    scientificName: 'Murraya koenigii',
    family: 'Rutaceae',
    localNames: ['Kadi Patta (Hindi)', 'Karivepaku (Telugu)', 'Kariveppilai (Tamil)'],
    visualProfile: 'Aromatic small tree or multi-stemmed shrub with compound odd-pinnate glossy leaflets, small white corymb flowers, and shiny purplish-black berries.',
    dominantColors: ['#235C2F', '#4E8C4D', '#2D2235'],
    colorFamily: 'green',
    shapeType: 'shrub',
    keywords: ['curry leaf', 'kadi patta', 'murraya', 'aromatic shrub', 'indian herb'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile, well-drained loamy soil',
      water: 'Moderate; avoid waterlogging',
      climate: 'Tropical & Subtropical',
      traits: 'Aromatic essential oil glands in foliage; frost-sensitive'
    },
    geography: {
      nativeOrigin: 'India & Sri Lanka',
      producingNations: ['India', 'Sri Lanka', 'Malaysia', 'Thailand']
    },
    plantInfo: {
      growthHabit: 'Aromatic semi-deciduous shrub',
      matureHeight: '2–5 m',
      lifespan: '20–40 years',
      uses: 'Culinary tempering spice, digestive tonic, hair oil infusion, antioxidant phytonutrients'
    }
  },

  // 3. Climbers
  {
    id: 'pl-black-pepper',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'climbers',
    categoryName: 'Climbers',
    commonName: 'Black Pepper Vine',
    scientificName: 'Piper nigrum',
    family: 'Piperaceae',
    localNames: ['Kali Mirch (Hindi)', 'Miriyalu (Telugu)', 'Kurumulaku (Malayalam)'],
    visualProfile: 'Woody perennial climbing vine with heart-shaped dark green leathery leaves, clinging aerial nodes, and pendulous spikes of green-to-red peppercorns.',
    dominantColors: ['#1C4B27', '#3D7A47', '#B8332A'],
    colorFamily: 'green',
    shapeType: 'climber',
    keywords: ['black pepper', 'piper nigrum', 'climber', 'vine', 'spice vine'],
    cultivation: {
      sunlight: 'Filtered Shade (grown on living support trees)',
      soil: 'Humus-rich, well-drained red laterite soil',
      water: 'High tropical rainfall; moist root zone',
      climate: 'Humid Equatorial & Monsoon Tropics',
      traits: 'Produces piperine-rich drupes harvested green, black, or white'
    },
    geography: {
      nativeOrigin: 'Malabar Coast of Kerala, India',
      producingNations: ['Vietnam', 'India', 'Indonesia', 'Brazil', 'Sri Lanka']
    },
    plantInfo: {
      growthHabit: 'Woody climbing vine up to 4–10 m',
      matureHeight: '4–10 m on support standards',
      lifespan: '20–30 years',
      uses: 'Global culinary spice ("King of Spices"), piperine bioavailability enhancer, traditional medicine'
    }
  },
  {
    id: 'pl-monstera',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'climbers',
    categoryName: 'Climbers',
    commonName: 'Swiss Cheese Plant',
    scientificName: 'Monstera deliciosa',
    family: 'Araceae',
    localNames: ['Ceriman', 'Split-Leaf Philodendron', 'Costilla de Adán (Spanish)'],
    visualProfile: 'Hemiepiphytic tropical climber famed for enormous, glossy heart-shaped leaves pierced by natural fenestrations and deep lateral splits.',
    dominantColors: ['#1A4D2E', '#2D7246', '#729B79'],
    colorFamily: 'green',
    shapeType: 'climber',
    keywords: ['monstera', 'swiss cheese', 'fenestrated leaf', 'indoor climber', 'aroid'],
    cultivation: {
      sunlight: 'Bright Indirect Light',
      soil: 'Chunky, airy aroid mix (bark, perlite, coco coir)',
      water: 'Moderate; allow top 5 cm to dry between waterings',
      climate: 'Humid Tropical (18°C–30°C)',
      traits: 'Develops thick aerial roots to anchor onto forest canopy trunks'
    },
    geography: {
      nativeOrigin: 'Southern Mexico to Panama',
      producingNations: ['Mexico', 'Costa Rica', 'Netherlands (ornamental)', 'United States']
    },
    plantInfo: {
      growthHabit: 'Vigorous climbing aroid',
      matureHeight: '3–20 m outdoors; 2–3 m indoors',
      lifespan: '30–50+ years',
      uses: 'Architectural interior foliage plant; ripe spadix fruit is edible when scales fall away'
    }
  },

  // 4. Grasses
  {
    id: 'pl-lemongrass',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'grasses',
    categoryName: 'Grasses',
    commonName: 'West Indian Lemongrass',
    scientificName: 'Cymbopogon citratus',
    family: 'Poaceae',
    localNames: ['Gandhatrina (Sanskrit)', 'Nimmagaddi (Telugu)', 'Serai (Malay)'],
    visualProfile: 'Dense clumping perennial grass with arching, sharp-edged blue-green blades and bulbous, pale ivory-purple aromatic stalks.',
    dominantColors: ['#4F772D', '#90A955', '#E8E4C9'],
    colorFamily: 'green',
    shapeType: 'grass',
    keywords: ['lemongrass', 'cymbopogon', 'citronella', 'aromatic grass', 'herbal tea'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile, sandy-loam with good drainage',
      water: 'Moderate to regular watering',
      climate: 'Tropical & Warm Subtropical',
      traits: 'Citral-rich essential oil profile; rapid vegetative division'
    },
    geography: {
      nativeOrigin: 'Maritime Southeast Asia & India',
      producingNations: ['India', 'Thailand', 'Vietnam', 'Guatemala', 'Indonesia']
    },
    plantInfo: {
      growthHabit: 'Tufted rhizomatous perennial grass',
      matureHeight: '1–1.8 m',
      lifespan: 'Perennial (replanted every 4–5 years)',
      uses: 'Culinary curries & soups, herbal infusions, natural insect repellent, steam-distilled essential oil'
    }
  },
  {
    id: 'pl-bamboo',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'grasses',
    categoryName: 'Grasses',
    commonName: 'Giant Thorny Bamboo',
    scientificName: 'Bambusa bambos',
    family: 'Poaceae',
    localNames: ['Bans (Hindi)', 'Veduru (Telugu)', 'Moongil (Tamil)'],
    visualProfile: 'Towering arborescent grass with hollow jointed green culms, thorny nodal branches, and feathery lance-shaped foliage.',
    dominantColors: ['#31572C', '#6A994E', '#A7C957'],
    colorFamily: 'green',
    shapeType: 'grass',
    keywords: ['bamboo', 'bambusa', 'giant grass', 'culm', 'sustainable timber'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Alluvial riverine or deep loamy soil',
      water: 'Moderate to high during monsoon',
      climate: 'Tropical & Subtropical',
      traits: 'Fastest-growing terrestrial plant lineage; sequesters carbon rapidly'
    },
    geography: {
      nativeOrigin: 'Southern & Southeast Asia',
      producingNations: ['India', 'China', 'Vietnam', 'Thailand', 'Indonesia']
    },
    plantInfo: {
      growthHabit: 'Sympodial clumping giant grass',
      matureHeight: '15–30 m',
      lifespan: '40–60 years (monocarpic mass flowering cycle)',
      uses: 'Structural construction, paper pulp, edible young bamboo shoots, erosion control'
    }
  },

  // 5. Ferns
  {
    id: 'pl-boston-fern',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'ferns',
    categoryName: 'Ferns',
    commonName: 'Boston Sword Fern',
    scientificName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    localNames: ['Sword Fern', 'Wild Boston Fern'],
    visualProfile: 'Gracefully arching, feathery pinnate fronds in vibrant lime-to-emerald green arranged in lush fountain-like rosettes.',
    dominantColors: ['#2D6A4F', '#52B788', '#95D5B2'],
    colorFamily: 'green',
    shapeType: 'fern',
    keywords: ['fern', 'boston fern', 'nephrolepis', 'fronds', 'shade plant'],
    cultivation: {
      sunlight: 'Filtered Shade / Indirect Light',
      soil: 'Moist, humus-rich, slightly acidic potting mix',
      water: 'Consistently moist; thrives in 60%+ humidity',
      climate: 'Humid Tropical & Subtropical',
      traits: 'Spore-bearing non-flowering vascular plant; top NASA-listed air purifier'
    },
    geography: {
      nativeOrigin: 'Tropical Americas & West Indies',
      producingNations: ['United States', 'Brazil', 'Netherlands', 'India']
    },
    plantInfo: {
      growthHabit: 'Stoloniferous evergreen fern',
      matureHeight: '0.5–0.9 m',
      lifespan: 'Perennial',
      uses: 'Hanging basket ornamental, shaded woodland borders, indoor formaldehyde filtration'
    }
  },
  {
    id: 'pl-maidenhair',
    domain: 'plants',
    group: 'Structural Growth Forms',
    categoryId: 'ferns',
    categoryName: 'Ferns',
    commonName: 'Delta Maidenhair Fern',
    scientificName: 'Adiantum raddianum',
    family: 'Pteridaceae',
    localNames: ['Maidenhair Fern', 'Avenca (Portuguese)'],
    visualProfile: 'Delicate fan-shaped pale green pinnules quivering atop glossy, hair-thin jet-black rachis stems.',
    dominantColors: ['#3A7D44', '#74C69D', '#1F2421'],
    colorFamily: 'green',
    shapeType: 'fern',
    keywords: ['maidenhair fern', 'adiantum', 'delicate fern', 'terrarium plant'],
    cultivation: {
      sunlight: 'Shade to Dappled Indirect Light',
      soil: 'Peaty, calcareous, moisture-retentive loam',
      water: 'High moisture & misting; never allow rootball to desiccate',
      climate: 'Warm Humid Subtropical',
      traits: 'Water droplets bead cleanly off hydrophobic leaflet cuticles'
    },
    geography: {
      nativeOrigin: 'Tropical South America',
      producingNations: ['Brazil', 'Peru', 'Colombia', 'Global Greenhouse Trade']
    },
    plantInfo: {
      growthHabit: 'Fine-textured clumping fern',
      matureHeight: '0.3–0.5 m',
      lifespan: 'Perennial',
      uses: 'Glass terrariums, conservatory understories, classical botanical specimen'
    }
  },

  // 6. Forest
  {
    id: 'pl-teak',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'forest',
    categoryName: 'Forest',
    commonName: 'Burmese & Indian Teak',
    scientificName: 'Tectona grandis',
    family: 'Lamiaceae',
    localNames: ['Sagwan (Hindi)', 'Teku (Telugu)', 'Thekku (Tamil)'],
    visualProfile: 'Tall deciduous forest timber tree bearing broad, velvety sandpaper-textured opposite leaves and papery light-brown seed calyces.',
    dominantColors: ['#284B2A', '#567D46', '#9C7A4C'],
    colorFamily: 'green',
    shapeType: 'tree',
    keywords: ['teak', 'sagwan', 'tectona', 'forest tree', 'timber'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep, well-drained alluvial or basaltic forest loam',
      water: 'Seasonal monsoon rainfall (1,200–2,500 mm)',
      climate: 'Tropical Moist & Dry Deciduous Forests',
      traits: 'Natural silica & oleoresin in heartwood resists termites and rot'
    },
    geography: {
      nativeOrigin: 'India, Myanmar, Laos & Thailand',
      producingNations: ['India', 'Myanmar', 'Indonesia', 'Thailand', 'Costa Rica']
    },
    plantInfo: {
      growthHabit: 'Large straight-boled deciduous forest tree',
      matureHeight: '30–40 m',
      lifespan: '100–200+ years',
      uses: 'Marine decking, heirloom architectural carpentry, sustainable plantation forestry'
    }
  },
  {
    id: 'pl-redwood',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'forest',
    categoryName: 'Forest',
    commonName: 'Coast Redwood',
    scientificName: 'Sequoia sempervirens',
    family: 'Cupressaceae',
    localNames: ['California Redwood', 'Coastal Sequoia'],
    visualProfile: 'Colossal evergreen conifer with fibrous cinnamon-red furrowed bark and flat, needle-like dark green foliage sprays.',
    dominantColors: ['#1B4332', '#2D5A3F', '#7F3F28'],
    colorFamily: 'green',
    shapeType: 'tree',
    keywords: ['redwood', 'sequoia', 'conifer', 'tallest tree', 'forest'],
    cultivation: {
      sunlight: 'Full Sun to Coastal Fog',
      soil: 'Deep, moist, acidic alluvial forest soil',
      water: 'High winter rain + summer coastal fog drip',
      climate: 'Temperate Maritime Fog Belt',
      traits: 'World’s tallest living tree species (115+ m); fire-resistant thick bark'
    },
    geography: {
      nativeOrigin: 'Northern California & Southern Oregon Coast, USA',
      producingNations: ['United States', 'New Zealand', 'United Kingdom']
    },
    plantInfo: {
      growthHabit: 'Columnar giant evergreen conifer',
      matureHeight: '60–115 m',
      lifespan: '1,200–2,200+ years',
      uses: 'Old-growth carbon sequestration, rot-resistant timber, watershed preservation'
    }
  },

  // 7. Wild
  {
    id: 'pl-calotropis',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'wild-plants',
    categoryName: 'Wild',
    commonName: 'Crown Flower (Milkweed)',
    scientificName: 'Calotropis gigantea',
    family: 'Apocynaceae',
    localNames: ['Aak / Madar (Hindi)', 'Jilledu (Telugu)', 'Erukku (Tamil)'],
    visualProfile: 'Hardy wild wasteland shrub with waxy pale-green opposite leaves, milky white latex sap, and sculpted lavender-or-ivory crown-shaped blossoms.',
    dominantColors: ['#5E8C61', '#C8B8DB', '#E8EDE7'],
    colorFamily: 'green',
    shapeType: 'shrub',
    keywords: ['milkweed', 'calotropis', 'jilledu', 'wild plant', 'crown flower'],
    cultivation: {
      sunlight: 'Full Blazing Sun',
      soil: 'Dry sandy, rocky, or disturbed roadside soils',
      water: 'Very low; thrives in arid wastelands',
      climate: 'Tropical & Arid',
      traits: 'Host plant for Plain Tiger & Monarch butterflies; fibrous silky seed floss'
    },
    geography: {
      nativeOrigin: 'India, China, Malaysia & Indonesia',
      producingNations: ['India', 'Pakistan', 'Thailand', 'Sri Lanka']
    },
    plantInfo: {
      growthHabit: 'Soft-wooded wild perennial shrub',
      matureHeight: '2–4 m',
      lifespan: '10–20 years',
      uses: 'Traditional ceremonial garlands, pollinator ecology, natural bast fiber, ethnomedicine'
    }
  },
  {
    id: 'pl-dandelion',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'wild-plants',
    categoryName: 'Wild',
    commonName: 'Common Dandelion',
    scientificName: 'Taraxacum officinale',
    family: 'Asteraceae',
    localNames: ['Dudhal (Hindi)', 'Pissenlit (French)', 'Löwenzahn (German)'],
    visualProfile: 'Basal rosette of deeply toothed ("lion’s-tooth") green leaves surrounding bright golden composite flower heads that mature into spherical wind-blown pappus puffs.',
    dominantColors: ['#386641', '#F4C430', '#F8F9FA'],
    colorFamily: 'yellow',
    shapeType: 'herb',
    keywords: ['dandelion', 'taraxacum', 'wild plant', 'edible weed', 'puffball'],
    cultivation: {
      sunlight: 'Full Sun to Partial Shade',
      soil: 'Adaptable to almost any meadow or urban soil',
      water: 'Low to moderate',
      climate: 'Temperate Worldwide',
      traits: 'Deep nutrient-mining taproot; early-spring bee forage'
    },
    geography: {
      nativeOrigin: 'Eurasia',
      producingNations: ['Cosmopolitan across Europe, Asia, and North America']
    },
    plantInfo: {
      growthHabit: 'Taprooted herbaceous perennial',
      matureHeight: '0.1–0.4 m',
      lifespan: 'Perennial',
      uses: 'Roasted root coffee substitute, bitter salad greens, herbal diuretic, pollinator support'
    }
  },

  // 8. Cactus & Succulents
  {
    id: 'pl-aloe-vera',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'cactus-succulents',
    categoryName: 'Cactus & Succulents',
    commonName: 'Aloe Vera',
    scientificName: 'Aloe barbadensis miller',
    family: 'Asphodelaceae',
    localNames: ['Ghritkumari (Hindi)', 'Kalabanda (Telugu)', 'Kattrazhai (Tamil)'],
    visualProfile: 'Stemless rosette of thick, fleshy, lance-shaped pale-green leaves lined with soft marginal teeth and filled with soothing mucilaginous gel.',
    dominantColors: ['#4F7942', '#7BA05B', '#D8E2DC'],
    colorFamily: 'green',
    shapeType: 'succulent',
    keywords: ['aloe vera', 'succulent', 'kalabanda', 'medicinal gel', 'houseplant'],
    cultivation: {
      sunlight: 'Bright Direct to Indirect Sun',
      soil: 'Gritty, fast-draining cactus sand mix',
      water: 'Low; water deeply only when soil is completely dry',
      climate: 'Arid, Subtropical & Indoor Windowsills',
      traits: 'CAM photosynthesis conserves water; offsets (pups) form at base'
    },
    geography: {
      nativeOrigin: 'Arabian Peninsula',
      producingNations: ['India', 'Mexico', 'United States', 'China', 'South Africa']
    },
    plantInfo: {
      growthHabit: 'Clumping rosette succulent',
      matureHeight: '0.4–0.8 m',
      lifespan: '10–25 years',
      uses: 'Burn & skin soothing gel, cosmetic moisturizers, digestive juice, dry-climate landscaping'
    }
  },
  {
    id: 'pl-prickly-pear',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'cactus-succulents',
    categoryName: 'Cactus & Succulents',
    commonName: 'Indian Fig Prickly Pear',
    scientificName: 'Opuntia ficus-indica',
    family: 'Cactaceae',
    localNames: ['Nagphani (Hindi)', 'Nopal (Spanish)', 'Brahmajemudu (Telugu)'],
    visualProfile: 'Branching paddle-shaped green cladodes studded with glochids and spines, topped by vibrant yellow-orange blooms and crimson edible tuna fruits.',
    dominantColors: ['#3B6E38', '#E09F3E', '#9E2A2B'],
    colorFamily: 'green',
    shapeType: 'cactus',
    keywords: ['cactus', 'prickly pear', 'opuntia', 'nopal', 'desert cactus'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rocky, sandy, sharply drained soil',
      water: 'Minimal; extreme drought endurance',
      climate: 'Arid & Mediterranean',
      traits: 'Flattened photosynthetic stem pads store water reserves'
    },
    geography: {
      nativeOrigin: 'Mexico',
      producingNations: ['Mexico', 'Italy', 'Morocco', 'India', 'South Africa']
    },
    plantInfo: {
      growthHabit: 'Tree-like branching pad cactus',
      matureHeight: '2–5 m',
      lifespan: '30–50 years',
      uses: 'Edible nopales pads & prickly pear fruit, living livestock fencing, drought fodder'
    }
  },

  // 9. Desert
  {
    id: 'pl-date-palm',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'desert-plants',
    categoryName: 'Desert',
    commonName: 'Desert Date Palm',
    scientificName: 'Phoenix dactylifera',
    family: 'Arecaceae',
    localNames: ['Khajoor (Hindi)', 'Kharjura (Sanskrit)', 'Nakhl (Arabic)'],
    visualProfile: 'Slender textured-trunk oasis palm crowned by arching silvery-blue-green pinnate fronds and golden-amber clusters of sweet dates.',
    dominantColors: ['#3D5A3C', '#7C9070', '#C68B3C'],
    colorFamily: 'green',
    shapeType: 'palm',
    keywords: ['date palm', 'desert plant', 'oasis', 'phoenix dactylifera', 'khajoor'],
    cultivation: {
      sunlight: 'Intense Full Desert Sun',
      soil: 'Deep sandy oasis loam; tolerates moderate salinity',
      water: 'Deep groundwater or oasis irrigation ("feet in water, head in fire")',
      climate: 'Hyper-arid Hot Deserts',
      traits: 'Dioecious (separate male and female palms); wind & hand pollinated'
    },
    geography: {
      nativeOrigin: 'Fertile Crescent & Persian Gulf',
      producingNations: ['Egypt', 'Saudi Arabia', 'Iran', 'Algeria', 'Iraq', 'India']
    },
    plantInfo: {
      growthHabit: 'Solitary or clustering desert palm',
      matureHeight: '15–25 m',
      lifespan: '80–120 years',
      uses: 'Staple desert fruit crop, woven frond baskets, oasis microclimate shading'
    }
  },
  {
    id: 'pl-agave',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'desert-plants',
    categoryName: 'Desert',
    commonName: 'Blue Century Agave',
    scientificName: 'Agave americana',
    family: 'Asparagaceae',
    localNames: ['Century Plant', 'Rambans (Hindi)', 'Kalabanda Pedda (Telugu)'],
    visualProfile: 'Sculptural architectural rosette of massive powdery steel-blue leaves tipped with dark terminal spines, sending up a towering 8 m flower mast once in life.',
    dominantColors: ['#4A6B7C', '#7A99A8', '#D9C5A0'],
    colorFamily: 'green',
    shapeType: 'succulent',
    keywords: ['agave', 'century plant', 'desert plant', 'xeriscape', 'blue agave'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Coarse volcanic gravel or sandy desert soil',
      water: 'Very low; drought hardy',
      climate: 'Arid & Semi-Arid',
      traits: 'Monocarpic rosette blooms after 10–25 years then produces basal pups'
    },
    geography: {
      nativeOrigin: 'Mexico & Southwestern United States',
      producingNations: ['Mexico', 'Spain', 'India', 'South Africa']
    },
    plantInfo: {
      growthHabit: 'Large xerophytic rosette',
      matureHeight: '1.5–2 m rosette (8 m flower stalk)',
      lifespan: '10–30 years',
      uses: 'Xeriscape architecture, sisal-like pita fiber, agave nectar syrup'
    }
  },

  // 10. Aquatic
  {
    id: 'pl-water-hyacinth',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'aquatic-plants',
    categoryName: 'Aquatic',
    commonName: 'Floating Water Hyacinth',
    scientificName: 'Pontederia crassipes',
    family: 'Pontederiaceae',
    localNames: ['Jalkumbhi (Hindi)', 'Gurrapu Dekka (Telugu)'],
    visualProfile: 'Free-floating aquatic plant with buoyant spongy bulbous petioles, glossy rounded leaves, feathery dark roots, and lavender-violet spikes.',
    dominantColors: ['#2E7D32', '#9575CD', '#5E35B1'],
    colorFamily: 'purple',
    shapeType: 'aquatic',
    keywords: ['water hyacinth', 'aquatic plant', 'floating plant', 'jalkumbhi'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'None (free-floating in freshwater ponds/lakes)',
      water: 'Fully Aquatic',
      climate: 'Tropical & Warm Temperate',
      traits: 'Rapid vegetative stolon reproduction; absorbs heavy metals & excess nitrates'
    },
    geography: {
      nativeOrigin: 'Amazon Basin, South America',
      producingNations: ['Pantropical freshwater ecosystems worldwide']
    },
    plantInfo: {
      growthHabit: 'Free-floating hydrophyte',
      matureHeight: '0.3–0.6 m above waterline',
      lifespan: 'Perennial',
      uses: 'Wastewater phytoremediation, woven craft baskets, biogas & organic mulch'
    }
  },
  {
    id: 'pl-duckweed',
    domain: 'plants',
    group: 'Natural Biomes',
    categoryId: 'aquatic-plants',
    categoryName: 'Aquatic',
    commonName: 'Common Duckweed',
    scientificName: 'Lemna minor',
    family: 'Araceae',
    localNames: ['Water Lentil', 'Azolla-companion'],
    visualProfile: 'Miniature bright-lime oval fronds (2–5 mm) forming calm emerald carpets over still freshwater surfaces with single hair-like rootlets below.',
    dominantColors: ['#55A630', '#80B918', '#AACC00'],
    colorFamily: 'green',
    shapeType: 'aquatic',
    keywords: ['duckweed', 'lemna', 'aquatic', 'pond plant', 'protein'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'None (surface freshwater)',
      water: 'Still or slow-moving ponds',
      climate: 'Temperate to Tropical',
      traits: 'World’s smallest flowering plant; doubles biomass every 24–48 hours'
    },
    geography: {
      nativeOrigin: 'Cosmopolitan (North America, Europe, Asia, Africa)',
      producingNations: ['Global aquaculture & wetland regions']
    },
    plantInfo: {
      growthHabit: 'Microscopic floating thallus',
      matureHeight: '2–5 mm fronds',
      lifespan: 'Continuous clonal growth',
      uses: 'High-protein aquaculture feed, pond shading against algae, biofuel research'
    }
  },

  // 11. Flowering (Plants)
  {
    id: 'pl-bougainvillea',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'flowering-plants',
    categoryName: 'Flowering',
    commonName: 'Paperflower Bougainvillea',
    scientificName: 'Bougainvillea glabra',
    family: 'Nyctaginaceae',
    localNames: ['Kagaz Phool (Hindi)', 'Kagitam Puvvu (Telugu)'],
    visualProfile: 'Thorny scrambling shrub exploding into cascading waves of papery magenta, crimson, or tangerine bracts surrounding tiny white tubular true flowers.',
    dominantColors: ['#C9184A', '#FF4D6D', '#2D6A4F'],
    colorFamily: 'pink',
    shapeType: 'climber',
    keywords: ['bougainvillea', 'paperflower', 'flowering plant', 'magenta bracts'],
    cultivation: {
      sunlight: 'Full Sun (6+ hours daily for profuse bloom)',
      soil: 'Well-drained slightly acidic loam',
      water: 'Moderate; slight dry stress triggers heavier blooming',
      climate: 'Tropical, Subtropical & Mediterranean',
      traits: 'Vibrant petal-like bracts attract hummingbirds and sunbirds'
    },
    geography: {
      nativeOrigin: 'Brazil',
      producingNations: ['India', 'Brazil', 'Spain', 'Thailand', 'United States']
    },
    plantInfo: {
      growthHabit: 'Climbing thorny flowering shrub',
      matureHeight: '3–10 m (can be pruned as bonsai or hedge)',
      lifespan: '25–50 years',
      uses: 'Living boundary arches, highway median beautification, urban heat resilience'
    }
  },
  {
    id: 'pl-plumeria',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'flowering-plants',
    categoryName: 'Flowering',
    commonName: 'Temple Frangipani',
    scientificName: 'Plumeria rubra',
    family: 'Apocynaceae',
    localNames: ['Champa (Hindi)', 'Devaganneru (Telugu)', 'Frangipani'],
    visualProfile: 'Sculptural deciduous small tree with thick succulent-like branches, clustered spiral dark-green leaves, and waxy pinwheel flowers in cream, gold, and rose.',
    dominantColors: ['#FFF8E7', '#F4A261', '#2D6A4F'],
    colorFamily: 'white',
    shapeType: 'tree',
    keywords: ['plumeria', 'frangipani', 'champa', 'flowering tree', 'lei flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Sandy, fast-draining soil',
      water: 'Moderate in summer; minimal in winter dormancy',
      climate: 'Tropical & Frost-Free Coastal',
      traits: 'Milky sap; propagates effortlessly from calloused woody cuttings'
    },
    geography: {
      nativeOrigin: 'Mexico, Central America & Venezuela',
      producingNations: ['India', 'Hawaii (USA)', 'Thailand', 'Indonesia', 'Sri Lanka']
    },
    plantInfo: {
      growthHabit: 'Sculptural branching flowering tree',
      matureHeight: '4–8 m',
      lifespan: '40–80 years',
      uses: 'Temple & lei garlands, perfumery absolutes, coastal courtyard specimen'
    }
  },

  // 12. Medicinal (Plants)
  {
    id: 'pl-tulsi',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'medicinal-plants',
    categoryName: 'Medicinal',
    commonName: 'Holy Basil (Tulsi)',
    scientificName: 'Ocimum tenuiflorum',
    family: 'Lamiaceae',
    localNames: ['Tulsi (Hindi)', 'Tulasi (Telugu/Sanskrit)', 'Thulasi (Tamil)'],
    visualProfile: 'Aromatic branching subshrub with soft pubescent green or purplish-bronze ovate leaves and slender terminal spikes of tiny violet-pink whorls.',
    dominantColors: ['#2F5233', '#5E4B56', '#76946B'],
    colorFamily: 'green',
    shapeType: 'herb',
    keywords: ['tulsi', 'holy basil', 'ocimum', 'medicinal', 'ayurveda', 'adaptogen'],
    cultivation: {
      sunlight: 'Full Sun to Morning Sun',
      soil: 'Fertile, loamy, well-drained garden soil',
      water: 'Regular moderate watering',
      climate: 'Tropical & Warm Subtropical',
      traits: 'Rich in eugenol, ursolic acid, and rosmarinic acid adaptogens'
    },
    geography: {
      nativeOrigin: 'Indian Subcontinent',
      producingNations: ['India', 'Nepal', 'Thailand', 'Sri Lanka']
    },
    plantInfo: {
      growthHabit: 'Aromatic perennial subshrub',
      matureHeight: '0.4–0.9 m',
      lifespan: '2–5 years',
      uses: 'Ayurvedic respiratory & immunity infusions, sacred courtyard plant, essential oil'
    }
  },
  {
    id: 'pl-ashwagandha',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'medicinal-plants',
    categoryName: 'Medicinal',
    commonName: 'Ashwagandha (Winter Cherry)',
    scientificName: 'Withania somnifera',
    family: 'Solanaceae',
    localNames: ['Ashwagandha (Hindi/Sanskrit)', 'Pannerugadda (Telugu)', 'Amukkara (Tamil)'],
    visualProfile: 'Dwarf woody shrub covered in fine silver-grey hairs, dull green elliptical leaves, tiny greenish-yellow bell blooms, and orange-red berries inside papery lanterns.',
    dominantColors: ['#5C7A52', '#D95D39', '#C4B79C'],
    colorFamily: 'green',
    shapeType: 'herb',
    keywords: ['ashwagandha', 'withania', 'medicinal plant', 'adaptogen', 'winter cherry'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Dry sandy loam or light red soil (pH 7.5–8.0)',
      water: 'Low; thrives as a late-monsoon dryland crop',
      climate: 'Semi-arid Subtropical',
      traits: 'Roots rich in withanolides; starchy aromatic tuberous root system'
    },
    geography: {
      nativeOrigin: 'India, Middle East & North Africa',
      producingNations: ['India (Madhya Pradesh, Rajasthan)', 'Morocco', 'Nepal']
    },
    plantInfo: {
      growthHabit: 'Tomentose medicinal subshrub',
      matureHeight: '0.5–1.2 m',
      lifespan: 'Perennial (harvested at 150–180 days)',
      uses: 'Premier Rasayana adaptogen for stress resilience, vitality, and sleep formulations'
    }
  },

  // 13. Indoor
  {
    id: 'pl-snake-plant',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'indoor',
    categoryName: 'Indoor',
    commonName: 'Snake Plant (Mother-in-Law’s Tongue)',
    scientificName: 'Dracaena trifasciata',
    family: 'Asparagaceae',
    localNames: ['Sansevieria', 'Viper’s Bowstring Hemp'],
    visualProfile: 'Upright architectural rosette of stiff, sword-like evergreen leaves patterned in horizontal silvery-green bands with golden-yellow margins.',
    dominantColors: ['#24523A', '#6A994E', '#E9C46A'],
    colorFamily: 'green',
    shapeType: 'succulent',
    keywords: ['snake plant', 'sansevieria', 'indoor plant', 'air purifying', 'low light'],
    cultivation: {
      sunlight: 'Low to Bright Indirect Light',
      soil: 'Well-drained succulent potting blend',
      water: 'Very low; every 2–3 weeks indoors',
      climate: 'Indoor Ambient (15°C–30°C)',
      traits: 'Releases oxygen at night via CAM photosynthesis; nearly indestructible'
    },
    geography: {
      nativeOrigin: 'Tropical West Africa',
      producingNations: ['Nigeria', 'Congo', 'Global Indoor Horticulture']
    },
    plantInfo: {
      growthHabit: 'Rhizomatous upright rosette',
      matureHeight: '0.4–1.1 m',
      lifespan: '15–30+ years',
      uses: 'Bedroom oxygen-releasing houseplant, modern interior design, bowstring fiber historically'
    }
  },
  {
    id: 'pl-pothos',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'indoor',
    categoryName: 'Indoor',
    commonName: 'Golden Pothos (Money Plant)',
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    localNames: ['Money Plant (India)', 'Devil’s Ivy'],
    visualProfile: 'Cascading indoor vine with waxy heart-shaped emerald leaves marbled in creamy golden-yellow variegation.',
    dominantColors: ['#2D6A4F', '#74C69D', '#E9D8A6'],
    colorFamily: 'green',
    shapeType: 'climber',
    keywords: ['pothos', 'money plant', 'indoor vine', 'epipremnum', 'houseplant'],
    cultivation: {
      sunlight: 'Low to Bright Indirect Light',
      soil: 'Standard airy potting mix or hydroponic water jar',
      water: 'Moderate; when top inch feels dry',
      climate: 'Indoor Warm Temperate / Tropical',
      traits: 'Roots rapidly from stem nodes in water or soil'
    },
    geography: {
      nativeOrigin: 'Mo’orea, French Polynesia',
      producingNations: ['Cultivated globally indoors & outdoors in tropics']
    },
    plantInfo: {
      growthHabit: 'Trailing or climbing evergreen vine',
      matureHeight: '2–5 m indoors',
      lifespan: '20+ years',
      uses: 'Hanging shelf greenery, tabletop water-vase culture, indoor VOC reduction'
    }
  },

  // 14. Outdoor
  {
    id: 'pl-lavender',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'outdoor',
    categoryName: 'Outdoor',
    commonName: 'English Lavender',
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    localNames: ['True Lavender', 'Lavande (French)'],
    visualProfile: 'Compact mounding Mediterranean subshrub with silvery-grey linear foliage and fragrant upright spikes of deep violet-blue florets.',
    dominantColors: ['#6A4C93', '#9D81B3', '#849B87'],
    colorFamily: 'purple',
    shapeType: 'shrub',
    keywords: ['lavender', 'lavandula', 'outdoor plant', 'aromatic', 'purple spikes'],
    cultivation: {
      sunlight: 'Full Sun (6–8+ hours)',
      soil: 'Chalky, gravelly, alkaline well-drained soil',
      water: 'Low once established',
      climate: 'Mediterranean & Temperate',
      traits: 'Essential oil glands deter deer while magnetizing honeybees'
    },
    geography: {
      nativeOrigin: 'Western Mediterranean (France, Spain, Italy)',
      producingNations: ['France', 'Bulgaria', 'United Kingdom', 'United States', 'India (Kashmir)']
    },
    plantInfo: {
      growthHabit: 'Aromatic woody subshrub',
      matureHeight: '0.5–0.9 m',
      lifespan: '10–15 years',
      uses: 'Border hedges, aromatherapy essential oil, culinary Herbes de Provence, pollinator gardens'
    }
  },
  {
    id: 'pl-boxwood',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'outdoor',
    categoryName: 'Outdoor',
    commonName: 'Common Boxwood',
    scientificName: 'Buxus sempervirens',
    family: 'Buxaceae',
    localNames: ['European Box', 'Buis (French)'],
    visualProfile: 'Dense slow-growing evergreen shrub with tightly packed small glossy oval leaves ideally suited for crisp topiary and parterre edging.',
    dominantColors: ['#1B4332', '#2D6A4F', '#52B788'],
    colorFamily: 'green',
    shapeType: 'shrub',
    keywords: ['boxwood', 'buxus', 'hedge', 'topiary', 'outdoor shrub'],
    cultivation: {
      sunlight: 'Full Sun to Partial Shade',
      soil: 'Well-drained neutral to slightly alkaline loam',
      water: 'Moderate; steady root moisture',
      climate: 'Temperate (Zones 5–8)',
      traits: 'Tolerates frequent shearing into geometric forms'
    },
    geography: {
      nativeOrigin: 'Western & Southern Europe, Northwest Africa',
      producingNations: ['France', 'United Kingdom', 'Netherlands', 'United States']
    },
    plantInfo: {
      growthHabit: 'Dense broadleaf evergreen shrub',
      matureHeight: '1–5 m (maintained at 0.3–1.5 m)',
      lifespan: '100+ years',
      uses: 'Formal garden parterres, architectural topiary, fine woodwind carving timber'
    }
  },

  // 15. Ornamental
  {
    id: 'pl-croton',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'ornamental',
    categoryName: 'Ornamental',
    commonName: 'Garden Croton',
    scientificName: 'Codiaeum variegatum',
    family: 'Euphorbiaceae',
    localNames: ['Croton', 'Puring (Indonesian)'],
    visualProfile: 'Spectacular ornamental foliage shrub boasting leathery leaves variegated in fiery blends of crimson, amber, gold, and deep forest green.',
    dominantColors: ['#B5172E', '#F4A261', '#2D6A4F'],
    colorFamily: 'orange',
    shapeType: 'shrub',
    keywords: ['croton', 'ornamental foliage', 'variegated leaves', 'colorful shrub'],
    cultivation: {
      sunlight: 'Bright Sun to Light Shade (sunlight intensifies leaf colours)',
      soil: 'Moist, humus-rich well-drained soil',
      water: 'Regular moderate watering',
      climate: 'Tropical & Warm Frost-Free',
      traits: 'Leaf pigment shifts dynamically with UV exposure'
    },
    geography: {
      nativeOrigin: 'Indonesia, Malaysia, Australia & Western Pacific',
      producingNations: ['India', 'Thailand', 'United States (Florida)', 'Indonesia']
    },
    plantInfo: {
      growthHabit: 'Branched tropical foliage shrub',
      matureHeight: '1–3 m',
      lifespan: '15–25 years',
      uses: 'Year-round colour accents in landscapes, courtyard planters, tropical borders'
    }
  },
  {
    id: 'pl-japanese-maple',
    domain: 'plants',
    group: 'Cultivation & Utility',
    categoryId: 'ornamental',
    categoryName: 'Ornamental',
    commonName: 'Japanese Maple',
    scientificName: 'Acer palmatum',
    family: 'Sapindaceae',
    localNames: ['Iroha-momiji (Japanese)', 'Palmate Maple'],
    visualProfile: 'Graceful ornamental specimen tree with deeply lobed palmate leaves turning glowing ruby-scarlet and bronze in autumn.',
    dominantColors: ['#9B2226', '#CA6702', '#386641'],
    colorFamily: 'red',
    shapeType: 'tree',
    keywords: ['japanese maple', 'acer palmatum', 'ornamental tree', 'bonsai', 'red leaves'],
    cultivation: {
      sunlight: 'Morning Sun / Afternoon Dappled Shade',
      soil: 'Rich, slightly acidic, evenly moist well-drained loam',
      water: 'Regular during dry summer periods',
      climate: 'Temperate (Zones 5–8)',
      traits: 'Prized branching architecture; winged samara seeds ("helicopters")'
    },
    geography: {
      nativeOrigin: 'Japan, Korea & China',
      producingNations: ['Japan', 'United States', 'United Kingdom', 'Netherlands']
    },
    plantInfo: {
      growthHabit: 'Tiered weeping or upright small ornamental tree',
      matureHeight: '2–8 m',
      lifespan: '60–100+ years',
      uses: 'Zen courtyard focal specimen, classical bonsai art, autumn foliage display'
    }
  },

  // ======================== DOMAIN 02: FLOWERS (12 CATEGORIES) ========================
  // 1. Wild (Flowers)
  {
    id: 'fl-poppy',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'wild-flowers',
    categoryName: 'Wild',
    commonName: 'Common Corn Poppy',
    scientificName: 'Papaver rhoeas',
    family: 'Papaveraceae',
    localNames: ['Lal Posta (Hindi)', 'Coquelicot (French)', 'Flanders Poppy'],
    visualProfile: 'Papery, tissue-delicate cup-shaped scarlet petals centered around a dark charcoal-violet stamen ring atop slender bristly stems.',
    dominantColors: ['#D90429', '#EF233C', '#1D1E2C'],
    colorFamily: 'red',
    shapeType: 'flower-cup',
    keywords: ['poppy', 'wildflower', 'papaver', 'red flower', 'corn poppy'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Light, dry, sandy or chalky disturbed soil',
      water: 'Low; self-seeds freely',
      climate: 'Temperate Meadows & Arable Margins',
      traits: 'Annual wildflower with capsule seed-shaker pods'
    },
    geography: {
      nativeOrigin: 'Europe, North Africa & Temperate Asia',
      producingNations: ['France', 'United Kingdom', 'Poland', 'India']
    },
    floriculture: {
      colours: 'Scarlet-crimson, vermilion, rare blush pink & white',
      floweringSeason: 'Late Spring to Mid-Summer (May–August)',
      fragrance: 'Faint green herbal',
      fragranceIntensity: 'Subtle',
      uses: 'Wildflower meadow restoration, ecological pollinator strips, cultural remembrance emblem'
    }
  },
  {
    id: 'fl-butterfly-pea',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'wild-flowers',
    categoryName: 'Wild',
    commonName: 'Butterfly Pea',
    scientificName: 'Clitoria ternatea',
    family: 'Fabaceae',
    localNames: ['Aparajita (Hindi/Sanskrit)', 'Shankupushpam (Telugu/Tamil)'],
    visualProfile: 'Twining wild climber producing striking cobalt-blue conch-shaped blossoms with creamy pale-yellow throats rich in pH-sensitive anthocyanins.',
    dominantColors: ['#1D4ED8', '#3B82F6', '#FEF08A'],
    colorFamily: 'blue',
    shapeType: 'flower-star',
    keywords: ['butterfly pea', 'aparajita', 'shankupushpam', 'blue flower', 'blue tea'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Adaptable well-drained loam; nitrogen-fixing legume',
      water: 'Moderate',
      climate: 'Tropical & Subtropical',
      traits: 'Blue anthocyanin extract shifts to vibrant violet-magenta when lemon juice is added'
    },
    geography: {
      nativeOrigin: 'Tropical Equatorial Asia',
      producingNations: ['India', 'Thailand', 'Malaysia', 'Vietnam', 'Sri Lanka']
    },
    floriculture: {
      colours: 'Deep cobalt blue, royal indigo, pure white cultivars',
      floweringSeason: 'Monsoon through Winter (Year-round in warm tropics)',
      fragrance: 'Mild earthy-green',
      fragranceIntensity: 'Subtle',
      uses: 'Natural food & beverage colourant ("Blue Tea"), Ayurvedic nootropic tonic, temple offerings'
    }
  },

  // 2. Garden
  {
    id: 'fl-marigold',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'garden',
    categoryName: 'Garden',
    commonName: 'African & French Marigold',
    scientificName: 'Tagetes erecta',
    family: 'Asteraceae',
    localNames: ['Genda Phool (Hindi)', 'Banthi Puvvu (Telugu)', 'Chendumalli (Tamil)'],
    visualProfile: 'Dense, ruffled pom-pom spheres of glowing saffron-orange and butter-gold ray florets held over deeply divided aromatic fern-like foliage.',
    dominantColors: ['#F97316', '#FACC15', '#3F6212'],
    colorFamily: 'orange',
    shapeType: 'flower-pom',
    keywords: ['marigold', 'genda', 'banthi', 'tagetes', 'orange flower', 'garden flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Moderately fertile well-drained soil',
      water: 'Moderate; deadhead for continuous bloom',
      climate: 'Warm Temperate & Tropical',
      traits: 'Roots secrete alpha-terthienyl which suppresses soil nematodes in companion planting'
    },
    geography: {
      nativeOrigin: 'Mexico & Central America',
      producingNations: ['India', 'Mexico', 'China', 'Thailand', 'United States']
    },
    floriculture: {
      colours: 'Tangerine orange, marigold gold, sulfur yellow, mahogany-gold',
      floweringSeason: 'Autumn through Spring (Peak Oct–Mar in India; Summer in temperate zones)',
      fragrance: 'Pungent, warm spicy-herbal',
      fragranceIntensity: 'Strong',
      uses: 'Festive garlands & Rangoli decor, companion pest-repellent crop, natural lutein dye'
    }
  },
  {
    id: 'fl-dahlia',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'garden',
    categoryName: 'Garden',
    commonName: 'Dinnerplate Dahlia',
    scientificName: 'Dahlia pinnata',
    family: 'Asteraceae',
    localNames: ['Dahlia', 'Daliya (Hindi)'],
    visualProfile: 'Architectural geometrically spiraled composite blooms up to 25 cm wide featuring velvety quilled or decorative petals in jewel tones.',
    dominantColors: ['#9D174D', '#EC4899', '#FDE047'],
    colorFamily: 'pink',
    shapeType: 'flower-pom',
    keywords: ['dahlia', 'garden flower', 'tuber flower', 'pink flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rich, deep, well-drained loamy soil',
      water: 'Regular consistent moisture during blooming',
      climate: 'Temperate & Highland Subtropical',
      traits: 'Grows from clustered underground tuberous roots'
    },
    geography: {
      nativeOrigin: 'Highlands of Mexico & Guatemala',
      producingNations: ['Netherlands', 'Mexico', 'United States', 'India', 'Japan']
    },
    floriculture: {
      colours: 'Magenta, coral, burgundy, apricot, ivory, and bicolour gradients',
      floweringSeason: 'Mid-Summer to Late Autumn (Winter in plains of India)',
      fragrance: 'Clean fresh-cut foliage note',
      fragranceIntensity: 'Subtle',
      uses: 'Exhibition floristry, cut-flower bouquets, botanical garden borders'
    }
  },

  // 3. Seasonal
  {
    id: 'fl-tulip',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'seasonal',
    categoryName: 'Seasonal',
    commonName: 'Garden Tulip',
    scientificName: 'Tulipa gesneriana',
    family: 'Liliaceae',
    localNames: ['Tulip', 'Lale (Turkish)', 'Nalanda Pushp'],
    visualProfile: 'Smooth, satin-textured goblet blooms balanced atop upright glaucous stems flanked by broad strap-like blue-green leaves.',
    dominantColors: ['#DC2626', '#F59E0B', '#7C3AED'],
    colorFamily: 'red',
    shapeType: 'flower-cup',
    keywords: ['tulip', 'spring flower', 'seasonal', 'bulb', 'kashmir tulip'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Sandy, well-drained neutral soil',
      water: 'Moderate in spring growth; dry during summer bulb dormancy',
      climate: 'Temperate (requires winter chilling vernalization)',
      traits: 'True bulbous geophyte exhibiting heliotropism toward warmth'
    },
    geography: {
      nativeOrigin: 'Central Asia & Anatolia (Turkey)',
      producingNations: ['Netherlands', 'Turkey', 'India (Kashmir)', 'United States', 'Japan']
    },
    floriculture: {
      colours: 'Crimson, saffron yellow, deep plum-purple, coral, snow white',
      floweringSeason: 'Early to Late Spring (March–May)',
      fragrance: 'Light sweet honeyed (varies by cultivar)',
      fragranceIntensity: 'Light to Moderate',
      uses: 'Spring festival tourism, luxury cut-flower bouquets, landscape mass-planting'
    }
  },
  {
    id: 'fl-sunflower',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'seasonal',
    categoryName: 'Seasonal',
    commonName: 'Common Sunflower',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    localNames: ['Surajmukhi (Hindi)', 'Suryakanthi (Telugu/Tamil)'],
    visualProfile: 'Towering annual stalk crowned by a radiant golden ring of ray petals framing a Fibonacci-spiraled chocolate-brown seed disk.',
    dominantColors: ['#FACC15', '#EAB308', '#5C3A21'],
    colorFamily: 'yellow',
    shapeType: 'flower-sun',
    keywords: ['sunflower', 'surajmukhi', 'yellow flower', 'helianthus', 'seasonal'],
    cultivation: {
      sunlight: 'Full Direct Sun',
      soil: 'Deep, fertile, well-drained loam',
      water: 'Moderate; deep roots tolerate dry spells',
      climate: 'Temperate to Subtropical Summer',
      traits: 'Young buds exhibit solar tracking (heliotropism) before anthesis'
    },
    geography: {
      nativeOrigin: 'North America',
      producingNations: ['Ukraine', 'Russia', 'Argentina', 'India', 'United States']
    },
    floriculture: {
      colours: 'Canary yellow, amber gold, russet mahogany, lemon cream',
      floweringSeason: 'Summer through Early Autumn (June–September)',
      fragrance: 'Warm nutty-herbaceous',
      fragranceIntensity: 'Subtle',
      uses: 'Edible cooking oil & seed crop, floral bouquets, phytoremediation, bee pasture'
    }
  },

  // 4. Rose Flowers
  {
    id: 'fl-damask-rose',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'rose-flowers',
    categoryName: 'Rose Flowers',
    commonName: 'Damask Heritage Rose',
    scientificName: 'Rosa × damascena',
    family: 'Rosaceae',
    localNames: ['Gulab (Hindi)', 'Desi Gulabi (Telugu)', 'Panneer Roja (Tamil)'],
    visualProfile: 'Lush multi-petalled cupped rosettes of translucent blush-pink petals with velvety texture, golden central stamens, and thorny arching canes.',
    dominantColors: ['#F472B6', '#BE185D', '#3F6212'],
    colorFamily: 'pink',
    shapeType: 'flower-rose',
    keywords: ['rose', 'gulab', 'damask rose', 'rosewater', 'pink rose', 'fragrant rose'],
    cultivation: {
      sunlight: 'Full Sun (6+ hours)',
      soil: 'Rich clay-loam enriched with organic compost',
      water: 'Regular deep watering at root zone',
      climate: 'Temperate & Cool Subtropical',
      traits: 'Prized for high concentrations of citronellol and geraniol essential oils'
    },
    geography: {
      nativeOrigin: 'Middle East & Persia',
      producingNations: ['Bulgaria (Rose Valley)', 'Turkey', 'India (Kannauj/Pushkar)', 'Iran', 'Morocco']
    },
    floriculture: {
      colours: 'Soft rose-pink, deep magenta-blush, ivory pink',
      floweringSeason: 'Spring & Cool Winter Flushes',
      fragrance: 'Intoxicating classic velvety-sweet rose otto',
      fragranceIntensity: 'Very Strong',
      uses: 'Steam-distilled rosewater & attar perfumery, Gulkand preserve, culinary sweets, skincare'
    }
  },
  {
    id: 'fl-crimson-rose',
    domain: 'flowers',
    group: 'Core & Cultivated',
    categoryId: 'rose-flowers',
    categoryName: 'Rose Flowers',
    commonName: 'Crimson Hybrid Tea Rose',
    scientificName: 'Rosa hybrida',
    family: 'Rosaceae',
    localNames: ['Red Rose', 'Lal Gulab (Hindi)'],
    visualProfile: 'Classic high-centered exhibition spiral bloom of deep velvety ruby-crimson petals perched atop long sturdy stems with glossy dark-green serrated leaflets.',
    dominantColors: ['#9F1239', '#E11D48', '#1E4D2B'],
    colorFamily: 'red',
    shapeType: 'flower-rose',
    keywords: ['red rose', 'rose', 'hybrid tea', 'crimson rose', 'bouquet flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile well-drained slightly acidic loam (pH 6.0–6.5)',
      water: 'Consistent moisture without wetting foliage',
      climate: 'Temperate & Polyhouse Floriculture',
      traits: 'Recurrent-blooming grafted cultivar with extended vase life (10–14 days)'
    },
    geography: {
      nativeOrigin: 'Horticultural Hybrid (European & Chinese Rose lineages)',
      producingNations: ['Ecuador', 'Colombia', 'Kenya', 'Netherlands', 'India (Bengaluru/Pune)']
    },
    floriculture: {
      colours: 'Deep velvet crimson, ruby scarlet',
      floweringSeason: 'Spring to Autumn (Year-round under greenhouse)',
      fragrance: 'Sweet damask & light spicy tea note',
      fragranceIntensity: 'Moderate',
      uses: 'Global cut-flower trade, ornamental rose gardens, symbolic gifting'
    }
  },

  // 5. Tropical (Flowers)
  {
    id: 'fl-hibiscus',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'tropical-flowers',
    categoryName: 'Tropical',
    commonName: 'Tropical Chinese Hibiscus',
    scientificName: 'Hibiscus rosa-sinensis',
    family: 'Malvaceae',
    localNames: ['Gudhal (Hindi)', 'Mandaram (Telugu)', 'Sembaruthi (Tamil)'],
    visualProfile: 'Wide trumpet-shaped glossy crimson petals radiating around a dramatic protruding golden-tipped staminal column.',
    dominantColors: ['#DC2626', '#F59E0B', '#1B4332'],
    colorFamily: 'red',
    shapeType: 'flower-star',
    keywords: ['hibiscus', 'mandaram', 'gudhal', 'tropical flower', 'red flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Humus-rich, moist, well-drained loam',
      water: 'Regular watering in warm weather',
      climate: 'Tropical & Frost-Free Subtropical',
      traits: 'Individual blooms open brightly for 1–2 days in continuous succession'
    },
    geography: {
      nativeOrigin: 'East Asia & Tropical Pacific',
      producingNations: ['India', 'Malaysia (National Flower)', 'Hawaii', 'Thailand']
    },
    floriculture: {
      colours: 'Scarlet red, coral peach, golden yellow, magenta, pure white',
      floweringSeason: 'Year-round in Tropics; Summer–Autumn in Subtropics',
      fragrance: 'Very light crisp floral',
      fragranceIntensity: 'Subtle',
      uses: 'Herbal hair-care oils, hibiscus tea infusions, devotional worship, tropical hedges'
    }
  },
  {
    id: 'fl-bird-of-paradise',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'tropical-flowers',
    categoryName: 'Tropical',
    commonName: 'Bird of Paradise',
    scientificName: 'Strelitzia reginae',
    family: 'Strelitziaceae',
    localNames: ['Crane Flower', 'Strelitzia'],
    visualProfile: 'Unmistakable sculptural inflorescence resembling a crested tropical bird in flight, combining fiery tangerine sepals with electric-blue tongue petals.',
    dominantColors: ['#EA580C', '#2563EB', '#2D6A4F'],
    colorFamily: 'orange',
    shapeType: 'flower-star',
    keywords: ['bird of paradise', 'strelitzia', 'tropical flower', 'exotic orange'],
    cultivation: {
      sunlight: 'Full Sun to Bright Light',
      soil: 'Rich, well-drained sandy loam',
      water: 'Moderate',
      climate: 'Subtropical & Mediterranean',
      traits: 'Pollinated in native habitat by sunbirds perching on the blue spathe'
    },
    geography: {
      nativeOrigin: 'Eastern Cape, South Africa',
      producingNations: ['South Africa', 'United States (California)', 'Madeira', 'India']
    },
    floriculture: {
      colours: 'Tangerine orange, cobalt violet-blue, jade green bract',
      floweringSeason: 'Autumn through Spring',
      fragrance: 'Odorless (visual pollinator attraction)',
      fragranceIntensity: 'None',
      uses: 'Architectural luxury floristry, resort landscaping, long-lasting cut stems'
    }
  },

  // 6. Mountain
  {
    id: 'fl-rhododendron',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'mountain',
    categoryName: 'Mountain',
    commonName: 'Himalayan Tree Rhododendron',
    scientificName: 'Rhododendron arboreum',
    family: 'Ericaceae',
    localNames: ['Burans (Hindi/Uttarakhand)', 'Lali Gurans (Nepali)'],
    visualProfile: 'Hemispherical trusses of 15–20 bell-shaped crimson-scarlet blooms bursting against leathery dark-green leaves with silvery undersides.',
    dominantColors: ['#B91C1C', '#EF4444', '#1E4620'],
    colorFamily: 'red',
    shapeType: 'flower-cup',
    keywords: ['rhododendron', 'burans', 'mountain flower', 'himalayan', 'alpine'],
    cultivation: {
      sunlight: 'Partial Shade / Crisp Mountain Sun',
      soil: 'Acidic forest humus (pH 4.5–5.5)',
      water: 'Cool mist & mountain rain',
      climate: 'Temperate Himalayan Montane (1,500–3,600 m)',
      traits: 'State flower of Uttarakhand & National Flower of Nepal'
    },
    geography: {
      nativeOrigin: 'Himalayas, Bhutan, Nepal & Nilgiri Hills',
      producingNations: ['Nepal', 'India', 'Bhutan', 'China']
    },
    floriculture: {
      colours: 'Deep ruby-crimson, rose pink, alpine white',
      floweringSeason: 'Spring Mountain Thaw (March–May)',
      fragrance: 'Mild sweet mountain nectar',
      fragranceIntensity: 'Light',
      uses: 'Artisanal Burans floral squash/juice, alpine watershed conservation, ornamental woodland'
    }
  },
  {
    id: 'fl-edelweiss',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'mountain',
    categoryName: 'Mountain',
    commonName: 'Alpine Edelweiss',
    scientificName: 'Leontopodium nivale',
    family: 'Asteraceae',
    localNames: ['Edelweiss', 'Alpen-Edelweiß (German)'],
    visualProfile: 'Star-shaped woolly silver-white felted bracts arranged around tiny golden central florets adapted to intense high-altitude UV.',
    dominantColors: ['#F1F5F9', '#CBD5E1', '#EAB308'],
    colorFamily: 'white',
    shapeType: 'flower-star',
    keywords: ['edelweiss', 'alpine flower', 'mountain flower', 'white star'],
    cultivation: {
      sunlight: 'Full High-Altitude Sun',
      soil: 'Rocky limestone scree with razor-sharp drainage',
      water: 'Low; snowmelt moisture',
      climate: 'Alpine (1,800–3,000 m)',
      traits: 'Microscopic white hairs reflect harsh UV radiation & trap warmth'
    },
    geography: {
      nativeOrigin: 'European Alps & Carpathians',
      producingNations: ['Switzerland', 'Austria', 'Italy', 'France']
    },
    floriculture: {
      colours: 'Woolly snow-white & silver with golden center',
      floweringSeason: 'High Summer (July–September)',
      fragrance: 'Faint honeyed alpine herb',
      fragranceIntensity: 'Subtle',
      uses: 'Alpine conservation icon, antioxidant skincare extracts (leontopodic acid), rock gardens'
    }
  },

  // 7. Aquatic (Flowers)
  {
    id: 'fl-sacred-lotus',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'aquatic-flowers',
    categoryName: 'Aquatic',
    commonName: 'Sacred Lotus',
    scientificName: 'Nelumbo nucifera',
    family: 'Nelumbonaceae',
    localNames: ['Kamal (Hindi)', 'Tamara (Telugu)', 'Thamarai (Tamil)', 'Padma (Sanskrit)'],
    visualProfile: 'Elevated chalice of layered, translucent rose-pink or pure ivory petals crowning a golden seed-pod receptacle above water-repellent circular peltate leaves.',
    dominantColors: ['#F472B6', '#FBCFE8', '#FACC15'],
    colorFamily: 'pink',
    shapeType: 'flower-lotus',
    keywords: ['lotus', 'kamal', 'tamara', 'nelumbo', 'aquatic flower', 'pink lotus'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Rich pond mud / heavy clay beneath 30–90 cm calm water',
      water: 'Fully Aquatic Rhizome',
      climate: 'Tropical & Warm Temperate',
      traits: 'Superhydrophobic "Lotus Effect" leaves; thermoregulating blooms; seeds viable for centuries'
    },
    geography: {
      nativeOrigin: 'South & Southeast Asia to Northern Australia',
      producingNations: ['India', 'China', 'Vietnam', 'Thailand', 'Japan']
    },
    floriculture: {
      colours: 'Blush rose-pink, pure porcelain white, golden center',
      floweringSeason: 'Summer through Early Autumn (June–October)',
      fragrance: 'Delicate sweet aquatic-anise perfume',
      fragranceIntensity: 'Moderate',
      uses: 'National flower of India & Vietnam; edible lotus root (kamal kakdi) & seeds (makhana); sacred art'
    }
  },
  {
    id: 'fl-water-lily',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'aquatic-flowers',
    categoryName: 'Aquatic',
    commonName: 'Blue Star Water Lily',
    scientificName: 'Nymphaea nouchali',
    family: 'Nymphaeaceae',
    localNames: ['Nilkamal (Hindi)', 'Alli (Tamil)', 'Kaluva (Telugu)'],
    visualProfile: 'Pointed star-bursting petals in sky-blue to violet-lavender resting gracefully on notched floating circular lily pads.',
    dominantColors: ['#60A5FA', '#818CF8', '#2D6A4F'],
    colorFamily: 'blue',
    shapeType: 'flower-lotus',
    keywords: ['water lily', 'nymphaea', 'blue lotus', 'aquatic flower', 'pond'],
    cultivation: {
      sunlight: 'Full Sun (5+ hours)',
      soil: 'Loamy pond substrate in calm shallow water',
      water: 'Fully Aquatic',
      climate: 'Tropical & Subtropical',
      traits: 'Day-blooming aquatic perennial; pads shade ponds and cool water'
    },
    geography: {
      nativeOrigin: 'South & Southeast Asia',
      producingNations: ['Sri Lanka (National Flower)', 'India', 'Bangladesh', 'Thailand']
    },
    floriculture: {
      colours: 'Azure blue, lavender-violet, pastel pink, crisp white',
      floweringSeason: 'Monsoon & Warm Months (Year-round in tropics)',
      fragrance: 'Sweet citrus-watery',
      fragranceIntensity: 'Moderate',
      uses: 'Ornamental water gardens, pond oxygenation ecology, traditional botanical medicine'
    }
  },

  // 8. Desert (Flowers)
  {
    id: 'fl-desert-rose',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'desert-flowers',
    categoryName: 'Desert',
    commonName: 'Desert Rose (Adenium)',
    scientificName: 'Adenium obesum',
    family: 'Apocynaceae',
    localNames: ['Impala Lily', 'Sabi Star', 'Adenium'],
    visualProfile: 'Sculptural swollen bottle-trunk caudex topped by glossy dark leaves and clusters of crimson-edged white trumpet blooms.',
    dominantColors: ['#E11D48', '#FDF2F8', '#8D7B68'],
    colorFamily: 'pink',
    shapeType: 'flower-star',
    keywords: ['desert rose', 'adenium', 'desert flower', 'caudex', 'bonsai'],
    cultivation: {
      sunlight: 'Full Intense Sun',
      soil: 'Coarse volcanic pumice and sandy cactus mix',
      water: 'Very low; allow dry-down between waterings',
      climate: 'Arid & Semi-Arid Tropics',
      traits: 'Water-storing caudex survives multi-month droughts'
    },
    geography: {
      nativeOrigin: 'Sahel Region (Africa) & Arabian Peninsula',
      producingNations: ['Thailand (Hybrid Breeding)', 'Taiwan', 'Kenya', 'India']
    },
    floriculture: {
      colours: 'Crimson-rimmed white, magenta, cherry red, deep purple hybrids',
      floweringSeason: 'Spring through Autumn',
      fragrance: 'Odorless',
      fragranceIntensity: 'None',
      uses: 'Drought-tolerant container bonsai, arid xeriscaping, collector cultivars'
    }
  },
  {
    id: 'fl-desert-marigold',
    domain: 'flowers',
    group: 'Habitat & Biome Groups',
    categoryId: 'desert-flowers',
    categoryName: 'Desert',
    commonName: 'Desert Marigold',
    scientificName: 'Baileya multiradiata',
    family: 'Asteraceae',
    localNames: ['Paper Daisy', 'Desert Baileya'],
    visualProfile: 'Luminous canary-yellow daisy-like flower heads perched high above silver-woolly desert foliage mats.',
    dominantColors: ['#FACC15', '#EAB308', '#94A3B8'],
    colorFamily: 'yellow',
    shapeType: 'flower-sun',
    keywords: ['desert marigold', 'desert flower', 'yellow wildflower', 'xeriscape'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Sandy calcareous desert gravel',
      water: 'Minimal; thrives on episodic desert rain',
      climate: 'Hot Arid Deserts',
      traits: 'Woolly trichomes insulate leaves from desert heat'
    },
    geography: {
      nativeOrigin: 'Sonoran, Mojave & Chihuahuan Deserts',
      producingNations: ['United States (Arizona, New Mexico)', 'Mexico']
    },
    floriculture: {
      colours: 'Bright sulfur-yellow & golden yellow',
      floweringSeason: 'Spring through Autumn after desert rains',
      fragrance: 'Faint desert sage',
      fragranceIntensity: 'Subtle',
      uses: 'Native desert pollinator restoration, dry rockery landscaping'
    }
  },

  // 9. Indian (Flowers)
  {
    id: 'fl-jasmine',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'indian-flowers',
    categoryName: 'Indian',
    commonName: 'Madurai & Arabian Jasmine (Mogra)',
    scientificName: 'Jasminum sambac',
    family: 'Oleaceae',
    localNames: ['Mogra (Hindi)', 'Malli (Tamil)', 'Mallepuvvu (Telugu)', 'Mallige (Kannada)'],
    visualProfile: 'Compact glossy-leaved shrub bearing waxy, star-bursting snow-white multi-layered buds that unfurl at dusk with intoxicating perfume.',
    dominantColors: ['#FFFFFF', '#F3F4F6', '#2D6A4F'],
    colorFamily: 'white',
    shapeType: 'flower-star',
    keywords: ['jasmine', 'mogra', 'malli', 'mallepuvvu', 'white flower', 'indian flower'],
    cultivation: {
      sunlight: 'Full Sun to Light Afternoon Shade',
      soil: 'Well-drained fertile red or sandy loam',
      water: 'Moderate; reduce slightly before pruning to trigger flush',
      climate: 'Tropical & Warm Subtropical',
      traits: 'Night-blooming scent chemistry peaks after sunset'
    },
    geography: {
      nativeOrigin: 'South & Southeast Asia (Eastern Himalayas to Myanmar)',
      producingNations: ['India (Tamil Nadu, Karnataka, Andhra Pradesh)', 'Philippines', 'Indonesia', 'China']
    },
    floriculture: {
      colours: 'Pure ivory-white (turning faint lilac-pink as flowers age)',
      floweringSeason: 'Spring through Monsoon (March–October)',
      fragrance: 'Rich, creamy, sweet nocturnal floral',
      fragranceIntensity: 'Very Strong',
      uses: 'Traditional hair gajras, fine French perfumery concrete/absolute, jasmine green tea, garlands'
    }
  },
  {
    id: 'fl-kanakambaram',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'indian-flowers',
    categoryName: 'Indian',
    commonName: 'Firecracker Flower (Kanakambaram)',
    scientificName: 'Crossandra infundibuliformis',
    family: 'Acanthaceae',
    localNames: ['Aboli (Hindi/Marathi)', 'Kanakambaram (Telugu/Tamil)', 'Kanakambara (Kannada)'],
    visualProfile: 'Fan-shaped papery salmon-apricot and coral-orange florets stacked densely in four-sided terminal spikes above dark glossy leaves.',
    dominantColors: ['#FB7185', '#F97316', '#1B4332'],
    colorFamily: 'orange',
    shapeType: 'flower-star',
    keywords: ['kanakambaram', 'aboli', 'crossandra', 'indian flower', 'coral flower'],
    cultivation: {
      sunlight: 'Full Sun to Partial Shade',
      soil: 'Rich, well-drained red loam',
      water: 'Moderate; sensitive to waterlogging',
      climate: 'Tropical South India',
      traits: 'Seed pods snap open ("firecracker") when dampened'
    },
    geography: {
      nativeOrigin: 'Southern India & Sri Lanka',
      producingNations: ['India', 'Sri Lanka', 'Malaysia']
    },
    floriculture: {
      colours: 'Apricot coral, salmon orange, bright saffron, crimson-red',
      floweringSeason: 'Year-round (Peak Summer & Festival Seasons)',
      fragrance: 'Unscented (valued for vibrant colour & durability)',
      fragranceIntensity: 'None',
      uses: 'South Indian hair veni garlands interwoven with white jasmine, temple adornment'
    }
  },

  // 10. Exotic (Flowers)
  {
    id: 'fl-phalaenopsis',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'exotic-flowers',
    categoryName: 'Exotic',
    commonName: 'Moth Orchid',
    scientificName: 'Phalaenopsis aphrodite',
    family: 'Orchidaceae',
    localNames: ['Butterfly Orchid', 'Phalaenopsis'],
    visualProfile: 'Arching panicles of symmetrical moth-wing porcelain-white or magenta petals surrounding an intricately sculpted speckled lip (labellum).',
    dominantColors: ['#FDF4FF', '#D946EF', '#4D7C0F'],
    colorFamily: 'pink',
    shapeType: 'flower-orchid',
    keywords: ['orchid', 'phalaenopsis', 'moth orchid', 'exotic flower', 'epiphyte'],
    cultivation: {
      sunlight: 'Bright Filtered Indirect Light',
      soil: 'Coarse pine bark & sphagnum moss (epiphytic)',
      water: 'Weekly soak & full drain; high humidity',
      climate: 'Humid Tropical Canopy / Indoor',
      traits: 'Silvery velamen aerial roots photosynthesize and absorb moisture'
    },
    geography: {
      nativeOrigin: 'Philippines, Taiwan & Southeast Asia',
      producingNations: ['Taiwan', 'Netherlands', 'Thailand', 'United States']
    },
    floriculture: {
      colours: 'Pure white, fuchsia-magenta, speckled yellow, coral',
      floweringSeason: 'Blooms last 2–4 months; peaks Winter–Spring',
      fragrance: 'Faint clean citrus (stronger in select species)',
      fragranceIntensity: 'Subtle',
      uses: 'Luxury interior potted specimen, wedding corsages, botanical conservation'
    }
  },
  {
    id: 'fl-passionflower',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'exotic-flowers',
    categoryName: 'Exotic',
    commonName: 'Purple Passionflower',
    scientificName: 'Passiflora incarnata',
    family: 'Passifloraceae',
    localNames: ['Krishnakamal (Hindi/Marathi)', 'Rakhi Phool', 'Maypop'],
    visualProfile: 'Geometric cosmic bloom with ten creamy-lavender tepals, a hypnotic fringed corona of violet-and-white filaments, and three bold dark stigmas.',
    dominantColors: ['#7E22CE', '#C084FC', '#FEF9C3'],
    colorFamily: 'purple',
    shapeType: 'flower-star',
    keywords: ['passionflower', 'krishnakamal', 'rakhi', 'exotic flower', 'purple flower'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Well-drained sandy loam',
      water: 'Moderate',
      climate: 'Warm Temperate & Subtropical',
      traits: 'Tendril climber; followed by edible aromatic passionfruit/maypop'
    },
    geography: {
      nativeOrigin: 'Southeastern United States & Tropical Americas',
      producingNations: ['United States', 'Brazil', 'India', 'Colombia']
    },
    floriculture: {
      colours: 'Royal violet, lavender, white banded corona',
      floweringSeason: 'Summer through Early Autumn',
      fragrance: 'Sweet tropical-apricot',
      fragranceIntensity: 'Moderate',
      uses: 'Calming herbal tea (flavonoid chrysin), trellis vine, sacred symbolism in India'
    }
  },

  // 11. Other (Flowers)
  {
    id: 'fl-chrysanthemum',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'other-flowers',
    categoryName: 'Other',
    commonName: 'Florist Chrysanthemum',
    scientificName: 'Chrysanthemum × morifolium',
    family: 'Asteraceae',
    localNames: ['Guldaudi (Hindi)', 'Chamanthi (Telugu)', 'Samanthi (Tamil)'],
    visualProfile: 'Sculpted cushion or spider-rayed composite blooms packed with hundreds of layered florets in white, golden yellow, burgundy, and bronze.',
    dominantColors: ['#EAB308', '#FFFBEB', '#9F1239'],
    colorFamily: 'yellow',
    shapeType: 'flower-pom',
    keywords: ['chrysanthemum', 'chamanthi', 'guldaudi', 'samanthi', 'autumn flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Fertile, airy, well-drained loam',
      water: 'Consistent moisture without wet crowns',
      climate: 'Temperate & Cool Subtropical',
      traits: 'Short-day photoperiod plant triggered to bloom by lengthening autumn nights'
    },
    geography: {
      nativeOrigin: 'East Asia (China)',
      producingNations: ['China', 'Japan', 'Netherlands', 'India', 'Colombia']
    },
    floriculture: {
      colours: 'Butter yellow, snow white, bronze, ruby burgundy, lavender',
      floweringSeason: 'Autumn to Early Winter (October–January)',
      fragrance: 'Crisp herbaceous sage-camphor',
      fragranceIntensity: 'Moderate',
      uses: 'Cut-flower markets, cooling herbal chrysanthemum tea, garlands & festive decor'
    }
  },
  {
    id: 'fl-tuberose',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'other-flowers',
    categoryName: 'Other',
    commonName: 'Tuberose (Rajnigandha)',
    scientificName: 'Agave amica',
    family: 'Asparagaceae',
    localNames: ['Rajnigandha (Hindi)', 'Nelasampangi (Telugu)', 'Sampangi (Tamil)'],
    visualProfile: 'Tall slender flower spikes studded along the upper stem with paired waxy pearl-white tubular blossoms emitting legendary evening fragrance.',
    dominantColors: ['#FFFFFF', '#ECFDF5', '#3F6212'],
    colorFamily: 'white',
    shapeType: 'flower-star',
    keywords: ['tuberose', 'rajnigandha', 'sampangi', 'fragrant white flower'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Deep fertile sandy loam',
      water: 'Moderate regular irrigation',
      climate: 'Tropical & Warm Subtropical',
      traits: 'Grows from underground bulb-like rhizomes; blooms open sequentially upward'
    },
    geography: {
      nativeOrigin: 'Central Mexico',
      producingNations: ['India (West Bengal, Tamil Nadu, Karnataka)', 'Mexico', 'France', 'Egypt']
    },
    floriculture: {
      colours: 'Creamy pearl-white with faint blush-pink bud tips',
      floweringSeason: 'Summer through Winter',
      fragrance: 'Opulent, creamy, exotic white-floral honeyed scent',
      fragranceIntensity: 'Very Strong',
      uses: 'Haute perfumery enfleurage/absolute, bridal garlands, fragrant cut-flower stalks'
    }
  },

  // 12. Medicinal (Flowers)
  {
    id: 'fl-chamomile',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'medicinal-flowers',
    categoryName: 'Medicinal',
    commonName: 'German Chamomile',
    scientificName: 'Matricaria chamomilla',
    family: 'Asteraceae',
    localNames: ['Babuna (Hindi)', 'Camomille (French)', 'Sweet False Chamomile'],
    visualProfile: 'Dainty daisy-like blossoms with reflexed pure-white ray petals framing a prominent hollow golden-yellow conical center over feathery dill-like leaves.',
    dominantColors: ['#FACC15', '#FFFFFF', '#4D7C0F'],
    colorFamily: 'white',
    shapeType: 'flower-sun',
    keywords: ['chamomile', 'medicinal flower', 'herbal tea', 'white daisy'],
    cultivation: {
      sunlight: 'Full Sun to Light Shade',
      soil: 'Light sandy loam, low-to-moderate fertility',
      water: 'Low to moderate',
      climate: 'Temperate',
      traits: 'Hollow flower receptacle distinguishes true German chamomile; rich in apigenin & bisabolol'
    },
    geography: {
      nativeOrigin: 'Southern & Eastern Europe',
      producingNations: ['Egypt', 'Germany', 'Hungary', 'Argentina', 'India']
    },
    floriculture: {
      colours: 'Pure white rays with warm golden-amber cone',
      floweringSeason: 'Late Spring to Late Summer',
      fragrance: 'Sweet crisp apple-pineapple aroma',
      fragranceIntensity: 'Moderate',
      uses: 'Calming bedtime tisane, anti-inflammatory skin salves, blue essential oil distillation'
    }
  },
  {
    id: 'fl-calendula',
    domain: 'flowers',
    group: 'Regional & Specialty',
    categoryId: 'medicinal-flowers',
    categoryName: 'Medicinal',
    commonName: 'Pot Marigold (Calendula)',
    scientificName: 'Calendula officinalis',
    family: 'Asteraceae',
    localNames: ['Zergul (Hindi)', 'Calendula'],
    visualProfile: 'Resinous, sunlit golden-orange ray florets packed in neat flat-faced circular blooms over softly sticky pale-green leaves.',
    dominantColors: ['#F59E0B', '#EA580C', '#65A30D'],
    colorFamily: 'orange',
    shapeType: 'flower-sun',
    keywords: ['calendula', 'pot marigold', 'medicinal flower', 'skin salve', 'orange'],
    cultivation: {
      sunlight: 'Full Sun',
      soil: 'Well-drained average garden loam',
      water: 'Moderate',
      climate: 'Cool Temperate & Winter Subtropics',
      traits: 'High carotenoid & triterpenoid resin content'
    },
    geography: {
      nativeOrigin: 'Southern Europe & Mediterranean',
      producingNations: ['Egypt', 'Germany', 'Poland', 'India', 'United States']
    },
    floriculture: {
      colours: 'Vibrant tangerine, saffron gold, apricot cream',
      floweringSeason: 'Spring to Autumn (Winter in India)',
      fragrance: 'Warm earthy-resinous',
      fragranceIntensity: 'Light',
      uses: 'Wound-healing dermal ointments, edible salad petals, natural saffron-like culinary dye'
    }
  }
];
