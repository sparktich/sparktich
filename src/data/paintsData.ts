/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, ColorShade, Dealer, BlogPost, ProjectCase, JobOpening } from '../types';

export const productsList: Product[] = [
  {
    id: 'sparco-royale-luxury',
    name: 'Sparco Royale Luxury Emulsion',
    category: 'Interior Paints',
    tagline: 'High-definition glow for royal walls',
    description: 'Our flagship interior luxury paint with active stain repellent, anti-bacterial protection, and high-sheen luxurious finish. It creates a rich, smooth glaze that is highly washable and retains color purity over decades.',
    features: [
      'Active Teflon® Surface Protector for superior washability',
      'Anti-fungal and antibacterial shield',
      'Ultra-low VOC and virtually odorless',
      'Excellent flow and self-leveling properties'
    ],
    benefits: [
      'Stains swipe off effortlessly with water and soap',
      'Keeps your indoor air clean and healthy',
      'Provides a high-sheen luxury velvet touch',
      'Outstanding durability of up to 12 years'
    ],
    applications: [
      'Living Rooms',
      'Master Bedrooms',
      'Executive Offices',
      'Luxury Dining Areas'
    ],
    surfacePrep: 'Ensure the surface is dry, clean, and free of efflorescence. Fill cracks using Sparco Acrylic Putty. Apply one coat of Sparco Interior Primer before painting.',
    coverage: '140-160 sq.ft per litre for 2 coats',
    dryingTime: 'Touch dry in 30 mins; recoat after 4 hours',
    sizes: ['1L', '4L', '10L', '20L'],
    colors: ['#F9F6F0 (Alabaster White)', '#F1E9D2 (Warm Cream)', '#DFD3C3 (Soft Beige)', '#E0ECF8 (Sky Breeze)', '#F5E1FD (Blossom Pink)'],
    recommendedPrimer: 'Sparco Acrylic Interior Primer',
    tdsUrl: '/downloads/TDS_Royale_Luxury.pdf',
    sdsUrl: '/downloads/SDS_Royale_Luxury.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 18.5
  },
  {
    id: 'sparco-weatherguard-max',
    name: 'Sparco WeatherGuard Max',
    category: 'Exterior Paints',
    tagline: 'Armor shielding against tropical elements',
    description: 'An advanced exterior protective coating engineered with cross-linking polyurethane acrylic technology. It forms a resilient breathable barrier that resists heavy rain, scorching UV radiation, and high coastal humidity.',
    features: [
      'Advanced UV cross-linking technology for color locking',
      'Dirt pick-up resistance (DPUR) keeping walls brand new',
      'Crack-bridging elastomeric behavior up to 2mm',
      'Algae and moss inhibitor'
    ],
    benefits: [
      'Prevents water seepage and structural dampness',
      'Maintains clean facades with self-cleaning properties',
      'Resists peeling, chalking, and blistering',
      'Backed by a 10-year absolute warranty'
    ],
    applications: [
      'Building Facades',
      'Coastal Bungalows',
      'High-Rise Exteriors',
      'Boundary Walls'
    ],
    surfacePrep: 'Remove loose plaster, moss, or algae using high-pressure washing. Fill cracks with Sparco Outdoor Crack Filler. Apply one coat of Sparco Exterior Primer.',
    coverage: '55-65 sq.ft per litre for 2 coats',
    dryingTime: 'Touch dry in 45 mins; recoat after 5 hours',
    sizes: ['4L', '10L', '20L'],
    colors: ['#ECEFF1 (Cool Gray)', '#EFEBE9 (Stone Cream)', '#CFD8DC (Slate Ash)', '#FFF8E1 (Sahara Gold)'],
    recommendedPrimer: 'Sparco Premium Exterior Primer',
    tdsUrl: '/downloads/TDS_WeatherGuard_Max.pdf',
    sdsUrl: '/downloads/SDS_WeatherGuard_Max.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 22.0
  },
  {
    id: 'sparco-epoxy-shield',
    name: 'Sparco PolyShield Epoxy Floor System',
    category: 'Floor Coatings',
    tagline: 'Heavy-duty industrial grade resin armor',
    description: 'A two-component, solvent-free epoxy coating engineered for areas requiring extreme impact, abrasion, and chemical resistance. Ideal for concrete floors subjected to forklift traffic and chemical exposure.',
    features: [
      '100% solids, high-build solvent-free formula',
      'Extreme chemical resistance to oils, solvents, and acids',
      'High-gloss, seamless, slip-resistant finish options',
      'Excellent adhesion to properly prepared concrete'
    ],
    benefits: [
      'Withstands high forklift and heavy vehicular traffic',
      'Seamless surface prevents bacterial accumulation',
      'Easy to wash, clean, and maintain',
      'Safe for food-grade environments (HACCP compliant)'
    ],
    applications: [
      'Manufacturing Warehouses',
      'Automotive Garages',
      'Pharmaceutical Labs',
      'Food Processing Plants'
    ],
    surfacePrep: 'Acid etch or diamond-grind concrete to a profile of CSP 2-3. Concrete must be fully cured (min 28 days) with moisture content < 4%. Apply Sparco Epoxy Primer.',
    coverage: '80-100 sq.ft per gallon (3.78L) at 15-20 mils dry film thickness',
    dryingTime: 'Foot traffic in 24 hours; full mechanical cure in 7 days',
    sizes: ['5L Kit', '20L Kit'],
    colors: ['#78909C (Industrial Gray)', '#37474F (Steel Charcoal)', '#1565C0 (Safety Blue)', '#2E7D32 (Safety Green)'],
    recommendedPrimer: 'Sparco Epoxy Penetrating Primer',
    tdsUrl: '/downloads/TDS_Epoxy_Floor.pdf',
    sdsUrl: '/downloads/SDS_Epoxy_Floor.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 29.5
  },
  {
    id: 'sparco-wood-varnish-premium',
    name: 'Sparco WoodGlow Polyurethane Varnish',
    category: 'Wood Finishes',
    tagline: 'Highlighting nature\'s premium wood grain',
    description: 'A single-component, fast-drying polyurethane varnish that highlights the natural beauty of wood while offering excellent scratch, water, and heat resistance. Suitable for both softwoods and hardwoods.',
    features: [
      'Tough polyurethane structure resists water rings and hot beverages',
      'UV blocking stabilizers prevent wood darkening',
      'Crystal clear amber-free finish',
      'High-build gloss or satin options'
    ],
    benefits: [
      'Protects premium furniture and floors from scratching',
      'Enhances structural wood fiber aesthetics',
      'Will not crack, peel, or yellow over time',
      'Simple brush, roller, or spray application'
    ],
    applications: [
      'Wooden Dining Tables',
      'Hardwood Floors',
      'Cottage Wall Panels',
      'Yacht Interior Decking'
    ],
    surfacePrep: 'Sand wood with 180-grit sandpaper, progress to 320-grit. Wipe with mineral spirits to remove dust. Apply Sparco Wood Sanding Sealer before clear coat.',
    coverage: '120-150 sq.ft per litre per coat',
    dryingTime: 'Touch dry in 2 hours; sand/recoat after 8 hours',
    sizes: ['500ml', '1L', '4L'],
    colors: ['#00000000 (Clear Gloss)', '#00000001 (Clear Satin)', '#3E2723 (Teak Rosewood)', '#4E342E (Rich Walnut)'],
    recommendedPrimer: 'Sparco Wood Sanding Sealer',
    tdsUrl: '/downloads/TDS_Wood_Varnish.pdf',
    sdsUrl: '/downloads/SDS_Wood_Varnish.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 16.0
  },
  {
    id: 'sparco-waterproof-seal',
    name: 'Sparco AquaShield Hydro-Stop Membrane',
    category: 'Waterproofing',
    tagline: 'Impervious liquid rubber membrane protection',
    description: 'An advanced fiber-reinforced elastomeric waterproofing coating. It dries into a thick, continuous, elastic rubber membrane that completely arrests water ingress, dampness, and roof leaks.',
    features: [
      'Stretches up to 400% without tearing',
      'Synthetic fiber reinforcement for structural matrix strength',
      'Solar reflective indexes (SRI > 105) lowers building heat',
      'Protects concrete from carbonation and acid rain'
    ],
    benefits: [
      'Dampness on ceilings is fully resolved',
      'Reduces air conditioning costs by keeping roofs cool',
      'Bridges cracks and moves with thermal expansions',
      'Simple cold application - no hot asphalt needed'
    ],
    applications: [
      'Flat RCC Terraces',
      'Basement Retaining Walls',
      'Bathroom Wet Areas',
      'Parapet Walls'
    ],
    surfacePrep: 'Clean substrate thoroughly. Repair any structural honeycombs or spalls. Seal active leaks with Sparco Quick-Setting Waterplug. Priming with 30% diluted AquaShield is required.',
    coverage: '10-12 sq.ft per litre for recommended 3-coat build',
    dryingTime: 'Touch dry in 2 hours; 6 hours between coats',
    sizes: ['4L', '10L', '20L'],
    colors: ['#FFFFFF (Titanium White)', '#B0BEC5 (Cool Gray)', '#E1F5FE (Solar Light Blue)'],
    recommendedPrimer: 'Self-priming (diluted 1:1 with water)',
    tdsUrl: '/downloads/TDS_AquaShield.pdf',
    sdsUrl: '/downloads/SDS_AquaShield.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 19.8
  }
];

