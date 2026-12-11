import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Package, Plus } from 'lucide-react';
import { PRODUCTS, getProductBySlugOrCode } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { BatikMotifSvg, ProductVisualFrame } from '../components/BatikVisual';
import { PriceDisplay } from '../components/PriceDisplay';
import { useInquiry } from '../context/InquiryContext';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem, hasItem } = useInquiry();
  const [qty, setQty] = useState(10);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const product = slug ? getProductBySlugOrCode(slug) : undefined;

  if (!product) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-indigo">
          Product Not Found
        </h1>
        <p className="text-sm text-ink-muted">
          The requested batik specification could not be found in the current export catalog.
        </p>
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-indigo text-ivory rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Collection</span>
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.code !== product.code
  ).slice(0, 3);

  const handleAddToInquiry = () => {
    addItem(product.code, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  const handleAddAndGoToInquiry = () => {
    addItem(product.code, qty);
    navigate(`/inquiry?product=${product.code}`);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-muted">
        <Link to="/" className="hover:text-indigo">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/collection" className="hover:text-indigo">
          Collection
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium truncate">
          {product.code} — {product.name}
        </span>
      </nav>

      {/* Two-Column Contiguous Specification & Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Studio Photography + Full Repeat & Close-up Inspection */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-lg overflow-hidden border border-border">
            <ProductVisualFrame
              imageUrl={product.imageUrl}
              imageAlt={product.imageAlt}
              imageLabel={product.imageLabel}
              motif={product.motifVisual}
              palette={product.paletteHexes}
              title={product.name}
              allowToggle={true}
              defaultView="studio"
            />
          </div>

          {/* Dedicated side-by-side Full Repeat & Close-Up cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border rounded-lg overflow-hidden bg-sand-light">
              <div className="aspect-[4/3]">
                <BatikMotifSvg
                  motif={product.motifVisual}
                  palette={product.paletteHexes}
                  mode="repeat"
                />
              </div>
              <p className="px-3 py-2 text-xs text-ink-muted border-t border-border">
                Full motif repeat reference
              </p>
            </div>
            <div className="border border-border rounded-lg overflow-hidden bg-sand-light">
              <div className="aspect-[4/3]">
                <BatikMotifSvg
                  motif={product.motifVisual}
                  palette={product.paletteHexes}
                  mode="closeup"
                />
              </div>
              <p className="px-3 py-2 text-xs text-ink-muted border-t border-border">
                Weave &amp; wax-resist close-up
              </p>
            </div>
          </div>
        </div>

        {/* Right: Product Specifications & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-border pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-mono font-medium text-copper tabular-nums">
                {product.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{product.marketPriority}</span>
              <span aria-hidden="true">·</span>
              <span>{product.application}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
              {product.name}
            </h1>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed pt-1">
              {product.summary}
            </p>
          </div>

          {/* Price & Actions Module */}
          <div className="bg-sand-light border border-border rounded-lg p-5 space-y-4">
            <PriceDisplay
              priceUsd={product.priceUsd}
              priceUnit={product.priceUnit}
              showDisclaimer={true}
              size="lg"
            />

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center border border-border rounded-md bg-ivory">
                <label
                  htmlFor="pdp-qty"
                  className="px-3 text-xs font-medium text-ink-muted whitespace-nowrap"
                >
                  Qty ({product.priceUnit}s)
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

              <button
                type="button"
                onClick={handleAddToInquiry}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  addedFeedback
                    ? 'bg-indigo text-ivory'
                    : 'bg-copper text-ivory hover:bg-copper-dark'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Inquiry</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Inquiry</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/samples?product=${product.code}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium text-indigo bg-ivory hover:bg-sand border border-indigo/30 rounded-md transition-colors whitespace-nowrap"
              >
                <Package className="w-3.5 h-3.5" />
                <span>Request Samples</span>
              </Link>

              <button
                type="button"
                onClick={handleAddAndGoToInquiry}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-medium text-indigo hover:text-copper bg-ivory hover:bg-sand border border-border rounded-md transition-colors whitespace-nowrap"
              >
                <span>
                  {hasItem(product.code) ? 'Open Export Inquiry' : 'Inquire Now'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Detailed Technical Specifications */}
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-indigo">
              Technical Specifications
            </h2>
            <dl className="divide-y divide-border border-y border-border text-sm">
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Product Code</dt>
                <dd className="col-span-2 font-mono font-medium text-ink tabular-nums">
                  {product.code}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Composition</dt>
                <dd className="col-span-2 text-ink font-medium">{product.composition}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Technique</dt>
                <dd className="col-span-2 text-ink">{product.technique}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Construction</dt>
                <dd className="col-span-2 text-ink tabular-nums">{product.construction}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Finished Dimensions</dt>
                <dd className="col-span-2 text-ink tabular-nums">
                  {product.finishedDimensions}
                </dd>
              </div>
              {product.weightGsm && (
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="text-ink-muted">Reference Weight</dt>
                  <dd className="col-span-2 text-ink tabular-nums">{product.weightGsm}</dd>
                </div>
              )}
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Price Unit</dt>
                <dd className="col-span-2 text-ink">Per {product.priceUnit} (FCA Indonesia)</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Application</dt>
                <dd className="col-span-2 text-ink">{product.application}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Motif &amp; Palette</dt>
                <dd className="col-span-2 text-ink">{product.motifSummary}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-ink-muted">Sample Formats</dt>
                <dd className="col-span-2 text-ink">{product.sampleOptions.join(', ')}</dd>
              </div>
            </dl>
          </div>

          {/* Buyer Confirmation & Commercial Notes */}
          <div className="bg-ivory border border-border rounded-lg p-5 space-y-3 text-xs text-ink-muted leading-relaxed">
            <p className="font-semibold text-ink text-sm">
              Sampling, MOQ &amp; Quotation Notes
            </p>
            <p>{product.buyerConfirmationNote}</p>
            {product.continuousMeterNote && <p>{product.continuousMeterNote}</p>}
            <ul className="space-y-1 pt-2 border-t border-border/70">
              <li>
                <span className="font-medium text-ink">MOQ &amp; Lead Time:</span>{' '}
                {SITE_SETTINGS.commercialNotes.moq} {SITE_SETTINGS.commercialNotes.leadTime}
              </li>
              <li>
                <span className="font-medium text-ink">Confirmed Test Results:</span>{' '}
                {SITE_SETTINGS.commercialNotes.testResults}
              </li>
              <li>
                <span className="font-medium text-ink">FCA Handover Point:</span>{' '}
                {SITE_SETTINGS.commercialNotes.fcaPoint}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-border space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-indigo">
              More in {product.categoryLabel}
            </h2>
            <Link
              to={`/collection?category=${product.category}`}
              className="text-sm font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              View Category
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.code}
                to={`/products/${item.slug}`}
                className="p-5 bg-sand-light border border-border rounded-lg hover:border-indigo/40 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-mono text-indigo font-medium">{item.code}</span>
                  <span>{item.finishedDimensions}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-indigo">
                  {item.name}
                </h3>
                <p className="text-xs text-ink-muted">{item.construction}</p>
                <div className="pt-2">
                  <PriceDisplay
                    priceUsd={item.priceUsd}
                    priceUnit={item.priceUnit}
                    size="sm"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
