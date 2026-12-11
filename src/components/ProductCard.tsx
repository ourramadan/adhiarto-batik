import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { Product } from '../data/products';
import { ProductVisualFrame } from './BatikVisual';
import { PriceDisplay } from './PriceDisplay';
import { useInquiry } from '../context/InquiryContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, hasItem, lastAddedCode } = useInquiry();
  const isInInquiry = hasItem(product.code);
  const justAdded = lastAddedCode === product.code;

  return (
    <article className="group flex flex-col bg-sand-light border border-border rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-copper"
      >
        <ProductVisualFrame
          imageUrl={product.imageUrl}
          imageAlt={product.imageAlt}
          imageLabel={product.imageLabel}
          motif={product.motifVisual}
          palette={product.paletteHexes}
          title={product.name}
          allowToggle={true}
        />
      </Link>

      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div>
          {/* Zero-pill quiet metadata line */}
          <div className="flex items-center gap-2 text-xs text-ink-muted mb-1.5">
            <span className="font-mono font-medium text-indigo tabular-nums">
              {product.code}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.application}</span>
          </div>

          <h3 className="font-display text-lg font-semibold text-ink leading-snug">
            <Link
              to={`/products/${product.slug}`}
              className="hover:text-copper transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <dl className="mt-3 space-y-1 text-xs text-ink-muted border-t border-border/70 pt-3">
            <div className="flex justify-between gap-2">
              <dt className="shrink-0 text-ink-muted">Fabric</dt>
              <dd className="text-right text-ink font-medium truncate">
                {product.composition}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="shrink-0 text-ink-muted">Construction</dt>
              <dd className="text-right text-ink tabular-nums truncate">
                {product.construction}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="shrink-0 text-ink-muted">Dimensions</dt>
              <dd className="text-right text-ink tabular-nums truncate">
                {product.finishedDimensions}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 border-t border-border/70 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <PriceDisplay priceUsd={product.priceUsd} priceUnit={product.priceUnit} />
            <span className="text-[11px] text-ink-muted">FCA Indonesia</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="flex-1 inline-flex items-center justify-center px-3 py-2.5 min-h-[42px] text-xs font-medium text-indigo border border-indigo/30 bg-ivory hover:bg-sand rounded-md transition-colors whitespace-nowrap"
            >
              View Specifications
            </Link>
            <button
              type="button"
              onClick={() => addItem(product.code, 1)}
              aria-label={`Add ${product.name} to export inquiry`}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                justAdded || isInInquiry
                  ? 'bg-indigo text-ivory'
                  : 'bg-copper text-ivory hover:bg-copper-dark'
              }`}
            >
              {justAdded || isInInquiry ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{justAdded ? 'Added' : 'In Inquiry'}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
