/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, ColorShade, Dealer, BlogPost, ProjectCase, JobOpening } from '../types';

export const productsList: Product[] = [
  {
    id: 'sparktich-all-rounder',
    name: 'Sparktich All Rounder Matt Emulsion',
    category: 'Interior Paints',
    tagline: 'Pakistan\'s favorite multi-surface wall finish',
    description: 'Sparktich All Rounder is a premium quality, highly durable, water-based emulsion paint suitable for all interior plaster, concrete, brickwork, and gypsum wallboards. Dries to an elegant flat matt finish that hides surface imperfections beautifully while offering superb stain washability.',
    features: [
      'Superior coverage & opacity to hide surface defects',
      'High scrub resistance with long-lasting color retention',
      'Velvety smooth flat matt texture',
      'Breathable, lead-free, and low-VOC paint film'
    ],
    benefits: [
      'Masks plaster cracks and wall waviness perfectly',
      'Highly washable with a soft damp sponge and soapy water',
      'Environmentally friendly formulation for safe indoor spaces',
      'High-yield economical coverage minimizes project cost'
    ],
    applications: [
      'Living Rooms',
      'High-Traffic Corridors',
      'School Classrooms',
      'Commercial Offices',
      'Dining Areas'
    ],
    surfacePrep: 'Ensure the surface is fully cured, clean, dry, and free of efflorescence. Fill cracks and plaster waves with Sparktich Acrylic Wall Putty. Apply one coat of Sparktich Interior Sealer before applying 2-3 coats of Sparktich All Rounder.',
    coverage: '135-150 sq.ft per litre for 2 coats',
    dryingTime: 'Touch dry in 30 mins; recoat after 3-4 hours',
    sizes: ['1L', '4L', '16L'],
    colors: ['#F9F6F0 (Alabaster White)', '#F1E9D2 (Warm Cream)', '#DFD3C3 (Soft Beige)', '#E3F2FD (Sky Breeze)', '#FFF3E0 (Cream Souffle)'],
    recommendedPrimer: 'Sparktich Acrylic Wall Sealer / Primer',
    tdsUrl: '/downloads/TDS_All_Rounder.pdf',
    sdsUrl: '/downloads/SDS_All_Rounder.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 12.5
  },
  {
    id: 'sparktich-weather-shield',
    name: 'Sparktich Weather Shield Protection',
    category: 'Exterior Paints',
    tagline: 'Advanced silicone-acrylic protection for extreme climates',
    description: 'Our ultimate exterior defense paint, formulated with premium cross-linking acrylic silicone polymers and UV-blocking pigments. Rebuffs extreme summer temperatures and intense heat, resisting chalking, peeling, and monsoon dampness while remaining self-cleaning against urban soot and dust.',
    features: [
      'UV-resistant color-lock tech prevents fading',
      'Micro-crack bridging elastomeric flexibility up to 1.5mm',
      'Excellent water repellency prevents structural dampness',
      'Dirt pick-up resistance (DPUR) keeping exterior walls clean'
    ],
    benefits: [
      'Stops moisture ingress and exterior facade peeling',
      'Keeps your outer walls looking freshly painted for over 8 years',
      'Fights off persistent algae, moss, and mildew growth',
      'Reflects hot solar radiation to reduce indoor building temperature'
    ],
    applications: [
      'Residential Exterior Facades',
      'Commercial Plazas & High-Rises',
      'Boundary Walls',
      'Coastal Structures'
    ],
    surfacePrep: 'Thoroughly wash the wall to remove moss, dirt, and loose material. Seal external structural cracks with Sparktich Exterior Putty. Apply 1 coat of Sparktich Exterior Sealer, then apply 2-3 coats of Sparktich Weather Shield.',
    coverage: '60-75 sq.ft per litre for 2 coats',
    dryingTime: 'Touch dry in 45 mins; recoat after 4-5 hours',
    sizes: ['4L', '16L'],
    colors: ['#ECEFF1 (Slate Cloud)', '#EFEBE9 (Stone Cream)', '#CFD8DC (Slate Ash)', '#FFF8E1 (Sahara Gold)'],
    recommendedPrimer: 'Sparktich Premium Exterior Primer Sealer',
    tdsUrl: '/downloads/TDS_Weather_Shield.pdf',
    sdsUrl: '/downloads/SDS_Weather_Shield.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 18.0
  },
  {
    id: 'sparktich-royale-luxury',
    name: 'Sparktich Royale Silk Plastic Emulsion',
    category: 'Interior Paints',
    tagline: 'Premium high-washability silk-smooth finish',
    description: 'Our premier interior topcoat that delivers a highly washable, velvet-smooth semi-sheen finish. Formulated with high-grade vinyl-acrylic resins and high-grade titanium dioxide to give maximum opacity, light reflectance, and premium elegant feel.',
    features: [
      'Teflon® Stain Barrier for supreme scrub washability',
      'Velvety silk semi-sheen finish',
      'Anti-bacterial and anti-fungal hygiene guard',
      'Zero-VOC eco-certified formula'
    ],
    benefits: [
      'Crayon, food, and juice stains wash off effortlessly',
      'Provides a bright, luxury reflective light glow',
      'Excellent indoor air quality with virtually zero smell',
      'Outstanding lifespan of up to 12 years'
    ],
    applications: [
      'Luxury Living Rooms',
      'Master Bedrooms',
      'Hotel Guest Rooms',
      'Executive Boardrooms'
    ],
    surfacePrep: 'Sand down plaster. Apply 1 coat of Sparktich Interior Primer, fill voids using Sparktich Acrylic Putty, then apply 2-3 coats of Sparktich Royale Silk Emulsion.',
    coverage: '140-160 sq.ft per litre for 2 coats',
    dryingTime: 'Touch dry in 20-30 mins; recoat after 4 hours',
    sizes: ['1L', '4L', '16L'],
    colors: ['#F9F6F0 (Alabaster White)', '#FCE4EC (Baby Cotton)', '#E0F2F1 (Mint Breeze)', '#F3E5F5 (Lilac Whisper)', '#FFF3E0 (Cream Souffle)'],
    recommendedPrimer: 'Sparktich Acrylic Interior Primer Sealer',
    tdsUrl: '/downloads/TDS_Royale_Luxury.pdf',
    sdsUrl: '/downloads/SDS_Royale_Luxury.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 16.5
  },
  {
    id: 'sparktich-synthetic-enamel',
    name: 'Sparktich Super Gloss Synthetic Enamel',
    category: 'Wood Finishes',
    tagline: 'Mirror-like high gloss protection for wood & metal',
    description: 'A premium alkyd-resin based oil paint offering exceptional weather resistance, high gloss retention, and high impact protection. It forms a tough, flexible film that adheres perfectly to interior and exterior timber, mild steel, and wrought iron structures.',
    features: [
      'High-gloss mirror reflective topcoat',
      'Outstanding scratch and impact resistance',
      'Rust-preventative film structure',
      'Excellent flow and leveling for smooth application'
    ],
    benefits: [
      'Extremely easy to clean and wipe down',
      'Stops rust from compromising steel gates and window grilles',
      'Withstands heavy environmental wear without peeling',
      'Brilliant long-lasting shine that does not turn yellow'
    ],
    applications: [
      'Main Wood/Metal Gates',
      'Wooden Doors & Frames',
      'Wrought Iron Railings',
      'Kitchen Cabinets & Furniture'
    ],
    surfacePrep: 'Ensure substrate is dry and completely free of rust or grease. Apply Red Oxide Primer on iron, or Sparktich Wood Sanding Sealer on wood. Apply 2 coats of Synthetic Enamel.',
    coverage: '110-130 sq.ft per litre per coat',
    dryingTime: 'Touch dry in 4-6 hours; hard dry in 16 hours',
    sizes: ['0.9L', '3.6L'],
    colors: ['#00000000 (Pure White Gloss)', '#3E2723 (Deep Rosewood Gloss)', '#1565C0 (Signal Royal Blue)', '#2E7D32 (Safety Forest Green)'],
    recommendedPrimer: 'Sparktich Red Oxide Primer / Wood Sanding Sealer',
    tdsUrl: '/downloads/TDS_Synthetic_Enamel.pdf',
    sdsUrl: '/downloads/SDS_Synthetic_Enamel.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 14.5
  },
  {
    id: 'sparktich-wall-putty',
    name: 'Sparktich Acrylic Wall Putty',
    category: 'Interior Paints',
    tagline: 'Perfect smoothness for professional topcoat adhesion',
    description: 'A premium ready-to-use acrylic-based filler specially formulated for interior surface leveling, filling plaster cracks, joints, and pinholes. It offers outstanding binding strength, easy sandability, and provides an ultra-smooth, high-absorbency canvas for emulsions.',
    features: [
      'Superb filling and crack-covering capacity',
      'Excellent raw adhesion to concrete and gypsum',
      'Ultra-easy sanding profile',
      'Fast-drying and shrink-resistant'
    ],
    benefits: [
      'Reduces the consumption of expensive topcoat paint',
      'Eliminates surface waves and masonry texture lines',
      'Dries hard and does not chalk or peel',
      'Perfect basis for achieving premium flat finishes'
    ],
    applications: [
      'New Plaster Walls',
      'Ceiling Board Joint Filling',
      'Repairing Minor Dents and Cracks',
      'Commercial Pre-Paint Undercoating'
    ],
    surfacePrep: 'Clean surface of dust and grease. Apply 1 coat of Sparktich Primer before Putty. Putty is applied with a trowel or putty knife in 2-3 thin cross-passes. Let dry 4 hours before sanding.',
    coverage: '20-25 sq.ft per kg for a standard 2-coat build',
    dryingTime: 'Touch dry in 30 mins; ready to sand after 4 hours',
    sizes: ['5kg', '20kg'],
    colors: ['#FFFFFF (Pure White)'],
    recommendedPrimer: 'Sparktich Acrylic Wall Sealer',
    tdsUrl: '/downloads/TDS_Wall_Putty.pdf',
    sdsUrl: '/downloads/SDS_Wall_Putty.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 4.5
  },
  {
    id: 'sparktich-aquashield-rubber',
    name: 'Sparktich AquaShield Elastomeric Waterproofing',
    category: 'Waterproofing',
    tagline: '400% stretch seamless liquid rubber waterproofing',
    description: 'A state-of-the-art synthetic rubber waterproofing coating engineered with high elastomeric acrylics. It seals flat roofs, terraces, basements, and wet room floor areas against heavy rainwater ponding and seepage, flexing with thermal shifts.',
    features: [
      'Stretches up to 400% without cracking',
      'Forms a completely continuous, joint-free rubber sheet',
      'High solar reflectance (SRI > 105) lowers building heat',
      'Strongly repels mold and dampness'
    ],
    benefits: [
      'Stops wall and ceiling seepage immediately',
      'Cuts down air conditioning energy costs',
      'Bridges hairline concrete cracks and moves with building settlement',
      'Safe, non-toxic, and simple cold brush application'
    ],
    applications: [
      'Flat RCC Roofs & Terraces',
      'Basement Retaining Walls',
      'Bathroom and Kitchen Wet Floors',
      'Roof Gutters & Water Storage Basins'
    ],
    surfacePrep: 'Remove loose mortar, grease, and gravel. Seal major cracks using Sparktich PU sealant. Prime with 1 diluted coat (1 part water, 1 part paint) followed by 2 neat cross-coats.',
    coverage: '12-15 sq.ft per litre for full 3-coat build',
    dryingTime: 'Touch dry in 1.5 hours; allow 6-8 hours between coats',
    sizes: ['4L', '16L'],
    colors: ['#FFFFFF (Titanium White)', '#B0BEC5 (Cool Slate Gray)'],
    recommendedPrimer: 'Self-priming (diluted 1:1 with clean water)',
    tdsUrl: '/downloads/TDS_AquaShield.pdf',
    sdsUrl: '/downloads/SDS_AquaShield.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 21.0
  },
  {
    id: 'sparktich-epoxy-floor',
    name: 'Sparktich PolyShield Industrial Floor Epoxy',
    category: 'Floor Coatings',
    tagline: 'High-durability solvent-free epoxy floor armor',
    description: 'A premium two-component industrial resin coating designed for heavy vehicular loading, aggressive chemical spillage, and high-wear abrasion. Provides a glossy, seamless, food-grade sanitary surface.',
    features: [
      '100% solids, high-build solvent-free chemistry',
      'Seamless layout blocks dirt and fluid penetration',
      'Absolute resistance to oils, hydraulic fluids, and mild acids',
      'Provides a high-gloss safety slip-resistant finish'
    ],
    benefits: [
      'Resists intense forklift and delivery truck wheel traffic',
      'Extremely easy to wash, sanitize, and sterilize',
      'Blocks dust generation from underlying concrete decay',
      'Meets strict international HACCP food-grade safety standards'
    ],
    applications: [
      'Factory Production Floors',
      'Logistics Warehouses & Depots',
      'Chemical & Pharmaceutical Laboratories',
      'Commercial Parking Garages'
    ],
    surfacePrep: 'Diamond-grind concrete to a profile of CSP 2-3. Concrete moisture must be < 4%. Apply Sparktich Epoxy Penetrating Primer, followed by 2 coats of PolyShield.',
    coverage: '75-90 sq.ft per litre for standard build',
    dryingTime: 'Light foot traffic in 24 hours; full heavy vehicular cure in 7 days',
    sizes: ['5L Kit', '20L Kit'],
    colors: ['#78909C (Industrial Slate Gray)', '#2E7D32 (Safety Forest Green)', '#1565C0 (Safety Blue)'],
    recommendedPrimer: 'Sparktich Epoxy Penetrating Primer',
    tdsUrl: '/downloads/TDS_Epoxy_Floor.pdf',
    sdsUrl: '/downloads/SDS_Epoxy_Floor.pdf',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    pricePerLiter: 28.0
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
    { hex: '#0A3D91', name: 'Sparktich Royal Blue', code: 'SP-BLU-01', family: 'Blue', isTrending: true },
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
    { hex: '#FF7A00', name: 'Sparktich Accent Orange', code: 'SP-ORG-01', family: 'Orange', isTrending: true },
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
    name: 'Lahore Corporate Showroom & Head Office',
    city: 'Lahore',
    state: 'Punjab',
    address: '28-Km Main Ferozepur Road, Kahna Nau, Lahore, Pakistan',
    phone: '+92 (42) 35950151-5',
    email: 'info@sparktich.com',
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
    email: 'karachi.sales@sparktich.com',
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
    email: 'islamabad@sparktich.com',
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
    email: 'faisalabad@sparktich.com',
    lat: 31.4187,
    lng: 73.1188,
    isAuthorized: true
  }
];
export const blogPostsList: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Sparktich Unveils Next-Gen Cool Roof Coatings to Fight Heat Island Effects',
    category: 'Product Launch',
    summary: 'Our engineering lab launches AquaShield SRI+, reflecting 93% of solar rays to cool interiors up to 6°C.',
    content: 'Urban heat islands are raising municipal temperatures worldwide. Today, Sparktich Paints launches its flagship green roof initiative featuring AquaShield SRI+. Engineered with hollow ceramic microspheres, the coating bounces infrared radiation away from standard concrete roofs. Corporate and commercial trials show immediate 15% drops in building cooling expenditures, contributing to municipal sustainability goals.',
    date: 'June 18, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    author: 'Dr. Evelyn Vance, Head of R&D'
  },
  {
    id: 'post-2',
    title: 'The Art of Palette Matching: 2026 Color Directions for Modern Spaces',
    category: 'Blog',
    summary: 'From Royal Blues to serene Alabaster White: discover the balance of accent and structural neutral shades.',
    content: 'Residential architecture is drifting back to organic wellness tones. In this study, our Sparktich Color Lab explores the interplay of primary Royal Blue accents against warm bone neutrals like Alabaster White. We review light reflectance values (LRV) and explain how color therapy can improve work-from-home productiveness and enhance relaxation in domestic living spaces.',
    date: 'May 24, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    author: 'Julian Thorne, Senior Interior Architect'
  },
  {
    id: 'post-3',
    title: 'CSR Update: Painting Dreams for 50 Community Schools with Anti-Microbial Formulations',
    category: 'CSR',
    summary: 'Sparktich volunteers paint school halls with zero-VOC antibacterial paint to support student health.',
    content: 'Under our "Coloring Tomorrow with Innovation" corporate social responsibility pillar, Sparktich Paints volunteers and paint crews completed the revitalisation of 50 local elementary schools. By utilising our zero-VOC, antibacterial Sparktich Royale emulsion, we ensure that classroom environments are bright, inviting, and highly sanitized, protecting young learners against surface pathogens.',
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
    description: 'We coated 240,000 sq.ft of facade with Sparktich WeatherGuard Max, resisting aggressive urban dust, monsoon rains, and intense heat.',
    beforeImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80', // Glass/concrete structure
    afterImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80', // Brighter skyscraper facade
    location: 'Lahore, Pakistan',
    year: '2025'
  },
  {
    id: 'p-case-2',
    title: 'Clifton Beachside Premium Residency',
    category: 'Residential',
    description: 'Applied full interior Sparktich Royale luxury coatings with an anti-stain matte seal for high-wear coastal villas.',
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
