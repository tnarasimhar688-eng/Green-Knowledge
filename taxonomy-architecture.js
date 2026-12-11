/**
 * Standardized Architecture & Attribute Schemas
 * Mirrors the Botanical & Horticultural Knowledge Repository Blueprint:
 * 9,250+ Target Entries across 47 Taxonomic Categories & 4 Specialized Domains.
 */

window.BOTANICAL_ARCHITECTURE = {
  title: 'Botanical & Horticultural Knowledge Repository',
  subtitle: 'Standardized cataloging architecture across Plants, Flowers, Vegetables, and Fruits',
  totalTargetEntries: '9,250+',
  totalCategories: 47,
  coreFieldCount: 8,

  coreFields: [
    {
      id: 'nomenclature',
      title: 'Nomenclature',
      icon: 'tag',
      color: 'forest',
      summary: 'Common, scientific, and local names.',
      subfields: ['Common Name', 'Scientific Binomial & Family', 'Local / Regional Names']
    },
    {
      id: 'visualProfile',
      title: 'Visual Profile',
      icon: 'camera',
      color: 'amber',
      summary: 'Morphological description and photo media.',
      subfields: ['Morphological Description', 'Pigment & Visual Signature']
    },
    {
      id: 'cultivation',
      title: 'Cultivation',
      icon: 'sprout',
      color: 'sage',
      summary: 'Growing conditions and botanical traits.',
      subfields: ['Climate & Sunlight', 'Soil, Watering & Traits']
    },
    {
      id: 'geography',
      title: 'Geography',
      icon: 'globe',
      color: 'sienna',
      summary: 'Native origin and producing nations.',
      subfields: ['Native Origin', 'Producing Nations & Regions']
    }
  ],

  specializedSchemas: {
    floriculture: {
      title: 'Floriculture (13 Fields Total)',
      accent: 'amber',
      fields: [
        { label: 'Colours', detail: 'Documented petal pigment palettes' },
        { label: 'Flowering Season', detail: 'Peak annual blooming windows' },
        { label: 'Fragrance', detail: 'Scent profile and aroma intensity' },
        { label: 'Uses', detail: 'Medicinal, ornamental, culinary, cultural roles' }
      ]
    },
    produce: {
      title: 'Produce (11–12 Fields Total)',
      accent: 'forest',
      fields: [
        { label: 'Nutritional Info', detail: 'Vitamins, minerals, fiber, calories' },
        { label: 'Health Info', detail: 'Dietary benefits and wellness value' },
        { label: 'Seasonal Availability', detail: 'Peak harvest windows' },
        { label: 'Plant / Tree Info', detail: 'Growth habit and harvest cycle' }
      ]
    }
  },

  domains: [
    {
      id: 'plants',
      code: 'DOMAIN 01 • BOTANICAL TAXONOMY',
      name: 'Plants',
      databaseTitle: 'Plant Database',
      targetCount: 3550,
      targetDisplay: '3,550+',
      categoryCount: 15,
      fieldCount: 11,
      subtitle: '15 structural & biome groups',
      description: 'Comprehensive botanical taxonomy spanning structural growth forms, natural biomes, and cultivated medicinal or ornamental flora.',
      accentColor: '#14281D',
      barColor: '#14281D',
      heroImage: 'assets/domain-plants.jpg',
      groups: [
        {
          name: 'Structural Growth Forms',
          target: 1100,
          categories: [
            { id: 'trees', name: 'Trees', target: 500 },
            { id: 'shrubs', name: 'Shrubs', target: 200 },
            { id: 'climbers', name: 'Climbers', target: 150 },
            { id: 'grasses', name: 'Grasses', target: 150 },
            { id: 'ferns', name: 'Ferns', target: 100 }
          ]
        },
        {
          name: 'Natural Biomes',
          target: 1050,
          categories: [
            { id: 'forest', name: 'Forest', target: 300 },
            { id: 'wild-plants', name: 'Wild', target: 300 },
            { id: 'cactus-succulents', name: 'Cactus & Succulents', target: 200 },
            { id: 'desert-plants', name: 'Desert', target: 150 },
            { id: 'aquatic-plants', name: 'Aquatic', target: 100 }
          ]
        },
        {
          name: 'Cultivation & Utility',
          target: 1400,
          categories: [
            { id: 'flowering-plants', name: 'Flowering', target: 500 },
            { id: 'medicinal-plants', name: 'Medicinal', target: 300 },
            { id: 'indoor', name: 'Indoor', target: 200 },
            { id: 'outdoor', name: 'Outdoor', target: 200 },
            { id: 'ornamental', name: 'Ornamental', target: 200 }
          ]
        }
      ]
    },
    {
      id: 'flowers',
      code: 'DOMAIN 02 • FLORICULTURE REPOSITORY',
      name: 'Flowers',
      databaseTitle: 'Flower Database',
      targetCount: 2150,
      targetDisplay: '2,150+',
      categoryCount: 12,
      fieldCount: 13,
      subtitle: '12 categories, 13 data fields',
      description: 'Floriculture repository indexing petal pigment palettes, peak blooming seasons, fragrance notes, and cultural or medicinal roles.',
      accentColor: '#D47706',
      barColor: '#D47706',
      heroImage: 'assets/domain-flowers.jpg',
      groups: [
        {
          name: 'Core & Cultivated',
          target: 850,
          categories: [
            { id: 'wild-flowers', name: 'Wild', target: 300 },
            { id: 'garden', name: 'Garden', target: 300 },
            { id: 'seasonal', name: 'Seasonal', target: 150 },
            { id: 'rose-flowers', name: 'Rose Flowers', target: 100 }
          ]
        },
        {
          name: 'Habitat & Biome Groups',
          target: 550,
          categories: [
            { id: 'tropical-flowers', name: 'Tropical', target: 200 },
            { id: 'mountain', name: 'Mountain', target: 150 },
            { id: 'aquatic-flowers', name: 'Aquatic', target: 100 },
            { id: 'desert-flowers', name: 'Desert', target: 100 }
          ]
        },
        {
          name: 'Regional & Specialty',
          target: 750,
          categories: [
            { id: 'indian-flowers', name: 'Indian', target: 200 },
            { id: 'exotic-flowers', name: 'Exotic', target: 200 },
            { id: 'other-flowers', name: 'Other', target: 200 },
            { id: 'medicinal-flowers', name: 'Medicinal', target: 150 }
          ]
        }
      ]
    },
    {
      id: 'fruits',
      code: 'DOMAIN 04 • POMOLOGY REPOSITORY',
      name: 'Fruits',
      databaseTitle: 'Fruit Database',
      targetCount: 1950,
      targetDisplay: '1,950+',
      categoryCount: 8,
      fieldCount: 11,
      subtitle: '8 categories, 11 data fields',
      description: 'Pomological catalog documenting high-volume tropical & temperate fruits, wild drupes, citrus cultivars, and antioxidant-rich berries.',
      accentColor: '#2C6047',
      barColor: '#2C6047',
      heroImage: 'assets/domain-fruits.jpg',
      groups: [
        {
          name: 'High-Volume & Regional',
          target: 1100,
          categories: [
            { id: 'other-fruits', name: 'Other Fruits', target: 500 },
            { id: 'tropical-fruits', name: 'Tropical', target: 300 },
            { id: 'indian-fruits', name: 'Indian', target: 200 },
            { id: 'common-fruits', name: 'Common Fruits', target: 100 }
          ]
        },
        {
          name: 'Specialty & Botanical',
          target: 850,
          categories: [
            { id: 'exotic-fruits', name: 'Exotic', target: 300 },
            { id: 'wild-fruits', name: 'Wild', target: 300 },
            { id: 'berries', name: 'Berries', target: 150 },
            { id: 'citrus-fruits', name: 'Citrus Fruits', target: 100 }
          ]
        }
      ]
    },
    {
      id: 'vegetables',
      code: 'DOMAIN 03 • OLERICULTURE REPOSITORY',
      name: 'Vegetables',
      databaseTitle: 'Vegetable Database',
      targetCount: 1600,
      targetDisplay: '1,600+',
      categoryCount: 12,
      fieldCount: 12,
      subtitle: '12 categories, 12 data fields',
      description: 'Olericulture dataset profiling above-ground crops, underground storage organs, nutritional density, and seasonal harvest cycles.',
      accentColor: '#A64B17',
      barColor: '#A64B17',
      heroImage: 'assets/domain-vegetables.jpg',
      groups: [
        {
          name: 'Above-Ground Crops',
          target: 650,
          categories: [
            { id: 'leafy', name: 'Leafy', target: 200 },
            { id: 'fruit-veg', name: 'Fruit', target: 200 },
            { id: 'pod', name: 'Pod', target: 100 },
            { id: 'stem', name: 'Stem', target: 75 },
            { id: 'flower-veg', name: 'Flower', target: 75 }
          ]
        },
        {
          name: 'Underground Storage',
          target: 250,
          categories: [
            { id: 'root', name: 'Root', target: 100 },
            { id: 'tuber', name: 'Tuber', target: 100 },
            { id: 'bulb', name: 'Bulb Vegetables', target: 50 }
          ]
        },
        {
          name: 'Regional & Specialty',
          target: 700,
          categories: [
            { id: 'indian-veg', name: 'Indian', target: 200 },
            { id: 'wild-veg', name: 'Wild', target: 200 },
            { id: 'exotic-veg', name: 'Exotic', target: 150 },
            { id: 'other-veg', name: 'Other Vegetables', target: 150 }
          ]
        }
      ]
    }
  ]
};