export const colorFamiliesList: { [key: string]: ColorShade[] } = {
  Red: [
    { hex: '#B71C1C', name: 'Crimson Royalty', code: 'SP-RED-01', family: 'Red', isTrending: true },
    { hex: '#E53935', name: 'Scarlet Glow', code: 'SP-RED-02', family: 'Red' },
    { hex: '#FFCDD2', name: 'Blush Satin', code: 'SP-RED-03', family: 'Red' },
    { hex: '#880E4F', name: 'Cabernet Velvet', code: 'SP-RED-04', family: 'Red', isTrending: true }
  ],
  Yellow: [
    { hex: '#FDD835', name: 'Summer Sunflower', code: 'SP-YEL-01', family: 'Yellow' },
    { hex: '#FFF59D', name: 'Pale Primrose', code: 'SP-YEL-02', family: 'Yellow' },
    { hex: '#F57F17', name: 'Imperial Amber', code: 'SP-YEL-03', family: 'Yellow', isTrending: true },
    { hex: '#FFFDE7', name: 'Buttermilk Mist', code: 'SP-YEL-04', family: 'Yellow' }
  ],
  Blue: [
    { hex: '#0A3D91', name: 'Sparco Royal Blue', code: 'SP-BLU-01', family: 'Blue', isTrending: true },
    { hex: '#42A5F5', name: 'Symphony Sky', code: 'SP-BLU-02', family: 'Blue' },
    { hex: '#E3F2FD', name: 'Whispering Wind', code: 'SP-BLU-03', family: 'Blue' },
    { hex: '#0D47A1', name: 'Abyss Navy', code: 'SP-BLU-04', family: 'Blue', isTrending: true }
  ],
  Green: [
    { hex: '#1B5E20', name: 'Emerald Canopy', code: 'SP-GRN-01', family: 'Green', isTrending: true },
    { hex: '#4CAF50', name: 'Spring Meadow', code: 'SP-GRN-02', family: 'Green' },
    { hex: '#C8E6C9', name: 'Soft Sage', code: 'SP-GRN-03', family: 'Green' },
    { hex: '#004D40', name: 'Deep Forest Pine', code: 'SP-GRN-04', family: 'Green' }
  ],
  Orange: [
    { hex: '#FF7A00', name: 'Sparco Accent Orange', code: 'SP-ORG-01', family: 'Orange', isTrending: true },
    { hex: '#FFCC80', name: 'Peach Melba', code: 'SP-ORG-02', family: 'Orange' },
    { hex: '#E65100', name: 'Sienna Terracotta', code: 'SP-ORG-03', family: 'Orange' }
  ],
  Neutral: [
    { hex: '#F9F6F0', name: 'Alabaster White', code: 'SP-NEU-01', family: 'Neutral', isTrending: true },
    { hex: '#ECEFF1', name: 'Slate Cloud', code: 'SP-NEU-02', family: 'Neutral' },
    { hex: '#CFD8DC', name: 'Stone Gray', code: 'SP-NEU-03', family: 'Neutral' },
    { hex: '#3E2723', name: 'Espresso Truffle', code: 'SP-NEU-04', family: 'Neutral' }
  ],
  Pastel: [
    { hex: '#F3E5F5', name: 'Lilac Whisper', code: 'SP-PAS-01', family: 'Pastel' },
    { hex: '#E0F2F1', name: 'Mint Breeze', code: 'SP-PAS-02', family: 'Pastel' },
    { hex: '#FFF3E0', name: 'Cream Souffle', code: 'SP-PAS-03', family: 'Pastel' },
    { hex: '#FCE4EC', name: 'Baby Cotton', code: 'SP-PAS-04', family: 'Pastel' }
  ]
};

