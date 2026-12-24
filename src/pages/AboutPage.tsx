import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SITE_SETTINGS } from '../config/siteSettings';

interface WorkshopPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  stage: string;
  aspectClass: string;
  objectPosition: string;
  // Non-destructive CSS grading tuned per photo to improve clarity,
  // shadow depth, and warm cinematic balance without modifying the original file.
  filterStyle: string;
  toneOverlayClass: string;
}

const WORKSHOP_PHOTOS: WorkshopPhoto[] = [
  {
    id: 'stamping',
    src: '/assets/aistudio/Adi2_d2226d93.jpg',
    alt: 'Artisan hand-stamping molten wax with a Batik Cap stamp onto blue, yellow, and brown patterned cotton cloth',
    title: 'Hand-Stamping Wax Resist (Batik Cap)',
    caption:
      'A Solo Baru artisan presses the hand-held wax stamp along a diagonal Parang and floral cotton layout prior to dyeing.',
    stage: '01 · Wax Stamping',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_22%]',
    filterStyle: 'contrast(1.1) brightness(1.01) saturate(1.12) sepia(0.06)',
    toneOverlayClass: 'from-ink/55 via-transparent to-ink/10',
  },
  {
    id: 'inspection',
    src: '/assets/aistudio/Adi4_0063b6d0.jpg',
    alt: 'Team inspecting and folding vibrant stacks of finished cotton batik yardage across long wooden workshop tables',
    title: 'Inspection & Folding Tables',
    caption:
      'Every dyed batch is laid flat across wooden worktables to check motif registration, color uniformity, and usable fabric width.',
    stage: '02 · Quality Control',
    aspectClass: 'aspect-[16/9] sm:aspect-[2/1]',
    objectPosition: 'object-[50%_38%]',
    filterStyle: 'contrast(1.12) brightness(0.99) saturate(1.08) sepia(0.07)',
    toneOverlayClass: 'from-ink/60 via-transparent to-ink/15',
  },
  {
    id: 'folded-stacks',
    src: '/assets/aistudio/Adi7_63d4a19c.jpg',
    alt: 'High stacks of folded floral and botanical hand-stamped cotton batik arranged beside flattened corrugated export cartons',
    title: 'Color-Sorted Production Batches',
    caption:
      'Finished botanical and floral cotton batik stacks organized by colorway beside corrugated export cartons ahead of final wrapping.',
    stage: '03 · Batch Sorting',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
    filterStyle: 'contrast(1.11) brightness(1.02) saturate(1.08) sepia(0.05)',
    toneOverlayClass: 'from-ink/58 via-transparent to-ink/12',
  },
  {
    id: 'packing-room',
    src: '/assets/aistudio/Adi3_0ab7cf6d.jpg',
    alt: 'Wrapped batik bolts stacked by pattern while the team records inventory and seals cartons marked Made in Indonesia',
    title: 'Inventory Tally & Export Packing',
    caption:
      'Individually wrapped batik bolts are counted against the packing list before being sealed in export cartons marked Made in Indonesia.',
    stage: '04 · Export Packing',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_45%]',
    filterStyle: 'contrast(1.14) brightness(1.03) saturate(1.1) sepia(0.08)',
    toneOverlayClass: 'from-ink/60 via-transparent to-ink/12',
  },
  {
    id: 'pallet-staging',
    src: '/assets/aistudio/Adi6_29b935f2.jpg',
    alt: 'Tall neatly stacked batik cloth bundles covered on a wooden pallet with two artisans handling purple fabric behind them',
    title: 'Finished Cloth Staging',
    caption:
      'Multi-colorway cotton batik stacks protected on wooden pallets while additional yardage is prepared on the inspection table behind.',
    stage: '05 · Staging',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-[50%_30%]',
    filterStyle: 'contrast(1.12) brightness(1.02) saturate(1.07) sepia(0.06)',
    toneOverlayClass: 'from-ink/60 via-transparent to-ink/12',
  },
  {
    id: 'loading-bay',
    src: '/assets/aistudio/Adi8_e840b3b0.jpg',
    alt: 'Team members carrying strapped export cartons from the Solo Baru workshop bay into a green freight truck',
    title: 'Freight Loading at Solo Baru',
    caption:
      'Strapped master cartons are hand-loaded directly from the workshop bay into a closed box truck for handover to the forwarder.',
    stage: '06 · Dispatch',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-[50%_32%]',
    filterStyle: 'contrast(1.15) brightness(1.04) saturate(1.1) sepia(0.07)',
    toneOverlayClass: 'from-ink/62 via-transparent to-ink/10',
  },
  {
    id: 'truck-ready',
    src: '/assets/aistudio/Adi9_a6a03a4d.jpg',
    alt: 'Rows of strapped cardboard export cartons marked Made in Indonesia stacked securely inside the green delivery truck',
    title: 'Sealed Export Load',
    caption:
      'Double-strapped cartons stacked floor-to-ceiling inside the freight vehicle prior to departure from Central Java.',
    stage: '07 · Transit Ready',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-[50%_42%]',
    filterStyle: 'contrast(1.18) brightness(1.05) saturate(1.14) sepia(0.06)',
    toneOverlayClass: 'from-ink/58 via-transparent to-ink/15',
  },
];

