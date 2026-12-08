export type PartCategory =
  | 'All'
  | 'Doors & Lanai'
  | 'Windows'
  | 'Patio & Chairs'
  | 'Casegoods';

export type MaterialType = 'Aircraft-Grade ASA' | 'PETG' | 'Flexible TPU' | 'ASA / PETG / TPU';

export interface PartSpecItem {
  id: string;
  sku: string;
  name: string;
  shortTitle: string;
  category: Exclude<PartCategory, 'All'>;
  material: MaterialType;
  materialDetail: string;
  headlineSpec: string;
  description: string;
  unitPrice: number;
  bulkPackQty: number;
  bulkPackPrice: number;
  dimensions: string;
  fastenerSpec: string;
  fitsCommonly: string[];
  colorOptions: string[];
  diagramType:
    | 'window-clips'
    | 'door-bumper'
    | 'umbrella-ring'
    | 'corner-key-l'
    | 'corner-key-stepped'
    | 'drawer-stop'
    | 'chair-glide';
  loadProfile: string;
}

export const PARTS_CATALOG: PartSpecItem[] = [
  {
    id: 'window-screen-clips',
    sku: 'MH-WSC-101',
    name: 'Universal Window Screen Clips + Spacers',
    shortTitle: 'Window Screen Clips + Spacers',
    category: 'Windows',
    material: 'Aircraft-Grade ASA',
    materialDetail: 'Aircraft-Grade ASA (PLA fit-prototyped)',
    headlineSpec: 'Secures bug screens. Solid concentric walls help prevent screw-hole cracking.',
    description:
      'Replacement turn-clips and stacked spacers for aluminum and vinyl window bug screens. Custom spacer thicknesses can be matched to your frame depth during prototyping.',
    unitPrice: 2.25,
    bulkPackQty: 25,
    bulkPackPrice: 42.0,
    dimensions: 'Sized to match your window screen frame and offset depth',
    fastenerSpec: 'Bored for your existing screen clip screw',
    fitsCommonly: [
      'Jalousie and louver window frames',
      'Aluminum sliding window bug screens',
      'Recessed condo screen channels',
    ],
    colorOptions: ['Black', 'Red'],
    diagramType: 'window-clips',
    loadProfile: 'Solid concentric walls around fastener bore',
  },
  {
    id: 'lanai-door-bumpers',
    sku: 'MH-LDB-204',
    name: 'Lanai Sliding Door Track Bumpers',
    shortTitle: 'Lanai Sliding Door Bumpers',
    category: 'Doors & Lanai',
    material: 'Flexible TPU',
    materialDetail: 'Flexible TPU',
    headlineSpec: 'Flexible TPU cushions heavy sliding glass door impacts.',
    description:
      'Replaces worn or dry-rotted OEM rubber stops inside lanai sliding door tracks. Printed in flexible TPU so it absorbs door slams without crumbling.',
    unitPrice: 4.5,
    bulkPackQty: 20,
    bulkPackPrice: 74.0,
    dimensions: 'Matched to your sliding door track width and stop height',
    fastenerSpec: 'Countersunk bore matched to your existing track screw',
    fitsCommonly: [
      'Heavy oceanfront sliding glass doors',
      'Condo lanai aluminum and vinyl sliders',
      'Pocket sliding door tracks',
    ],
    colorOptions: ['Black', 'Yellow'],
    diagramType: 'door-bumper',
    loadProfile: 'Flexible TPU compression cushion',
  },
  {
    id: 'patio-umbrella-rings',
    sku: 'MH-UHR-302',
    name: 'Patio Table Umbrella Hole Rings & Caps',
    shortTitle: 'Umbrella Hole Rings & Caps',
    category: 'Patio & Chairs',
    material: 'Aircraft-Grade ASA',
    materialDetail: 'Aircraft-Grade ASA',
    headlineSpec: 'Reduces pole rattle and protects glass tables. Solid ASA holds up outdoors.',
    description:
      'Two-piece ring and flush center cap for lanai and pool-deck patio tables. Helps steady umbrella poles in tradewinds and protects table cutouts from metal-on-glass contact.',
    unitPrice: 6.5,
    bulkPackQty: 10,
    bulkPackPrice: 55.0,
    dimensions: 'Sized to match your patio table cutout and umbrella pole diameter',
    fastenerSpec: 'Press-fit tabbed ring for glass, aluminum, or wood tables',
    fitsCommonly: [
      'Glass lanai dining tables',
      'Powder-coated aluminum pool tables',
      'Outdoor wood and resin patio tables',
    ],
    colorOptions: ['Black', 'Red'],
    diagramType: 'umbrella-ring',
    loadProfile: 'Press-fit tabbed collar in weather-resistant ASA',
  },
  {
    id: 'screen-door-corner-keys',
    sku: 'MH-DCK-405',
    name: 'Lanai Screen Door Corner Keys',
    shortTitle: 'Lanai Screen Door Corner Keys',
    category: 'Doors & Lanai',
    material: 'Aircraft-Grade ASA',
    materialDetail: 'Aircraft-Grade ASA',
    headlineSpec: 'Hidden internal corner reinforcement built for compression loads.',
    description:
      'Internal L-bracket and stepped corner keys for extruded aluminum lanai screen doors. Custom-matched to your existing door extrusion profile when factory corners are discontinued.',
    unitPrice: 3.75,
    bulkPackQty: 20,
    bulkPackPrice: 62.0,
    dimensions: 'Standard L and stepped profiles matched to your door extrusion',
    fastenerSpec: 'Press-fit internal channel with optional retaining screw',
    fitsCommonly: [
      'Extruded aluminum screen doors',
      'Condo lanai sliding screen frames',
      'Older HOA screen doors with discontinued hardware',
    ],
    colorOptions: ['Black', 'Red'],
    diagramType: 'corner-key-stepped',
    loadProfile: 'Internal compression reinforcement',
  },
  {
    id: 'patio-chair-glides',
    sku: 'MH-PCG-608',
    name: 'Pool Chaise & Patio Chair Rail Glides & Caps',
    shortTitle: 'Patio Chair Glides & Tube Caps',
    category: 'Patio & Chairs',
    material: 'ASA / PETG / TPU',
    materialDetail: 'Aircraft-Grade ASA, PETG & TPU',
    headlineSpec: 'Replaces missing chair feet and tube caps to protect tile and deck surfaces.',
    description:
      'Replacement foot glides, round or oval tube end inserts, and sling-rail retainer clips for commercial pool loungers and patio chairs. Matched to your chair frame on-site or from a sample.',
    unitPrice: 2.75,
    bulkPackQty: 40,
    bulkPackPrice: 88.0,
    dimensions: 'Matched to round, square, or oval chair tubing',
    fastenerSpec: 'Ribbed press-fit insert or snap-on rail glide',
    fitsCommonly: [
      'Commercial pool chaise loungers',
      'Sling-back patio dining chairs',
      'Extruded aluminum balcony chairs and stools',
    ],
    colorOptions: ['Black', 'Red', 'Blue', 'Yellow'],
    diagramType: 'chair-glide',
    loadProfile: 'Ribbed press-fit and abrasion-resistant wear face',
  },
  {
    id: 'drawer-track-stops',
    sku: 'MH-DTS-501',
    name: 'Dresser & Nightstand Drawer Track Stops',
    shortTitle: 'Drawer Track Stops',
    category: 'Casegoods',
    material: 'PETG',
    materialDetail: 'Solid PETG',
    headlineSpec: 'Simple positive-stop block keeps drawers from pulling out past the track.',
    description:
      'Replacement stop block for hotel dressers, nightstands, and condo cabinets. Keeps loaded drawers from being pulled all the way out of wood or metal tracks.',
    unitPrice: 2.5,
    bulkPackQty: 25,
    bulkPackPrice: 48.0,
    dimensions: 'Sized to drawer clearance and rail profile',
    fastenerSpec: 'Dual mounting holes sized for your cabinet screws',
    fitsCommonly: [
      'Resort bedroom dressers and nightstands',
      'Condo kitchen and bathroom drawers',
      'Custom built-in cabinetry',
    ],
    colorOptions: ['Black', 'Blue'],
    diagramType: 'drawer-stop',
    loadProfile: 'Low-friction stop face with two-axis mounting holes',
  },
];