export const dealersList: Dealer[] = [
  {
    id: 'd1',
    name: 'Lahore Corporate Showroom & Depot',
    city: 'Lahore',
    state: 'Punjab',
    address: '28-Km Main Ferozepur Road, Kahna Nau, Lahore, Pakistan',
    phone: '+92 (42) 35271811',
    email: 'lahore.sales@sparcopaints.com',
    lat: 31.3689,
    lng: 74.3643,
    isAuthorized: true
  },
  {
    id: 'd2',
    name: 'Karachi Defence Paint Emporium',
    city: 'Karachi',
    state: 'Sindh',
    address: 'Plot 42-C, 24th Commercial Street, DHA Phase 2, Karachi, Pakistan',
    phone: '+92 (21) 35882414',
    email: 'karachi.sales@sparcopaints.com',
    lat: 24.8322,
    lng: 67.0753,
    isAuthorized: true
  },
  {
    id: 'd3',
    name: 'Islamabad Capital Trade Hub',
    city: 'Islamabad',
    state: 'Islamabad Capital Territory',
    address: 'Shop 14, G-11 Markaz, Islamabad, Pakistan',
    phone: '+92 (51) 2830377',
    email: 'islamabad@sparcopaints.com',
    lat: 33.6844,
    lng: 72.9889,
    isAuthorized: true
  },
  {
    id: 'd4',
    name: 'Faisalabad Textile & Industrial Coatings',
    city: 'Faisalabad',
    state: 'Punjab',
    address: 'Main Susan Road, Madina Town, Faisalabad, Pakistan',
    phone: '+92 (41) 8540422',
    email: 'faisalabad@sparcopaints.com',
    lat: 31.4187,
    lng: 73.1188,
    isAuthorized: true
  }
];

