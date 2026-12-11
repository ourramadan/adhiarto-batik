export type ProductCategory = 'quilting' | 'shirt-longyi';

export type ProductApplication =
  | 'US Quilting & Craft'
  | 'Myanmar Shirt & Longyi'
  | 'Finished Apparel & Custom';

export type MotifVisualType =
  | 'floral-indigo'
  | 'marbled-teal'
  | 'botanical-tonal'
  | 'combed-artisan'
  | 'precut-squares-5'
  | 'precut-strips'
  | 'precut-squares-10'
  | 'sogan-shirt'
  | 'primisima-shirt'
  | 'longyi-panel'
  | 'paso-tubular'
  | 'htamein-floral'
  | 'finished-shirt'
  | 'canting-drawn';

export interface Product {
  code: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  application: ProductApplication;
  marketPriority: 'US Primary Offer' | 'Myanmar Lead Offer' | 'Myanmar & Regional Export';
  priceUsd: number;
  priceUnit: string; // e.g., "yard", "pack", "piece", "panel"
  composition: string;
  technique: string;
  construction: string;
  finishedDimensions: string;
  weightGsm?: string;
  motifSummary: string;
  summary: string;
  buyerConfirmationNote: string;
  sampleOptions: ('Swatches' | 'Fabric Cuts' | 'Flat Panels' | 'Sewn Pieces')[];
  featuredOnHome: boolean;
  imageUrl: string;
  imageAlt: string;
  imageLabel: string;
  motifVisual: MotifVisualType;
  paletteHexes: [string, string, string];
  continuousMeterNote?: string;
}

export const IMAGES = {
  heroSoloBatik: '/src/assets/images/hero_solo_batik_1796961667758.jpg',
  aboutStamping: '/src/assets/images/about_batik_stamping_1796961669912.jpg',
  quiltingYardage: '/src/assets/images/quilting_yardage_indigo_1796961670902.jpg',
  quiltingPrecuts: '/src/assets/images/quilting_precuts_stack_1796961671587.jpg',
  shirtLongyi: '/src/assets/images/shirt_fabric_longyi_1796961672616.jpg',
  sewnApparel: '/src/assets/images/sewn_longyi_apparel_1796961672172.jpg',
};