export interface ComparisonRow {
  metric: string;
  mainlandOem: string;
  mauiSupply: string;
}

export const PROCUREMENT_COMPARISON: ComparisonRow[] = [
  {
    metric: 'Turnaround & Fulfillment',
    mainlandOem: 'Long shipping transit and vendor backorders',
    mauiSupply: 'Delivery or Wailuku area pickup negotiable',
  },
  {
    metric: 'Small-Part Shipping',
    mainlandOem: 'High parcel freight or minimum order fees for a $3 part',
    mauiSupply: 'Local Maui delivery/pickup negotiable · USPS Flat-Rate inter-island',
  },
  {
    metric: 'Prototyping & Material Spec',
    mainlandOem: 'Thin factory plastic turns brittle in sun and salt air',
    mauiSupply: 'Prototyped in PLA; printed in aircraft-grade ASA, PETG & TPU',
  },
  {
    metric: 'Custom Parts Matching',
    mainlandOem: 'Discontinued clip often forces replacing the whole door or chair',
    mauiSupply: 'Free 15-min remote consult · Free on-site consult for bulk orders',
  },
  {
    metric: 'Ordering',
    mainlandOem: 'Account portals and backordered SKUs',
    mauiSupply: 'Direct text or email with bulk pack pricing',
  },
];