export function AboutPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showOriginal, setShowOriginal] = useState(false);

  const heroPhoto = WORKSHOP_PHOTOS[0];
  const widePhoto = WORKSHOP_PHOTOS[1];
  const landscapePair = [WORKSHOP_PHOTOS[2], WORKSHOP_PHOTOS[3]];
  const portraitTriptych = [WORKSHOP_PHOTOS[4], WORKSHOP_PHOTOS[5], WORKSHOP_PHOTOS[6]];

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % WORKSHOP_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + WORKSHOP_PHOTOS.length) % WORKSHOP_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  const openLightbox = (photoId: string) => {
    const idx = WORKSHOP_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setShowOriginal(false);
      setActiveIndex(idx);
    }
  };

  const renderPhotoFrame = (photo: WorkshopPhoto, showExpandLabel = false) => (
    <button
      key={photo.id}
      type="button"
      onClick={() => openLightbox(photo.id)}
      aria-label={`View full photograph: ${photo.title}`}
      className="group relative block w-full text-left rounded-lg overflow-hidden border border-border bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper cursor-zoom-in"
    >
      <div className={`relative w-full ${photo.aspectClass} overflow-hidden bg-ink`}>
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          style={{ filter: photo.filterStyle }}
          className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
        {/* Subtle warm cinematic tone blend (non-destructive overlay) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#E6C9A8]/[0.06] mix-blend-soft-light"
        />
        {/* Measured vignette & bottom scrim for crisp caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_rgba(24,20,16,0.34)]"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${photo.toneOverlayClass}`}
        />

        {/* Minimal caption overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <p className="text-[11px] font-medium tracking-wide text-ivory/80">
              {photo.stage}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ivory leading-snug">
              {photo.title}
            </h3>
            <p className="text-xs text-ivory/85 leading-relaxed line-clamp-2">
              {photo.caption}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:px-3 sm:h-9 rounded-md bg-ink/55 backdrop-blur-sm border border-ivory/20 text-ivory text-xs shrink-0 transition-colors group-hover:bg-copper group-hover:border-copper"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            {showExpandLabel && <span className="hidden sm:inline">Inspect</span>}
          </span>
        </div>
      </div>
    </button>
  );

  const activePhoto = activeIndex !== null ? WORKSHOP_PHOTOS[activeIndex] : null;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-border pb-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-copper">
            {SITE_SETTINGS.businessName} · Solo Baru, Central Java
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-indigo tracking-tight leading-tight">
            About Adhi Arto
          </h1>
          <p className="text-base sm:text-lg text-ink leading-relaxed">
            Since 2015, Adhi Arto has crafted premium Batik Cap using traditional hand-stamp
            techniques. We blend Javanese heritage with modern quality for global export.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            Batik Cap uses a hand-held stamp to apply wax to the cloth before dyeing. Each
            copper stamp (<em>cap</em>) is crafted to repeat geometric or botanical motifs
            with consistent alignment across continuous 22-yard bolts and coordinating
            solid or tonal dyed yardage.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/samples"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
            >
              <span>Request Samples</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          {renderPhotoFrame(heroPhoto, true)}
        </div>
      </div>

      {/* Real Workshop Documentary Photo Gallery */}
      <section className="space-y-8 border-b border-border pb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-copper">
              Solo Baru Facility · Original Workshop Documentation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-indigo tracking-tight">
              Inside Our Production &amp; Export Dispatch
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Authentic photographs from the {SITE_SETTINGS.businessName} workshop — from
              wax-resist stamping and table inspection to wrapped bolt staging, packing
              lists, and freight truck loading.
            </p>
          </div>
          <p className="text-xs text-ink-muted max-w-xs md:text-right leading-relaxed">
            Unaltered original photographs with subtle display clarity grading. Select any
            frame to inspect full-size or toggle the original view.
          </p>
        </div>

        <div className="space-y-5">
          {/* Wide Panoramic Lead */}
          {renderPhotoFrame(widePhoto, true)}

          {/* Balanced Landscape Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {landscapePair.map((photo) => renderPhotoFrame(photo))}
          </div>

          {/* Balanced Portrait Triptych */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {portraitTriptych.map((photo) => renderPhotoFrame(photo))}
          </div>
        </div>
      </section>

      {/* Terminology & Craftsmanship Guide */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-indigo">
          Batik Techniques &amp; Motif Vocabulary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">Batik Cap</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Batik Cap uses a hand-held copper stamp dipped in molten wax to apply
              repeating motifs before dyeing. It allows uniform repeat placement across
              wholesale yardage and apparel pieces.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Yardage Motif
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Patterned hand-stamped cotton batik sold by length in 44 in width (≈ 112 cm)
              and ≈ 105 GSM reference weight. Ideal for focal quilt blocks, borders, and
              heritage accent trims.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Parang &amp; Kawung
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Classic Solo court motifs: <strong>Parang</strong> features rhythmic diagonal
              bands symbolizing continuity, while <strong>Kawung</strong> arranges
              intersecting palm-fruit ovals in balanced geometry.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Sogan &amp; Indigo Palette
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Traditional Solo colorways combining deep indigo blues with{' '}
              <strong>Sogan</strong>—warm earth-brown and copper tones suited to heirloom
              quilts and contemporary textile collections.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Polos &amp; Gradasi (Non-Motif)
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Coordinating non-patterned cotton yardage: <strong>Polos</strong> (Solid, ≈
              147 GSM reference) gives uniform color for backgrounds and sashing, while{' '}
              <strong>Gradasi</strong> (Tonal, ≈ 105 GSM reference) provides soft
              single-family texture blenders.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Prima &amp; Primisima Cotton
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Indonesian cotton weaving grades: <strong>Prima</strong> (40s yarn, 90×70)
              balances breathability and value, while <strong>Primisima</strong> (50s combed
              yarn, 133×72) provides a dense, smooth hand-feel.
            </p>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Lightbox Header */}
          <div
            className="flex items-center justify-between gap-4 text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
              <span className="font-mono tabular-nums text-ivory/75 shrink-0">
                {activeIndex + 1} / {WORKSHOP_PHOTOS.length}
              </span>
              <span aria-hidden="true" className="text-ivory/40">
                ·
              </span>
              <span className="font-medium truncate">{activePhoto.title}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div
                className="flex items-center bg-ivory/10 border border-ivory/20 rounded-md p-0.5"
                role="group"
                aria-label="Toggle photo color grade"
              >
                <button
                  type="button"
                  onClick={() => setShowOriginal(false)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    !showOriginal
                      ? 'bg-ivory text-ink'
                      : 'text-ivory/80 hover:text-ivory'
                  }`}
                >
                  Enhanced
                </button>
                <button
                  type="button"
                  onClick={() => setShowOriginal(true)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    showOriginal
                      ? 'bg-ivory text-ink'
                      : 'text-ivory/80 hover:text-ivory'
                  }`}
                >
                  Original
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-ivory/10 hover:bg-ivory/20 text-ivory transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + WORKSHOP_PHOTOS.length) % WORKSHOP_PHOTOS.length
                )
              }
              aria-label="Previous photograph"
              className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-ink/60 hover:bg-ink/90 border border-ivory/20 text-ivory transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-w-full max-h-full flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                style={{ filter: showOriginal ? 'none' : activePhoto.filterStyle }}
                className="max-w-full max-h-[72vh] object-contain rounded-md shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % WORKSHOP_PHOTOS.length)}
              aria-label="Next photograph"
              className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-ink/60 hover:bg-ink/90 border border-ivory/20 text-ivory transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-3xl mx-auto text-center space-y-1 text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-medium text-ivory/70">{activePhoto.stage}</p>
            <p className="text-sm text-ivory/90 leading-relaxed">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
