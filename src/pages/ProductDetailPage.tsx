import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  HOW_TO_ORDER_STEPS,
  YARDAGE_REFERENCE_NOTES,
  getFrequentlyBoughtProducts,
  getProductBySlugOrCode,
} from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { BatikMotifSvg } from '../components/BatikVisual';
import { ProductCard } from '../components/ProductCard';
import { useInquiry } from '../context/InquiryContext';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem, hasItem } = useInquiry();

  const product = slug ? getProductBySlugOrCode(slug) : undefined;

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedPutUpId, setSelectedPutUpId] = useState<'yard' | 'roll-22'>('yard');
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Reset selections cleanly whenever route changes to another product
  useEffect(() => {
    if (!product) return;
    setActiveGalleryIdx(0);
    setSelectedVariant(product.variants[0] || '');
    const defaultPutUp = product.putUpOptions[0];
    setSelectedPutUpId(defaultPutUp ? defaultPutUp.id : 'yard');
    setQty(product.priceByInquiry ? 1 : defaultPutUp?.id === 'roll-22' ? 1 : 22);
    setAddedFeedback(false);
  }, [product?.code]);

  const activePutUp = useMemo(() => {
    if (!product) return undefined;
    return (
      product.putUpOptions.find((opt) => opt.id === selectedPutUpId) ||
      product.putUpOptions[0]
    );
  }, [product, selectedPutUpId]);

  const totalYardsForInquiry = activePutUp ? activePutUp.yardsPerUnit * qty : qty;
  const unitPriceUsd = activePutUp?.priceUsd ?? product?.priceUsd ?? 0;
  const estimatedSubtotalUsd = unitPriceUsd * qty;

  const whatsappOrderUrl = useMemo(() => {
    if (!product) return SITE_SETTINGS.contact.primaryWhatsApp.url;

    const lines = [
      `Hello ${SITE_SETTINGS.businessName} (${SITE_SETTINGS.publicBrandName}),`,
      '',
      'I would like to order / request stock confirmation for:',
      `Product: ${product.name} (${product.code})`,
      `Category: ${product.categoryLabel}`,
      `Selected Variant: ${selectedVariant || product.variants[0] || 'Standard'}`,
      `Format / Put-Up: ${activePutUp?.label || product.priceUnit}`,
      `Quantity: ${qty} ${activePutUp?.unitLabel || product.priceUnit}${qty > 1 ? 's' : ''}${
        !product.priceByInquiry && activePutUp && activePutUp.yardsPerUnit > 1
          ? ` (${totalYardsForInquiry} yards total)`
          : ''
      }`,
    ];

    if (product.priceByInquiry) {
      lines.push('Pricing: Please quote sample pack & courier cost to my destination.');
    } else if (SITE_SETTINGS.pricingDisplayMode === 'indicative') {
      lines.push(
        `Indicative Estimate: USD ${estimatedSubtotalUsd.toFixed(2)} (FCA Indonesia, before packaging & shipping)`
      );
    }

    lines.push('', 'Please share availability, ruler-scale photos if applicable, and proforma quotation.');
    return `${SITE_SETTINGS.contact.primaryWhatsApp.url}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  }, [product, selectedVariant, activePutUp, qty, totalYardsForInquiry, estimatedSubtotalUsd]);

  if (!product) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-indigo">
          Product Not Found
        </h1>
        <p className="text-sm text-ink-muted">
          Explore our wholesale catalog of Yardage Motif, Yardage Non-Motif, and Sample Packs.
        </p>
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-indigo text-ivory rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const gallery = product.gallery;
  const activeSlide = gallery[activeGalleryIdx] || gallery[0];
  const frequentlyBought = getFrequentlyBoughtProducts(product);

  const handleAddToInquiry = () => {
    addItem(product.code, totalYardsForInquiry, selectedVariant);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2400);
  };

  const renderGallerySlide = (slide: typeof activeSlide) => {
    if (slide.type === 'photo' && slide.url && !failedImages[slide.id]) {
      return (
        <img
          src={slide.url}
          alt={slide.alt || product.name}
          referrerPolicy="no-referrer"
          onError={() =>
            setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
          }
          className={`w-full h-full object-cover ${
            slide.cinematic ? 'contrast-[1.06] saturate-[1.08] brightness-[0.98]' : ''
          }`}
        />
      );
    }

    return (
      <BatikMotifSvg
        motif={slide.motif || product.motifVisual}
        palette={slide.palette || product.paletteHexes}
        mode={slide.type === 'svg-closeup' ? 'closeup' : 'repeat'}
      />
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-muted overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-indigo">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/collection" className="hover:text-indigo">
          Collection
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Two-Column Product Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: 4-View Interactive Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-border bg-sand">
            {renderGallerySlide(activeSlide)}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent"
            />
            <p className="absolute bottom-3 left-3.5 right-3.5 text-xs text-ivory/95 leading-snug">
              {activeSlide.caption}
            </p>
          </div>

          <div
            className="grid grid-cols-4 gap-2 sm:gap-3"
            role="group"
            aria-label="Product gallery views"
          >
            {gallery.map((slide, idx) => {
              const isSelected = idx === activeGalleryIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  aria-label={`View ${slide.label}`}
                  aria-pressed={isSelected}
                  className={`relative aspect-[4/3] rounded-md overflow-hidden border-2 transition-all bg-sand focus-visible:outline-2 focus-visible:outline-copper ${
                    isSelected
                      ? 'border-copper ring-1 ring-copper/30'
                      : 'border-border opacity-80 hover:opacity-100'
                  }`}
                >
                  {renderGallerySlide(slide)}
                  <span className="absolute inset-x-0 bottom-0 bg-ink/65 text-ivory text-[10px] py-0.5 text-center truncate px-1">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Info, Variant Chips, Put-Up, WhatsApp CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-border pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-semibold text-copper">{product.badge}</span>
              <span aria-hidden="true" className="text-border">·</span>
              <span className="font-mono text-ink-muted tabular-nums">{product.code}</span>
              <span aria-hidden="true" className="text-border">·</span>
              <span className="text-ink-muted">{product.categoryLabel}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-indigo tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Dynamic Price */}
            <div className="pt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {product.priceByInquiry ? (
                <span className="text-2xl font-semibold text-indigo">
                  By inquiry{' '}
                  <span className="text-sm font-normal text-ink-muted">
                    / {product.priceUnit}
                  </span>
                </span>
              ) : SITE_SETTINGS.pricingDisplayMode === 'request' ? (
                <span className="text-2xl font-semibold text-indigo">
                  {SITE_SETTINGS.requestPricingLabel}
                </span>
              ) : (
                <>
                  <span className="text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                    USD {unitPriceUsd.toFixed(2)}
                    <span className="text-sm font-normal text-ink-muted">
                      /{activePutUp?.unitLabel || product.priceUnit}
                    </span>
                  </span>
                  {activePutUp?.id === 'yard' && (
                    <span className="text-xs text-ink-muted tabular-nums">
                      (USD {product.pricePerRollUsd.toFixed(2)} per {product.rollYards}-yd roll)
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="text-xs text-ink-muted leading-relaxed">
              {product.priceByInquiry
                ? 'Sample pack and DHL/courier rates confirmed per destination country.'
                : YARDAGE_REFERENCE_NOTES.pricingDisclaimer}
            </p>
          </div>

          <p className="text-sm sm:text-base text-ink leading-relaxed">
            {product.persuasiveDescription}
          </p>

          {/* Variant Selector Chips */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-indigo">
                Select Variant / Colorway:
              </span>
              <span className="text-ink font-medium">{selectedVariant}</span>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Colorway variants">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md border transition-colors ${
                      active
                        ? 'bg-indigo text-ivory border-indigo'
                        : 'bg-ivory text-ink border-border hover:border-indigo/50'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Put-Up Selector (By the Yard vs 22-Yd Continuous Roll) */}
          {product.putUpOptions.length > 1 && (
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-indigo">
                Select Put-Up Format:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.putUpOptions.map((opt) => {
                  const active = selectedPutUpId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedPutUpId(opt.id);
                        setQty(opt.id === 'roll-22' ? 1 : 22);
                      }}
                      className={`p-3 text-left rounded-md border transition-colors ${
                        active
                          ? 'bg-sand border-indigo ring-1 ring-indigo/20'
                          : 'bg-ivory border-border hover:border-indigo/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-indigo">
                          {opt.label}
                        </span>
                        {SITE_SETTINGS.pricingDisplayMode === 'indicative' && (
                          <span className="text-xs font-semibold text-ink tabular-nums">
                            USD {opt.priceUsd.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                        {opt.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Primary WhatsApp Action Box */}
          <div className="bg-sand-light border border-border rounded-lg p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center border border-border rounded-md bg-ivory">
                <label
                  htmlFor="pdp-qty"
                  className="px-3 text-xs font-medium text-ink-muted whitespace-nowrap"
                >
                  Qty ({activePutUp?.unitLabel || product.priceUnit}s)
                </label>
                <input
                  id="pdp-qty"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-20 py-2.5 px-2 text-sm text-ink bg-transparent border-l border-border tabular-nums focus:outline-none"
                />
              </div>

              {!product.priceByInquiry &&
                SITE_SETTINGS.pricingDisplayMode === 'indicative' && (
                  <div className="text-right">
                    <p className="text-[11px] text-ink-muted">Indicative estimate</p>
                    <p className="text-base font-semibold text-indigo tabular-nums">
                      USD {estimatedSubtotalUsd.toFixed(2)}
                      {activePutUp && activePutUp.yardsPerUnit > 1 && (
                        <span className="text-xs font-normal text-ink-muted ml-1">
                          ({totalYardsForInquiry} yd)
                        </span>
                      )}
                    </p>
                  </div>
                )}
            </div>

            {/* Primary CTA: Order via WhatsApp */}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Order via WhatsApp</span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddToInquiry}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                  addedFeedback || hasItem(product.code)
                    ? 'bg-indigo text-ivory border-indigo'
                    : 'bg-ivory text-indigo border-indigo/30 hover:bg-sand'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added to Inquiry</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Export Inquiry</span>
                  </>
                )}
              </button>

              <Link
                to={`/samples?product=${product.code}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium text-indigo bg-ivory hover:bg-sand border border-border rounded-md transition-colors whitespace-nowrap"
              >
                <Package className="w-3.5 h-3.5" />
                <span>Request Samples</span>
              </Link>
            </div>
          </div>

          {/* Important Info: Guarantee, Shipping & Confirmation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 bg-ivory border border-border rounded-lg space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-indigo">
                <ShieldCheck className="w-4 h-4 text-copper shrink-0" />
                <span>Quality Guarantee</span>
              </div>
              <p className="text-ink-muted leading-relaxed">
                Every roll checked on full-width tables against the approved swatch. Report
                verified defects within 14 days of arrival with roll tags for review.
              </p>
            </div>

            <div className="p-4 bg-ivory border border-border rounded-lg space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-indigo">
                <Truck className="w-4 h-4 text-copper shrink-0" />
                <span>Shipping &amp; Export</span>
              </div>
              <p className="text-ink-muted leading-relaxed">
                Quoted indicative FCA Indonesia from Solo Baru. Worldwide air courier or sea
                freight consolidation confirmed per proforma quotation.
              </p>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="space-y-3 pt-2">
            <h2 className="font-display text-xl font-semibold text-indigo">
              Technical Specifications
            </h2>
            <dl className="divide-y divide-border border-y border-border text-xs sm:text-sm">
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Composition</dt>
                <dd className="col-span-2 font-medium text-ink">{product.composition}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Technique</dt>
                <dd className="col-span-2 text-ink">{product.technique}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Finished Width</dt>
                <dd className="col-span-2 text-ink tabular-nums">
                  {product.widthSpec} ({product.widthCmApprox})
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Reference GSM</dt>
                <dd className="col-span-2 text-ink tabular-nums">{product.referenceGsm}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Roll Put-Up</dt>
                <dd className="col-span-2 text-ink tabular-nums">{product.rollLengthNote}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-3">
                <dt className="text-ink-muted">Typical Use</dt>
                <dd className="col-span-2 text-ink">{product.typicalUse}</dd>
              </div>
            </dl>
            <p className="text-xs text-ink-muted leading-relaxed">
              {product.buyerConfirmationNote} {YARDAGE_REFERENCE_NOTES.conversionLine}
            </p>
          </div>
        </div>
      </div>

      {/* How to Order: 4-Step Block */}
      <section aria-labelledby="how-to-order-heading" className="pt-10 border-t border-border space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-copper">Simple Wholesale Workflow</p>
          <h2 id="how-to-order-heading" className="font-display text-2xl sm:text-3xl font-semibold text-indigo">
            How to Order
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {HOW_TO_ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 bg-sand-light border border-border rounded-lg space-y-2"
            >
              <span className="font-mono text-xs font-semibold text-copper tabular-nums">
                {item.step}.
              </span>
              <h3 className="font-display text-lg font-semibold text-indigo">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Bought Together (3 Cards) */}
      <section aria-labelledby="fbt-heading" className="pt-10 border-t border-border space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-medium text-copper">Recommended Pairing</p>
            <h2 id="fbt-heading" className="font-display text-2xl sm:text-3xl font-semibold text-indigo">
              Frequently Bought Together
            </h2>
          </div>
          <Link
            to="/collection"
            className="text-xs font-medium text-indigo hover:text-copper underline underline-offset-4"
          >
            View full catalog
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          {frequentlyBought.map((item) => (
            <ProductCard key={item.code} product={item} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