export interface FixtureCostRow {
  fixture: string;
  commonFailure: string;
  newFixtureRange: string;
  partReplacement: string;
}

export const FIXTURE_COST_COMPARISON: FixtureCostRow[] = [
  {
    fixture: 'Lanai Screen Door',
    commonFailure: 'Cracked corner keys or missing door bumper',
    newFixtureRange: '$180 to $450+ (plus Maui freight and install)',
    partReplacement: '$3.75 to $4.50 per part (MH-DCK-405 / MH-LDB-204)',
  },
  {
    fixture: 'Window Screen Assembly',
    commonFailure: 'Snapped turn-clips or missing spacer offsets',
    newFixtureRange: '$65 to $220+ for new framed screen or sash hardware',
    partReplacement: '$2.25 per clip set ($42.00 per 25-pack, MH-WSC-101)',
  },
  {
    fixture: 'Pool Chaise or Patio Chair',
    commonFailure: 'Missing tube end caps, glides, or rail clips',
    newFixtureRange: '$140 to $500+ per commercial patio chair or lounger',
    partReplacement: '$2.75 per glide/cap ($88.00 per 40-pack, MH-PCG-608)',
  },
  {
    fixture: 'Patio Table (Glass / Metal)',
    commonFailure: 'Cracked umbrella hole ring or missing center cap',
    newFixtureRange: '$160 to $400+ for replacement patio table',
    partReplacement: '$6.50 per ring & cap set ($55.00 per 10-set, MH-UHR-302)',
  },
  {
    fixture: 'Dresser or Nightstand',
    commonFailure: 'Broken plastic drawer track stop block',
    newFixtureRange: '$120 to $350+ for drawer rebuild or unit swap',
    partReplacement: '$2.50 per stop ($48.00 per 25-pack, MH-DTS-501)',
  },
];

export interface ServiceCorridor {
  region: string;
  towns: string;
  fulfillment: string;
}

export const HAWAII_SERVICE_CORRIDORS: ServiceCorridor[] = [
  {
    region: 'Central Maui (Wailuku Area)',
    towns: 'Wailuku, Kahului, Maalaea, Central Maui',
    fulfillment: 'Delivery or pickup negotiable',
  },
  {
    region: 'South Maui Resorts & AOAOs',
    towns: 'Kihei, Wailea, Makena',
    fulfillment: 'Delivery or pickup negotiable',
  },
  {
    region: 'West Maui Hospitality Corridor',
    towns: 'Lahaina, Kaanapali, Honokowai, Kahana, Napili, Kapalua',
    fulfillment: 'Delivery or pickup negotiable',
  },
  {
    region: 'Upcountry & North Shore',
    towns: 'Paia, Haiku, Makawao, Pukalani, Kula',
    fulfillment: 'Delivery or pickup negotiable · USPS local mail',
  },
  {
    region: 'Neighbor Islands (Statewide)',
    towns: 'Oahu (Waikiki, Ko Olina), Kauai (Poipu, Princeville), Hawaii Island (Kona, Waikoloa, Hilo), Lanai, Molokai',
    fulfillment: 'USPS Priority Flat-Rate from Maui',
  },
];