export const PRODUCTS: Product[] = [
  // QUILTING FABRICS & PRECUTS (Primary US Offer: Q01–Q04 lead, followed by precuts Q05–Q07)
  {
    code: 'Q01',
    slug: 'q01-cotton-quilting-batik-50s',
    name: 'Cotton Quilting Batik 50s',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 3.15,
    priceUnit: 'yard',
    composition: '100% cotton',
    technique: 'Hand-stamped wax-resist (Batik Cap)',
    construction: 'Plain weave, 133×72 / 50s',
    finishedDimensions: 'Proposed finished width 44–45 in',
    motifSummary: 'Small floral or botanical motifs and coordinating shades',
    summary:
      'Fine 50s cotton quilting yardage stamped with small-scale floral and botanical repeats, dyed in coordinated indigo, warm copper, and tonal shades for patchwork.',
    buyerConfirmationNote:
      'Listed width is proposed; confirm exact usable width, bolt put-up length, and shade card on a buyer-approved sample prior to bulk production.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.quiltingYardage,
    imageAlt: 'Bolts of 100% cotton quilting batik 50s in indigo, teal, moss, and copper botanical motifs',
    imageLabel: 'Sample imagery',
    motifVisual: 'floral-indigo',
    paletteHexes: ['#263750', '#4A635D', '#AC5738'],
  },
  {
    code: 'Q02',
    slug: 'q02-cotton-quilting-batik-40s',
    name: 'Cotton Quilting Batik 40s',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 3.05,
    priceUnit: 'yard',
    composition: '100% cotton',
    technique: 'Hand-stamped wax-resist and hand-dyed tonal layering',
    construction: '133×72 / 40s',
    finishedDimensions: 'Proposed finished width 44–45 in',
    motifSummary: 'Tonal and marbled textures in teal, moss and navy',
    summary:
      'Crisp 40s cotton quilting yardage offering rich tonal depth and marbled wax-resist textures across teal, moss green, and deep navy palettes.',
    buyerConfirmationNote:
      'Proposed width 44–45 in; confirm colorway balance and bolt length on an approved sample.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.quiltingYardage,
    imageAlt: 'Cotton quilting batik 40s showing tonal and marbled teal, moss, and navy dye textures',
    imageLabel: 'Sample imagery',
    motifVisual: 'marbled-teal',
    paletteHexes: ['#215564', '#4B6B4F', '#263750'],
  },
  {
    code: 'Q03',
    slug: 'q03-handmade-cotton-batik-44',
    name: 'Handmade Cotton Batik 44″',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 3.10,
    priceUnit: 'yard',
    composition: '100% cotton',
    technique: 'Hand-stamped and hand-dyed',
    construction: 'Available in 40s and 50s sample constructions',
    finishedDimensions: 'Target finished width 44 in',
    motifSummary: 'Botanical, geometric and tonal patterns',
    summary:
      'Versatile 44-inch handmade cotton batik offered with both 40s and 50s base cloth samples across botanical, geometric, and tonal designs.',
    buyerConfirmationNote:
      'Target width 44 in; request 40s and 50s comparison swatches to confirm preferred hand-feel and motif scale.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: false,
    imageUrl: IMAGES.heroSoloBatik,
    imageAlt: 'Handmade 44-inch cotton batik cloth in indigo and sogan brown showing visible cotton weave',
    imageLabel: 'Sample imagery',
    motifVisual: 'botanical-tonal',
    paletteHexes: ['#263750', '#AC5738', '#C6B092'],
  },
  {
    code: 'Q04',
    slug: 'q04-combed-cotton-artisan-batik',
    name: 'Combed Cotton Artisan Batik',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 3.40,
    priceUnit: 'yard',
    composition: '100% combed cotton',
    technique: 'Wax-resist stamping or wax-resist tie-dye',
    construction: 'Proposed construction 133×72 / 50s×50s',
    finishedDimensions: 'Proposed finished width 44–45 in',
    weightGsm: 'Reference weight approximately 105 g/m², subject to sample measurement',
    motifSummary: 'Artisan wax-resist stamped repeats or organic tie-dye motifs',
    summary:
      'High-thread-count 50s×50s combed cotton delivering a smooth, tight weave ideal for precision piecing and heirloom quilting lines.',
    buyerConfirmationNote:
      'Reference weight ~105 g/m² and proposed 133×72 / 50s×50s construction are subject to sample measurement and buyer sign-off.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.quiltingYardage,
    imageAlt: 'Combed cotton artisan batik yardage with crisp selvedge and fine plain weave',
    imageLabel: 'Sample imagery',
    motifVisual: 'combed-artisan',
    paletteHexes: ['#263750', '#7E4D36', '#D9CEBD'],
  },
  {
    code: 'Q05',
    slug: 'q05-5-inch-batik-squares',
    name: '5″ Batik Squares',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 3.60,
    priceUnit: 'pack',
    composition: '100% cotton',
    technique: 'Hand-stamped wax-resist, precision die-cut or rotary-cut',
    construction: 'Coordinated 40s / 50s quilting cotton base',
    finishedDimensions: '42 squares, 5 × 5 in each',
    motifSummary: 'Coordinated cotton batik prints and shades',
    summary:
      'Retail-ready charm packs of 42 coordinated 5 × 5 inch batik squares curated across complementary prints and tonal blenders.',
    buyerConfirmationNote:
      'Confirm edge cut style (straight or pinked), belly-band labeling, and assortment sequence on sample pack.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.quiltingPrecuts,
    imageAlt: 'Stacked 5-inch precut cotton batik squares in coordinated indigo, brown, and teal motifs',
    imageLabel: 'Sample imagery',
    motifVisual: 'precut-squares-5',
    paletteHexes: ['#263750', '#AC5738', '#4F777A'],
  },
  {
    code: 'Q06',
    slug: 'q06-2-5-inch-batik-strips',
    name: '2.5″ Batik Strips',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 11.50,
    priceUnit: 'pack',
    composition: '100% cotton',
    technique: 'Hand-stamped wax-resist, rolled strip assortment',
    construction: 'Coordinated quilting cotton base',
    finishedDimensions: '40 coordinated strips, 2.5 in wide; target length up to 45 in where selected fabric permits',
    motifSummary: '40 coordinated strips across light, medium, and dark batik values',
    summary:
      'Rolled bundle of 40 coordinated 2.5-inch cotton batik strips tied for strip piecing, jelly-roll quilts, and wholesale precut programs.',
    buyerConfirmationNote:
      'Confirm exact cut length (up to 45 in where selected fabric permits) and whether selvages are included prior to production.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: false,
    imageUrl: IMAGES.quiltingPrecuts,
    imageAlt: 'Rolled 2.5-inch cotton batik strips tied with natural twine beside precut quilt stacks',
    imageLabel: 'Sample imagery',
    motifVisual: 'precut-strips',
    paletteHexes: ['#263750', '#5E7C74', '#AC5738'],
  },
  {
    code: 'Q07',
    slug: 'q07-10-inch-batik-squares',
    name: '10″ Batik Squares',
    category: 'quilting',
    categoryLabel: 'Quilting Fabrics & Precuts',
    application: 'US Quilting & Craft',
    marketPriority: 'US Primary Offer',
    priceUsd: 10.50,
    priceUnit: 'pack',
    composition: '100% cotton',
    technique: 'Hand-stamped wax-resist, precision-cut layer pack',
    construction: 'Coordinated 40s / 50s quilting cotton base',
    finishedDimensions: '42 squares, 10 × 10 in each',
    motifSummary: 'Coordinated cotton batik prints and tonals',
    summary:
      'Generous 10 × 10 inch precut cotton batik layer squares packed in sets of 42 coordinated prints and tonal blenders.',
    buyerConfirmationNote:
      'Confirm pack wrapping, barcode or private-label header card, and motif mix per assortment.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: false,
    imageUrl: IMAGES.quiltingPrecuts,
    imageAlt: 'Stacks of 10-inch cotton batik squares in coordinated Solo indigo and earth tones',
    imageLabel: 'Sample imagery',
    motifVisual: 'precut-squares-10',
    paletteHexes: ['#263750', '#8F452A', '#76897A'],
  },

  // SHIRT FABRIC, LONGYI & FINISHED APPAREL (Lead Myanmar collection with M01 and M02)
  {
    code: 'M01',
    slug: 'm01-hand-stamped-cotton-shirt-fabric',
    name: 'Hand-Stamped Cotton Shirt Fabric',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Myanmar Shirt & Longyi',
    marketPriority: 'Myanmar Lead Offer',
    priceUsd: 5.60,
    priceUnit: 'piece',
    composition: '100% prima cotton',
    technique: 'Hand-stamped wax-resist (Batik Cap)',
    construction: 'Sample construction 90×70 / 40s',
    finishedDimensions: 'Proposed cut size 210 × 110 cm',
    motifSummary: 'Sogan brown, indigo or fine repeats',
    summary:
      'Breathable 100% prima cotton shirting cut in standard 210 × 110 cm pieces, featuring classic Solo Sogan warm brown, deep indigo, or crisp fine repeats.',
    buyerConfirmationNote:
      'Proposed cut size 210 × 110 cm per shirt piece. Continuous yardage by the meter is available on request and quoted separately.',
    continuousMeterNote: 'Continuous yardage by the meter offered on request and quoted separately.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.shirtLongyi,
    imageAlt: 'Hand-stamped prima cotton shirt fabric in Kawung and geometric indigo-sogan repeats',
    imageLabel: 'Sample imagery',
    motifVisual: 'sogan-shirt',
    paletteHexes: ['#263750', '#AC5738', '#5E3A24'],
  },
  {
    code: 'M02',
    slug: 'm02-primisima-batik-shirt-fabric',
    name: 'Primisima Batik Shirt Fabric',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Myanmar Shirt & Longyi',
    marketPriority: 'Myanmar Lead Offer',
    priceUsd: 8.75,
    priceUnit: 'piece',
    composition: '100% primisima cotton',
    technique: 'Multi-pass hand-stamped wax-resist (Batik Cap)',
    construction: 'Sample construction 133×72 / 50s',
    finishedDimensions: 'Proposed cut size 210 × 110 cm',
    motifSummary: 'Two- or three-color wax-resist motifs',
    summary:
      'Finer-grade 100% primisima cotton shirting with dense 133×72 / 50s weave, crisp hand-feel, and layered two- or three-color wax-resist motifs.',
    buyerConfirmationNote:
      'Proposed cut size 210 × 110 cm per piece. Continuous yardage by the meter is available on request and quoted separately.',
    continuousMeterNote: 'Continuous yardage by the meter offered on request and quoted separately.',
    sampleOptions: ['Swatches', 'Fabric Cuts'],
    featuredOnHome: true,
    imageUrl: IMAGES.shirtLongyi,
    imageAlt: 'Primisima 50s cotton batik shirt fabric folded flat showing Kawung motif and crisp selvedge',
    imageLabel: 'Sample imagery',
    motifVisual: 'primisima-shirt',
    paletteHexes: ['#263750', '#AC5738', '#D9CEBD'],
  },
  {
    code: 'M03',
    slug: 'm03-cotton-batik-longyi-panel',
    name: 'Cotton Batik Longyi Panel',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Myanmar Shirt & Longyi',
    marketPriority: 'Myanmar & Regional Export',
    priceUsd: 5.90,
    priceUnit: 'panel',
    composition: '100% cotton',
    technique: 'Flat hand-stamped cotton batik (Batik Cap)',
    construction: 'Combed / prima cotton apparel weave (confirmed per sample)',
    finishedDimensions: 'Proposed 200 × 80 cm',
    motifSummary: 'Geometric or striped designs with directional border',
    summary:
      'Unsewn flat hand-stamped cotton batik panel proportioned for traditional longyi tailoring, featuring classic geometric and striped motifs.',
    buyerConfirmationNote:
      'Proposed 200 × 80 cm flat panel; confirm usable dimensions and border placement on buyer-approved sample.',
    sampleOptions: ['Swatches', 'Flat Panels'],
    featuredOnHome: false,
    imageUrl: IMAGES.shirtLongyi,
    imageAlt: 'Flat hand-stamped cotton batik longyi panel showing geometric stripes and border',
    imageLabel: 'Sample imagery',
    motifVisual: 'longyi-panel',
    paletteHexes: ['#263750', '#964B32', '#E2D6C1'],
  },
  {
    code: 'M04',
    slug: 'm04-mens-cotton-batik-paso',
    name: 'Men’s Cotton Batik Paso',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Myanmar Shirt & Longyi',
    marketPriority: 'Myanmar & Regional Export',
    priceUsd: 6.80,
    priceUnit: 'piece',
    composition: '100% cotton',
    technique: 'Hand-stamped cotton batik, sewn tubular construction',
    construction: 'Apparel cotton base with stitched side seam and hems',
    finishedDimensions: 'Proposed finished circumference 200 cm and height 80 cm',
    motifSummary: 'Structured Parang, Kawung, and geometric menswear motifs',
    summary:
      'Ready-to-wear sewn tubular men’s longyi (Paso) crafted from hand-stamped Solo cotton batik, tailored for clean drape and durable seams.',
    buyerConfirmationNote:
      'Proposed finished circumference 200 cm and height 80 cm; confirm seam allowance, hem width, and finished measurements on sewn sample.',
    sampleOptions: ['Swatches', 'Sewn Pieces'],
    featuredOnHome: true,
    imageUrl: IMAGES.sewnApparel,
    imageAlt: 'Folded sewn cotton batik longyi piece in classic indigo and brown motifs',
    imageLabel: 'Sample imagery',
    motifVisual: 'paso-tubular',
    paletteHexes: ['#263750', '#5B4030', '#C9BBA3'],
  },
  {
    code: 'M05',
    slug: 'm05-womens-cotton-batik-htamein',
    name: 'Women’s Cotton Batik Htamein',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Myanmar Shirt & Longyi',
    marketPriority: 'Myanmar & Regional Export',
    priceUsd: 7.60,
    priceUnit: 'piece',
    composition: '100% cotton',
    technique: 'Hand-stamped cotton batik, sewn women’s longyi',
    construction: 'Soft apparel cotton with optional top panel or border join',
    finishedDimensions: 'Proposed finished circumference 200 cm and height 80 cm',
    motifSummary: 'Floral or geometric design with optional border or top panel',
    summary:
      'Sewn women’s cotton batik wrap skirt (Htamein) featuring refined floral or geometric repeats with an optional contrasting border or top waistband panel.',
    buyerConfirmationNote:
      'Proposed finished circumference 200 cm and height 80 cm; confirm optional top panel height, border placement, and seam finishing.',
    sampleOptions: ['Swatches', 'Sewn Pieces'],
    featuredOnHome: true,
    imageUrl: IMAGES.sewnApparel,
    imageAlt: 'Women’s cotton batik Htamein folded neatly displaying floral border and indigo-brown motif',
    imageLabel: 'Sample imagery',
    motifVisual: 'htamein-floral',
    paletteHexes: ['#263750', '#AC5738', '#FAF7F0'],
  },
  {
    code: 'M06',
    slug: 'm06-mens-hand-stamped-batik-shirt',
    name: 'Men’s Hand-Stamped Batik Shirt',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Finished Apparel & Custom',
    marketPriority: 'Myanmar & Regional Export',
    priceUsd: 12.50,
    priceUnit: 'piece',
    composition: '100% cotton',
    technique: 'Hand-stamped cotton batik, cut-and-sewn garment',
    construction: 'Short sleeves, classic collar, and button front',
    finishedDimensions: 'Graded to buyer sizing chart (S–XXL or custom spec)',
    motifSummary: 'Matched front placket or centered Parang and floral placements',
    summary:
      'Finished short-sleeve men’s batik shirt in 100% cotton with classic collar and button front, tailored to buyer sizing specifications.',
    buyerConfirmationNote:
      'Confirm buyer’s sizing chart, collar interlining, button spec, and motif placement before pre-production sample.',
    sampleOptions: ['Swatches', 'Sewn Pieces'],
    featuredOnHome: false,
    imageUrl: IMAGES.sewnApparel,
    imageAlt: 'Tailored short-sleeve men’s hand-stamped cotton batik shirt with classic collar',
    imageLabel: 'Sample imagery',
    motifVisual: 'finished-shirt',
    paletteHexes: ['#263750', '#AC5738', '#25221E'],
  },
  {
    code: 'M07',
    slug: 'm07-hand-drawn-primisima-batik',
    name: 'Hand-Drawn Primisima Batik',
    category: 'shirt-longyi',
    categoryLabel: 'Shirt Fabric, Longyi & Finished Apparel',
    application: 'Finished Apparel & Custom',
    marketPriority: 'Myanmar & Regional Export',
    priceUsd: 36.00,
    priceUnit: 'piece',
    composition: '100% primisima cotton',
    technique: 'Hand-drawn canting wax-resist (Batik Tulis)',
    construction: 'Fine high-density primisima cotton weave',
    finishedDimensions: 'Proposed length 2.50 m (width confirmed per design)',
    motifSummary: 'Bespoke artisan motifs drawn freehand with hot wax canting',
    summary:
      'Collector- and boutique-grade batik drawn entirely by hand with a traditional spouted canting pen on 100% primisima cotton, 2.50 m proposed length.',
    buyerConfirmationNote:
      'Confirm width, motif complexity, and edge finishing. Quoted individually per design complexity.',
    sampleOptions: ['Swatches', 'Flat Panels'],
    featuredOnHome: false,
    imageUrl: IMAGES.heroSoloBatik,
    imageAlt: 'Hand-drawn primisima batik in deep indigo and sogan brown draped in natural daylight',
    imageLabel: 'Sample imagery',
    motifVisual: 'canting-drawn',
    paletteHexes: ['#263750', '#AC5738', '#443227'],
  },
];

export const FEATURED_HOME_CODES = ['Q01', 'Q02', 'Q04', 'Q05', 'M01', 'M02', 'M04', 'M05'];

export function getProductBySlugOrCode(slugOrCode: string): Product | undefined {
  const normalized = slugOrCode.toLowerCase();
  return PRODUCTS.find(
    (p) => p.slug.toLowerCase() === normalized || p.code.toLowerCase() === normalized
  );
}
