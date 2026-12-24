export type ProductCategory = 'yardage-motif' | 'yardage-non-motif' | 'samples';

export type MotifVisualType =
  | 'kawung-indigo'
  | 'parang-sogan'
  | 'botanical-indigo'
  | 'solid-tonal-indigo'
  | 'solid-indigo'
  | 'tonal-indigo';

export interface ProductGalleryItem {
  id: string;
  label: string;
  caption: string;
  type: 'photo' | 'svg-repeat' | 'svg-closeup';
  url?: string;
  alt?: string;
  motif?: MotifVisualType;
  palette?: [string, string, string];
  cinematic?: boolean;
}

export interface ProductSubStyle {
  name: string;
  localTerm: string;
  description: string;
  referenceGsm: string;
  exampleBuyerName: string;
  motifVisual: MotifVisualType;
  paletteHexes: [string, string, string];
}

export interface PutUpOption {
  id: 'yard' | 'roll-22';
  label: string;
  unitLabel: string;
  yardsPerUnit: number;
  priceUsd: number;
  note: string;
}

export interface Product {
  code: string;
  slug: string;
  name: string;
  shortName: string;
  localLabel: string;
  category: ProductCategory;
  categoryLabel: string;
  badge: string;
  popularity: number;
  application: string;
  priceUsd: number;
  priceUnit: string;
  priceByInquiry?: boolean;
  rollYards: number;
  pricePerRollUsd: number;
  rollLengthNote: string;
  composition: string;
  technique: string;
  widthSpec: string;
  widthCmApprox: string;
  referenceGsm: string;
  typicalUse: string;
  exampleBuyerNames: string[];
  summary: string;
  persuasiveDescription: string;
  buyerConfirmationNote: string;
  variants: string[];
  putUpOptions: PutUpOption[];
  sampleOptions: ('Swatches' | 'Fabric Cuts' | 'Ruler-Scale Photo')[];
  featuredOnHome: boolean;
  imageUrl: string;
  imageAlt: string;
  imageLabel: string;
  motifVisual: MotifVisualType;
  paletteHexes: [string, string, string];
  gallery: ProductGalleryItem[];
  frequentlyBoughtCodes: string[];
  subStyles?: ProductSubStyle[];
}

export const IMAGES = {
  heroSoloBatik: '/src/assets/images/hero_solo_batik_1796961667758.jpg',
  aboutStamping: '/src/assets/images/about_batik_stamping_1796961669912.jpg',
  quiltingYardage: '/src/assets/images/quilting_yardage_indigo_1796961670902.jpg',
  shirtLongyi: '/src/assets/images/shirt_fabric_longyi_1796961672616.jpg',
  workshopStampingReal: '/assets/aistudio/Adi2_d2226d93.jpg',
  workshopInspectionReal: '/assets/aistudio/Adi4_0063b6d0.jpg',
  workshopStacksReal: '/assets/aistudio/Adi7_63d4a19c.jpg',
  workshopPackingReal: '/assets/aistudio/Adi3_0ab7cf6d.jpg',
};

export const CATEGORY_FILTERS: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'yardage-motif', label: 'Yardage Motif' },
  { id: 'yardage-non-motif', label: 'Yardage Non-Motif' },
  { id: 'samples', label: 'Samples & Service' },
];

export const YARDAGE_REFERENCE_NOTES = {
  conversionLine:
    '1 yard = 91.44 cm fabric length. Width is listed separately — e.g., 2 yards × 44 in width equals approximately 183 × 112 cm.',
  rollLengthLine:
    'Up to 22 continuous yards per roll (≈ 20.12 meters) when requested in a single uncut length.',
  pricingDisclaimer:
    'Indicative FCA Indonesia, before packaging, shipping, export documentation, and applicable transaction fees.',
  swatchGuidance:
    'For patterned motifs such as Kawung or Parang, request swatch photography with a ruler scale to confirm motif repeat size before placing quilt block orders.',
};