export const blogPostsList: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Sparco Unveils Next-Gen Cool Roof Coatings to Fight Heat Island Effects',
    category: 'Product Launch',
    summary: 'Our engineering lab launches AquaShield SRI+, reflecting 93% of solar rays to cool interiors up to 6°C.',
    content: 'Urban heat islands are raising municipal temperatures worldwide. Today, Sparco Paints launches its flagship green roof initiative featuring AquaShield SRI+. Engineered with hollow ceramic microspheres, the coating bounces infrared radiation away from standard concrete roofs. Corporate and commercial trials show immediate 15% drops in building cooling expenditures, contributing to municipal sustainability goals.',
    date: 'June 18, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    author: 'Dr. Evelyn Vance, Head of R&D'
  },
  {
    id: 'post-2',
    title: 'The Art of Palette Matching: 2026 Color Directions for Modern Spaces',
    category: 'Blog',
    summary: 'From Royal Blues to serene Alabaster White: discover the balance of accent and structural neutral shades.',
    content: 'Residential architecture is drifting back to organic wellness tones. In this study, our Sparco Color Lab explores the interplay of primary Royal Blue accents against warm bone neutrals like Alabaster White. We review light reflectance values (LRV) and explain how color therapy can improve work-from-home productiveness and enhance relaxation in domestic living spaces.',
    date: 'May 24, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    author: 'Julian Thorne, Senior Interior Architect'
  },
  {
    id: 'post-3',
    title: 'CSR Update: Painting Dreams for 50 Community Schools with Anti-Microbial Formulations',
    category: 'CSR',
    summary: 'Sparco volunteers paint school halls with zero-VOC antibacterial paint to support student health.',
    content: 'Under our "Coloring Tomorrow with Innovation" corporate social responsibility pillar, Sparco Paints volunteers and paint crews completed the revitalisation of 50 local elementary schools. By utilizing our zero-VOC, antibacterial Sparco Royale emulsion, we ensure that classroom environments are bright, inviting, and highly sanitized, protecting young learners against surface pathogens.',
    date: 'April 10, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
    author: 'Sarah Jenkins, Corporate Relations'
  }
];