// Focused exclusively on our two core wholesale yardage lines (Yardage Motif & Yardage Non-Motif)
// plus the physical Swatch & Sample Pack evaluation service.
// Buyer-facing selling prices only — zero internal costs, margins, or confidential buyer records.
export const PRODUCTS: Product[] = [
  {
    code: 'Y01-KWG',
    slug: 'yardage-motif-kawung-indigo',
    name: 'Hand-Stamped Solo Batik – Kawung Indigo',
    shortName: 'Kawung Indigo',
    localLabel: 'Yardage Motif',
    category: 'yardage-motif',
    categoryLabel: 'Yardage Motif',
    badge: 'Best Seller',
    popularity: 100,
    application: 'Quilting Blocks, Accents & Borders',
    priceUsd: 2.35,
    priceUnit: 'yard',
    rollYards: 22,
    pricePerRollUsd: 51.7,
    rollLengthNote: 'Up to 22 continuous yards per roll (≈ 20.12 m)',
    composition: '100% cotton (combed cotton option available)',
    technique: 'Hand-stamped wax-resist (Batik Cap)',
    widthSpec: '44 in',
    widthCmApprox: '≈ 112 cm',
    referenceGsm: '≈ 105 GSM (subject to sample measurement)',
    typicalUse: 'Primary quilt blocks, geometric borders, accents, and patterned backings',
    exampleBuyerNames: ['Hand-Stamped Solo Batik Fabric by the Yard – Kawung Indigo'],
    summary:
      'Classic intersecting oval Kawung geometry stamped by hand in deep indigo and warm Solo tones. Reliable 44-inch width for crisp quilt cutting.',
    persuasiveDescription:
      'Crafted in our Solo Baru workshop using traditional copper Batik Cap stamps, Kawung Indigo delivers crisp geometric structure paired with subtle artisanal dye variation. At 44 in (≈ 112 cm) usable width and ≈ 105 GSM reference weight, it cuts cleanly for quilt blocks, feature borders, and heirloom home textiles. Order by the yard for sampling or reserve continuous 22-yard uncut rolls for wholesale stock consistency.',
    buyerConfirmationNote:
      'Confirm actual usable width, GSM, and continuous-cut roll length prior to order confirmation. Request ruler-scale swatch photos to verify Kawung repeat size before bulk cutting.',
    variants: ['Deep Indigo', 'Indigo & Sogan', 'Slate Cream'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'By the Yard',
        unitLabel: 'yard',
        yardsPerUnit: 1,
        priceUsd: 2.35,
        note: 'Flexible length cut for sampling or small runs',
      },
      {
        id: 'roll-22',
        label: '22-Yd Continuous Roll',
        unitLabel: 'roll',
        yardsPerUnit: 22,
        priceUsd: 51.7,
        note: 'Single uncut roll (≈ 20.12 m) for wholesale stock',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts', 'Ruler-Scale Photo'],
    featuredOnHome: true,
    imageUrl: IMAGES.shirtLongyi,
    imageAlt:
      'Hand-stamped patterned cotton batik fabric showing classic Kawung geometric motif in indigo and sogan brown',
    imageLabel: 'Studio sample',
    motifVisual: 'kawung-indigo',
    paletteHexes: ['#263750', '#AC5738', '#D9CEBD'],
    gallery: [
      {
        id: 'photo-main',
        label: 'Studio',
        caption: 'Kawung Indigo sample fabric photography in warm daylight',
        type: 'photo',
        url: IMAGES.shirtLongyi,
        alt: 'Hand-stamped Kawung Indigo cotton batik fabric sample',
      },
      {
        id: 'repeat',
        label: 'Repeat',
        caption: 'Geometric Kawung repeat reference (request ruler photo for exact scale)',
        type: 'svg-repeat',
        motif: 'kawung-indigo',
        palette: ['#263750', '#AC5738', '#D9CEBD'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: '100% cotton weave close-up reference (≈ 105 GSM)',
        type: 'svg-closeup',
        motif: 'kawung-indigo',
        palette: ['#263750', '#AC5738', '#D9CEBD'],
      },
      {
        id: 'workshop',
        label: 'Workshop',
        caption: 'Hand-stamping wax-resist Batik Cap process at our Solo Baru workshop',
        type: 'photo',
        url: IMAGES.workshopStampingReal,
        alt: 'Artisan hand-stamping cotton cloth with hot wax in Solo Baru workshop',
        cinematic: true,
      },
    ],
    frequentlyBoughtCodes: ['Y02-SLD', 'Y02-TNL', 'S01-SWC'],
  },
  {
    code: 'Y01-PRG',
    slug: 'yardage-motif-parang-sogan',
    name: 'Hand-Stamped Solo Batik – Parang Sogan',
    shortName: 'Parang Sogan',
    localLabel: 'Yardage Motif',
    category: 'yardage-motif',
    categoryLabel: 'Yardage Motif',
    badge: 'Signature Motif',
    popularity: 92,
    application: 'Feature Blocks, Sashing & Heritage Quilts',
    priceUsd: 2.35,
    priceUnit: 'yard',
    rollYards: 22,
    pricePerRollUsd: 51.7,
    rollLengthNote: 'Up to 22 continuous yards per roll (≈ 20.12 m)',
    composition: '100% cotton (combed cotton option available)',
    technique: 'Hand-stamped wax-resist (Batik Cap)',
    widthSpec: '44 in',
    widthCmApprox: '≈ 112 cm',
    referenceGsm: '≈ 105 GSM (subject to sample measurement)',
    typicalUse: 'Diagonal focal blocks, heritage quilt borders, and warm earth-toned apparel accents',
    exampleBuyerNames: ['Hand-Stamped Solo Batik Fabric by the Yard – Parang Sogan'],
    summary:
      'Signature diagonal Parang rhythm rendered in warm Solo Sogan brown, copper ochre, and deep indigo accents on 100% breathable cotton.',
    persuasiveDescription:
      'Parang is one of Solo’s most recognizable diagonal heritage motifs, prized by quilters and specialty fabric shops for its movement and visual warmth. Each length is hand-stamped with melted wax before dyeing, producing rich sogan (warm Javanese brown) tones alongside deep indigo contrast. Available by the yard or in uncut 22-yard bolts ready for wholesale export cartons.',
    buyerConfirmationNote:
      'Because Parang runs diagonally, ask our export desk for ruler-scale swatch photos and selvedge orientation checks before finalizing cutting layouts.',
    variants: ['Warm Sogan', 'Sogan & Indigo', 'Copper Earth'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'By the Yard',
        unitLabel: 'yard',
        yardsPerUnit: 1,
        priceUsd: 2.35,
        note: 'Flexible length cut for sampling or small runs',
      },
      {
        id: 'roll-22',
        label: '22-Yd Continuous Roll',
        unitLabel: 'roll',
        yardsPerUnit: 22,
        priceUsd: 51.7,
        note: 'Single uncut roll (≈ 20.12 m) for wholesale stock',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts', 'Ruler-Scale Photo'],
    featuredOnHome: false,
    imageUrl: IMAGES.heroSoloBatik,
    imageAlt:
      'Indigo and warm sogan brown hand-stamped Parang cotton batik fabric from Solo Baru',
    imageLabel: 'Studio sample',
    motifVisual: 'parang-sogan',
    paletteHexes: ['#6E432C', '#AC5738', '#D9CEBD'],
    gallery: [
      {
        id: 'photo-main',
        label: 'Studio',
        caption: 'Indigo and Sogan brown cotton batik showing visible plain weave',
        type: 'photo',
        url: IMAGES.heroSoloBatik,
        alt: 'Parang Sogan cotton batik fabric photographed in warm daylight',
      },
      {
        id: 'repeat',
        label: 'Repeat',
        caption: 'Diagonal Parang repeat reference in Solo Sogan tones',
        type: 'svg-repeat',
        motif: 'parang-sogan',
        palette: ['#6E432C', '#AC5738', '#D9CEBD'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: 'Cotton weave and wax-resist line close-up',
        type: 'svg-closeup',
        motif: 'parang-sogan',
        palette: ['#6E432C', '#AC5738', '#D9CEBD'],
      },
      {
        id: 'workshop',
        label: 'Workshop',
        caption: 'Artisan applying copper Batik Cap stamp in Solo Baru',
        type: 'photo',
        url: IMAGES.aboutStamping,
        alt: 'Artisan applying hot wax with a copper Batik Cap stamp',
      },
    ],
    frequentlyBoughtCodes: ['Y02-SLD', 'Y01-KWG', 'S01-SWC'],
  },
  {
    code: 'Y01-BTL',
    slug: 'yardage-motif-botanical-indigo',
    name: 'Hand-Stamped Solo Batik – Botanical Indigo',
    shortName: 'Botanical Indigo',
    localLabel: 'Yardage Motif',
    category: 'yardage-motif',
    categoryLabel: 'Yardage Motif',
    badge: 'Popular',
    popularity: 86,
    application: 'All-Over Prints, Backing & Accent Cuts',
    priceUsd: 2.35,
    priceUnit: 'yard',
    rollYards: 22,
    pricePerRollUsd: 51.7,
    rollLengthNote: 'Up to 22 continuous yards per roll (≈ 20.12 m)',
    composition: '100% cotton (combed cotton option available)',
    technique: 'Hand-stamped wax-resist (Batik Cap)',
    widthSpec: '44 in',
    widthCmApprox: '≈ 112 cm',
    referenceGsm: '≈ 105 GSM (subject to sample measurement)',
    typicalUse: 'All-over quilt backings, leaf-and-vine blocks, borders, and studio craft assortments',
    exampleBuyerNames: ['Hand-Stamped Solo Batik Fabric by the Yard – Botanical Indigo'],
    summary:
      'Trailing Javanese leaf and vine motif hand-stamped in balanced all-over density. Non-directional feel makes layout cutting fast and economical.',
    persuasiveDescription:
      'Designed to complement geometric motifs like Kawung and Parang, Botanical Indigo gives wholesale buyers an easy-to-cut all-over floral-leaf repeat. Its balanced spacing reduces cutting waste in quilt kits and apparel trims while keeping the tactile depth of genuine hand-stamped wax resist. Supplied in 44 in width with up to 22 continuous yards per roll.',
    buyerConfirmationNote:
      'Dye-lot variation is natural in small-batch hand-dyed batik. Approve physical swatches before locking color assortments across multiple rolls.',
    variants: ['Indigo Leaf', 'Teal Moss', 'Berry Rose'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'By the Yard',
        unitLabel: 'yard',
        yardsPerUnit: 1,
        priceUsd: 2.35,
        note: 'Flexible length cut for sampling or small runs',
      },
      {
        id: 'roll-22',
        label: '22-Yd Continuous Roll',
        unitLabel: 'roll',
        yardsPerUnit: 22,
        priceUsd: 51.7,
        note: 'Single uncut roll (≈ 20.12 m) for wholesale stock',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts', 'Ruler-Scale Photo'],
    featuredOnHome: false,
    imageUrl: IMAGES.workshopStacksReal,
    imageAlt: 'Color-sorted stacks of finished botanical batik cotton fabrics in Solo Baru workshop',
    imageLabel: 'Workshop batch',
    motifVisual: 'botanical-indigo',
    paletteHexes: ['#263750', '#3E6B7E', '#E3D7C3'],
    gallery: [
      {
        id: 'photo-main',
        label: 'Batch',
        caption: 'Color-sorted folded botanical batik stacks ready for QC packing',
        type: 'photo',
        url: IMAGES.workshopStacksReal,
        alt: 'Color-sorted stacks of botanical cotton batik fabric',
        cinematic: true,
      },
      {
        id: 'repeat',
        label: 'Repeat',
        caption: 'Trailing botanical leaf-and-vine all-over repeat preview',
        type: 'svg-repeat',
        motif: 'botanical-indigo',
        palette: ['#263750', '#3E6B7E', '#E3D7C3'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: 'Close-up weave and wax line reference',
        type: 'svg-closeup',
        motif: 'botanical-indigo',
        palette: ['#263750', '#3E6B7E', '#E3D7C3'],
      },
      {
        id: 'inspection',
        label: 'QC Table',
        caption: 'Manual inspection and folding tables in Solo Baru',
        type: 'photo',
        url: IMAGES.workshopInspectionReal,
        alt: 'Workshop team inspecting and folding dyed cotton batik fabric',
        cinematic: true,
      },
    ],
    frequentlyBoughtCodes: ['Y02-TNL', 'Y01-KWG', 'S01-SWC'],
  },
  {
    code: 'Y02-SLD',
    slug: 'yardage-non-motif-solid',
    name: 'Coordinating Solid Cotton Fabric – Polos',
    shortName: 'Solid Cotton (Polos)',
    localLabel: 'Yardage Non-Motif',
    category: 'yardage-non-motif',
    categoryLabel: 'Yardage Non-Motif',
    badge: '147 GSM Solid',
    popularity: 95,
    application: 'Backgrounds, Sashing & Backing',
    priceUsd: 2.05,
    priceUnit: 'yard',
    rollYards: 22,
    pricePerRollUsd: 45.1,
    rollLengthNote: 'Up to 22 continuous yards per roll (≈ 20.12 m)',
    composition: '100% cotton (solid plain weave)',
    technique: 'Flat uniform solid dyeing (Polos)',
    widthSpec: '44 in',
    widthCmApprox: '≈ 112 cm',
    referenceGsm: '≈ 147 GSM reference',
    typicalUse: 'Quilt backgrounds, sashing strips, binding, sturdy backing, and color-blocking',
    exampleBuyerNames: ['Coordinating Solid Cotton Fabric by the Yard – Deep Indigo'],
    summary:
      'Uniform flat-dyed Polos cotton engineered to anchor busy batik motifs. Substantial ≈ 147 GSM reference weight for clean sashing and durable quilt backs.',
    persuasiveDescription:
      'Every strong batik collection needs crisp solid foundations. Our Coordinating Solid Cotton (Polos) offers even, saturated color across the full 44-inch width with a dependable ≈ 147 GSM reference hand-feel. Pairs directly with Kawung, Parang, and Botanical Yardage Motif lines so importers can source matching solids and patterned batiks in a single export shipment.',
    buyerConfirmationNote:
      'Confirm target Pantone/swatch shade and GSM sample hand-feel prior to bulk dyeing. Up to 22 continuous uncut yards per roll available.',
    variants: ['Deep Indigo', 'Natural Ivory', 'Warm Copper', 'Deep Teal'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'By the Yard',
        unitLabel: 'yard',
        yardsPerUnit: 1,
        priceUsd: 2.05,
        note: 'Flexible cut length for sampling or fill-in orders',
      },
      {
        id: 'roll-22',
        label: '22-Yd Continuous Roll',
        unitLabel: 'roll',
        yardsPerUnit: 22,
        priceUsd: 45.1,
        note: 'Single uncut roll (≈ 20.12 m) for wholesale stock',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.quiltingYardage,
    imageAlt: 'Folded bolts of coordinating solid dyed 100% cotton fabrics in deep indigo and earth tones',
    imageLabel: 'Studio sample',
    motifVisual: 'solid-indigo',
    paletteHexes: ['#263750', '#2E4260', '#FAF7F0'],
    gallery: [
      {
        id: 'photo-main',
        label: 'Studio',
        caption: 'Folded bolts of coordinating cotton yardage in indigo and teal tones',
        type: 'photo',
        url: IMAGES.quiltingYardage,
        alt: 'Folded bolts of coordinating solid cotton fabric',
      },
      {
        id: 'repeat',
        label: 'Finish',
        caption: 'Flat uniform Solid (Polos) color reference preview',
        type: 'svg-repeat',
        motif: 'solid-indigo',
        palette: ['#263750', '#2E4260', '#FAF7F0'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: 'Plain-weave cotton surface close-up (≈ 147 GSM reference)',
        type: 'svg-closeup',
        motif: 'solid-indigo',
        palette: ['#263750', '#2E4260', '#FAF7F0'],
      },
      {
        id: 'packing',
        label: 'Packing',
        caption: 'Checked and color-grouped yardage prepared for export cartons',
        type: 'photo',
        url: IMAGES.workshopPackingReal,
        alt: 'Export carton preparation inside Solo Baru workshop',
        cinematic: true,
      },
    ],
    frequentlyBoughtCodes: ['Y01-KWG', 'Y01-PRG', 'Y02-TNL'],
    subStyles: [
      {
        name: 'Solid Cotton (Polos)',
        localTerm: 'Polos',
        description: 'Even, uniform color for quilt backgrounds, sashing between blocks, and clean backing.',
        referenceGsm: '≈ 147 GSM reference',
        exampleBuyerName: 'Coordinating Solid Cotton Fabric by the Yard – Deep Indigo',
        motifVisual: 'solid-indigo',
        paletteHexes: ['#263750', '#2E4260', '#FAF7F0'],
      },
    ],
  },
  {
    code: 'Y02-TNL',
    slug: 'yardage-non-motif-tonal',
    name: 'Coordinating Tonal Cotton Fabric – Gradasi',
    shortName: 'Tonal Cotton (Gradasi)',
    localLabel: 'Yardage Non-Motif',
    category: 'yardage-non-motif',
    categoryLabel: 'Yardage Non-Motif',
    badge: '105 GSM Blender',
    popularity: 89,
    application: 'Blenders, Borders & Soft Backgrounds',
    priceUsd: 2.05,
    priceUnit: 'yard',
    rollYards: 22,
    pricePerRollUsd: 45.1,
    rollLengthNote: 'Up to 22 continuous yards per roll (≈ 20.12 m)',
    composition: '100% combed cotton',
    technique: 'Subtle single-family tonal gradation dyeing (Gradasi)',
    widthSpec: '44 in',
    widthCmApprox: '≈ 112 cm',
    referenceGsm: '≈ 105 GSM reference',
    typicalUse: 'Visual texture blenders around focal motifs, soft borders, and tonal quilt skies/water',
    exampleBuyerNames: ['Coordinating Tonal Cotton Fabric by the Yard – Indigo'],
    summary:
      'Soft light-to-dark Gradasi dye texture in a single color family. Lightweight ≈ 105 GSM blender fabric matched to our Batik Cap motifs.',
    persuasiveDescription:
      'When flat solids feel too stark, Coordinating Tonal Cotton (Gradasi) bridges patterned blocks with organic depth. Hand-dyed in single-family tonal transitions, it matches the ≈ 105 GSM drape of our Yardage Motif line so quilts piece smoothly with even seam thickness. Ideal for blender bundles, borders, and studio assortments.',
    buyerConfirmationNote:
      'Tonal clouding naturally varies slightly along each roll. Request swatch cuts to review light-to-dark transition range before ordering bulk rolls.',
    variants: ['Indigo Mist', 'Copper Wash', 'Ocean Teal', 'Sandstone'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'By the Yard',
        unitLabel: 'yard',
        yardsPerUnit: 1,
        priceUsd: 2.05,
        note: 'Flexible cut length for sampling or fill-in orders',
      },
      {
        id: 'roll-22',
        label: '22-Yd Continuous Roll',
        unitLabel: 'roll',
        yardsPerUnit: 22,
        priceUsd: 45.1,
        note: 'Single uncut roll (≈ 20.12 m) for wholesale stock',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.workshopInspectionReal,
    imageAlt: 'Workshop team inspecting tonal dyed cotton fabric stacks on inspection tables',
    imageLabel: 'Workshop QC',
    motifVisual: 'tonal-indigo',
    paletteHexes: ['#263750', '#4D6D91', '#D9CEBD'],
    gallery: [
      {
        id: 'photo-main',
        label: 'QC View',
        caption: 'Dyed tonal cotton fabric checked on full-width inspection tables',
        type: 'photo',
        url: IMAGES.workshopInspectionReal,
        alt: 'Inspection tables with dyed tonal cotton batik fabric',
        cinematic: true,
      },
      {
        id: 'repeat',
        label: 'Finish',
        caption: 'Single-family light-to-dark Tonal (Gradasi) texture preview',
        type: 'svg-repeat',
        motif: 'tonal-indigo',
        palette: ['#263750', '#4D6D91', '#D9CEBD'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: 'Combed cotton weave close-up (≈ 105 GSM reference)',
        type: 'svg-closeup',
        motif: 'tonal-indigo',
        palette: ['#263750', '#4D6D91', '#D9CEBD'],
      },
      {
        id: 'studio-compare',
        label: 'Compare',
        caption: 'Side-by-side Solid (Polos) vs Tonal (Gradasi) comparison',
        type: 'svg-repeat',
        motif: 'solid-tonal-indigo',
        palette: ['#263750', '#385678', '#D9CEBD'],
      },
    ],
    frequentlyBoughtCodes: ['Y01-KWG', 'Y01-BTL', 'Y02-SLD'],
    subStyles: [
      {
        name: 'Tonal / Gradation Cotton (Gradasi)',
        localTerm: 'Gradasi',
        description: 'Single color family with soft light-to-dark texture to blend naturally around focal motifs.',
        referenceGsm: '≈ 105 GSM reference',
        exampleBuyerName: 'Coordinating Tonal Cotton Fabric by the Yard – Indigo',
        motifVisual: 'tonal-indigo',
        paletteHexes: ['#263750', '#4D6D91', '#D9CEBD'],
      },
    ],
  },
  {
    code: 'S01-SWC',
    slug: 'swatch-sample-pack',
    name: 'Physical Swatch & Ruler-Scale Sample Pack',
    shortName: 'Swatch & Sample Pack',
    localLabel: 'Sample Service',
    category: 'samples',
    categoryLabel: 'Samples & Service',
    badge: 'Sample Service',
    popularity: 78,
    application: 'Pre-Order Evaluation & Motif Scale Check',
    priceUsd: 0,
    priceUnit: 'pack',
    priceByInquiry: true,
    rollYards: 1,
    pricePerRollUsd: 0,
    rollLengthNote: 'Courier fee & sample pack cost quoted by destination',
    composition: 'Assorted 100% cotton Motif, Solid & Tonal cuts',
    technique: 'Direct workshop swatch cuts + ruler-scale macro photos',
    widthSpec: 'Swatches / Cuts',
    widthCmApprox: 'Labeled by GSM',
    referenceGsm: '≈ 105 GSM & ≈ 147 GSM reference included',
    typicalUse: 'Hand-feel testing, shrinkage & wash check, dye-lot review, and quilt block repeat measurement',
    exampleBuyerNames: ['Evaluation Swatch Pack – Yardage Motif & Non-Motif'],
    summary:
      'Test fabric hand-feel, color saturation, and actual Kawung or Parang repeat scale alongside a ruler before committing to bulk rolls.',
    persuasiveDescription:
      'Reduce sourcing risk with our pre-order evaluation service from Solo Baru. We assemble labeled physical swatches or cut yardage covering both Yardage Motif (≈ 105 GSM) and Yardage Non-Motif (Solid ≈ 147 GSM & Tonal ≈ 105 GSM), plus digital macro photos with a metric/inch ruler so your design team can confirm exact motif proportions before export booking.',
    buyerConfirmationNote:
      'Sample pack availability and DHL/courier shipping rates are confirmed per destination country via WhatsApp or email inquiry.',
    variants: ['Basic Swatch Card', 'Motif + Solid Bundle', 'Ruler Photo Only'],
    putUpOptions: [
      {
        id: 'yard',
        label: 'Per Pack (Quoted)',
        unitLabel: 'pack',
        yardsPerUnit: 1,
        priceUsd: 0,
        note: 'Cost & international courier quoted per destination',
      },
    ],
    sampleOptions: ['Swatches', 'Fabric Cuts', 'Ruler-Scale Photo'],
    featuredOnHome: false,
    imageUrl: IMAGES.workshopPackingReal,
    imageAlt: 'Packed batik fabric stacks and export cartons prepared in Solo Baru workshop',
    imageLabel: 'Workshop service',
    motifVisual: 'solid-tonal-indigo',
    paletteHexes: ['#263750', '#385678', '#D9CEBD'],
    gallery: [
      {
        id: 'photo-main',
        label: 'Workshop',
        caption: 'Curated swatches and labeled evaluation packs prepared at UD Adhi Arto',
        type: 'photo',
        url: IMAGES.workshopPackingReal,
        alt: 'Export preparation and labeled cotton stacks in Solo Baru workshop',
        cinematic: true,
      },
      {
        id: 'repeat-motif',
        label: 'Kawung',
        caption: 'Includes patterned motif repeat reference for scale checks',
        type: 'svg-repeat',
        motif: 'kawung-indigo',
        palette: ['#263750', '#AC5738', '#D9CEBD'],
      },
      {
        id: 'repeat-solid',
        label: 'Polos/Gradasi',
        caption: 'Includes Solid (Polos) and Tonal (Gradasi) finish comparison',
        type: 'svg-repeat',
        motif: 'solid-tonal-indigo',
        palette: ['#263750', '#385678', '#D9CEBD'],
      },
      {
        id: 'closeup',
        label: 'Weave',
        caption: 'Verify hand-feel, yarn density, and colorfastness on physical cut',
        type: 'svg-closeup',
        motif: 'parang-sogan',
        palette: ['#6E432C', '#AC5738', '#D9CEBD'],
      },
    ],
    frequentlyBoughtCodes: ['Y01-KWG', 'Y02-SLD', 'Y02-TNL'],
  },
];

export const FEATURED_HOME_CODES = ['Y01-KWG', 'Y02-SLD', 'Y02-TNL'];

const SLUG_ALIASES: Record<string, string> = {
  'yardage-motif': 'Y01-KWG',
  'yardage-non-motif': 'Y02-SLD',
  y01: 'Y01-KWG',
  y02: 'Y02-SLD',
};

export function getProductBySlugOrCode(slugOrCode: string): Product | undefined {
  const normalized = slugOrCode.toLowerCase();
  const aliasCode = SLUG_ALIASES[normalized];
  if (aliasCode) {
    return PRODUCTS.find((p) => p.code === aliasCode);
  }
  return PRODUCTS.find(
    (p) => p.slug.toLowerCase() === normalized || p.code.toLowerCase() === normalized
  );
}

export function getFrequentlyBoughtProducts(product: Product): Product[] {
  const list = product.frequentlyBoughtCodes
    .map((code) => PRODUCTS.find((p) => p.code === code))
    .filter((p): p is Product => Boolean(p))
    .filter((p) => p.code !== product.code);
  if (list.length >= 3) return list.slice(0, 3);
  const extras = PRODUCTS.filter(
    (p) => p.code !== product.code && !list.some((item) => item.code === p.code)
  );
  return [...list, ...extras].slice(0, 3);
}

export const HOW_TO_ORDER_STEPS = [
  {
    step: '01',
    title: 'Select Variant & Put-Up',
    description:
      'Pick your preferred motif or colorway chip, then choose yardage cuts or continuous 22-yard uncut rolls.',
  },
  {
    step: '02',
    title: 'Send Order via WhatsApp',
    description:
      'Click "Order via WhatsApp" to open a prefilled summary with our Solo Baru export desk for stock and dye-lot check.',
  },
  {
    step: '03',
    title: 'Approve Swatch & Proforma',
    description:
      'Review ruler-scale motif photos or physical swatches, then confirm FCA Indonesia pricing and bank transfer terms.',
  },
  {
    step: '04',
    title: 'QC Inspection & Dispatch',
    description:
      'Every roll is inspected, labeled, packed in strapped export cartons, and prepared with shipping documentation.',
  },
];

export const TRUST_POLICIES = [
  {
    id: 'guarantee',
    title: 'Quality Guarantee & Return Policy',
    summary:
      'Every bulk roll is inspected on full-width tables in Solo Baru against your approved swatch for shade, motif clarity, and usable 44 in width. Report verified transit or defect issues within 14 days of arrival with clear photos and roll tags for replacement or credit review.',
  },
  {
    id: 'payment',
    title: 'Payment & Proforma Terms',
    summary:
      'Transparent B2B bank transfer (T/T) in USD or IDR per signed proforma invoice. Indicative catalog prices are quoted FCA Indonesia before packaging, freight, export documentation, and transaction fees—final schedule and deposit terms are confirmed in writing.',
  },
];

// Buyer role feedback statements (illustrative buyer perspective labels — no fabricated company names)
export const BUYER_TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Having both hand-stamped Kawung motifs and matching 147 GSM solids from one workshop simplifies our seasonal quilting assortments and keeps shipping consolidated.',
    authorRole: 'Quilting Fabric Importer',
    region: 'North America',
  },
  {
    id: 't2',
    quote:
      'Ruler-scale photos before confirming continuous 22-yard bolts helped our cutting team plan quilt blocks accurately without guesswork or excess fabric waste.',
    authorRole: 'Wholesale Textile Distributor',
    region: 'United States',
  },
  {
    id: 't3',
    quote:
      'Clear WhatsApp updates from sample approval through strapped carton packing make reorders straightforward for our independent patchwork retail accounts.',
    authorRole: 'Independent Craft Buyer',
    region: 'Asia-Pacific',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'What is the maximum continuous roll length and MOQ?',
    answer:
      'Both Yardage Motif and Yardage Non-Motif are supplied up to 22 continuous uncut yards per roll (≈ 20.12 m) in 44 in width (≈ 112 cm). You may request flexible cut lengths for sampling or evaluation, while wholesale MOQ is confirmed per motif and colorway in your final proforma quotation.',
  },
  {
    id: 'faq-2',
    question: 'What is the difference between Solid (Polos) and Tonal (Gradasi)?',
    answer:
      'Solid Cotton (Polos, ≈ 147 GSM reference) has an even, flat color ideal for quilt backgrounds, sashing, and sturdy backing. Tonal Cotton (Gradasi, ≈ 105 GSM reference) features gentle light-to-dark variations within one color family to blend seamlessly alongside hand-stamped Batik Cap motifs.',
  },
  {
    id: 'faq-3',
    question: 'Can I request swatches or ruler-scale motif photos before ordering?',
    answer:
      'Yes. Use the Swatch & Sample Pack option or message us on WhatsApp. For patterned designs such as Kawung and Parang, we strongly recommend reviewing swatch photos beside a ruler to confirm repeat size before placing bulk orders.',
  },
  {
    id: 'faq-4',
    question: 'How do payment, Incoterms, and export documentation work?',
    answer:
      'Listed prices are indicative FCA Indonesia, before packaging, freight, export documents, and applicable transaction fees. Payments are settled via bank transfer (T/T) against a signed proforma invoice. We prepare commercial invoices, packing lists, and destination-required documents aligned with your freight forwarder.',
  },
  {
    id: 'faq-5',
    question: 'What is your quality control and return/claim policy?',
    answer:
      'All fabrics are manually inspected for dye uniformity, wax-resist crispness, and usable width prior to packing in strapped cartons. If a shipment arrives with verified defects or mismatches against the approved sample, contact us within 14 days of receipt with roll tags and photos for replacement or credit assessment.',
  },
];