export const projectCasesList: ProjectCase[] = [
  {
    id: 'p-case-1',
    title: 'Lahore Financial District Center',
    category: 'Commercial',
    description: 'We coated 240,000 sq.ft of facade with Sparco WeatherGuard Max, resisting aggressive urban dust, monsoon rains, and intense heat.',
    beforeImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80', // Glass/concrete structure
    afterImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80', // Brighter skyscraper facade
    location: 'Lahore, Pakistan',
    year: '2025'
  },
  {
    id: 'p-case-2',
    title: 'Clifton Beachside Premium Residency',
    category: 'Residential',
    description: 'Applied full interior Sparco Royale luxury coatings with an anti-stain matte seal for high-wear coastal villas.',
    beforeImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    location: 'Karachi, Pakistan',
    year: '2024'
  }
];

export const jobOpeningsList: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Polymer Chemist',
    category: 'R&D',
    location: 'Lahore central QC & Chemistry Lab',
    type: 'Full-time',
    description: 'Formulate next-generation bio-based waterborne coatings, improve cross-linking performance, and lead VOC compliance testing.',
    requirements: [
      'PhD or Masters in Polymer Chemistry / Chemical Engineering',
      '5+ years experience in paint formulation R&D',
      'Knowledge of pigment dispersants and silicone acrylics'
    ]
  },
  {
    id: 'job-2',
    title: 'Enterprise ERP Implementation Lead',
    category: 'IT',
    location: 'Head Office, Lahore (Hybrid)',
    type: 'Full-time',
    description: 'Drive the deployment and sync of our distributor orders, shipping routes, and warehouse stock inside our enterprise ERP system.',
    requirements: [
      'Bachelors in Computer Science or Supply Chain Management',
      'Extensive experience with ERP Logistics / SD module',
      'Superb project management skills'
    ]
  },
  {
    id: 'job-3',
    title: 'Regional Dealer Relationship Executive',
    category: 'Sales',
    location: 'Sindh & Balochistan Territory (Karachi Office)',
    type: 'Full-time',
    description: 'Maintain and scale relations with our authorized hardware and dealer channels, organize marketing pop-ups, and hit territory goals.',
    requirements: [
      '3+ years in B2B building material sales',
      'Strong communication and CRM proficiency',
      'Willingness to travel 40% of the time'
    ]
  }
];
