import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { BatikMotifSvg } from './BatikVisual';
import { PriceDisplay } from './PriceDisplay';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const firstGallery = product.gallery[0];
  const isCinematic = Boolean(firstGallery?.cinematic);

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col bg-sand-light border border-border rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
    >
      {/* Visual Area: Clean photo without cluttered overlaid controls on 2-col mobile */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-sand">
        {!imgFailed ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
              isCinematic ? 'contrast-[1.06] saturate-[1.08] brightness-[0.98]' : ''
            }`}
          />
        ) : (
          <BatikMotifSvg
            motif={product.motifVisual}
            palette={product.paletteHexes}
            mode="repeat"
          />
        )}
      </div>

      {/* Content Area */}
      <div className={`flex-1 flex flex-col justify-between gap-2.5 sm:gap-3.5 ${compact ? 'p-3 sm:p-4' : 'p-3 sm:p-5'}`}>
        <div className="space-y-1 sm:space-y-1.5">
          {/* Quiet unboxed badge & product code */}
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] leading-tight">
            <span className="font-semibold text-copper">{product.badge}</span>
            <span className="hidden sm:inline font-mono text-ink-muted tabular-nums">
              {product.code}
            </span>
          </div>

          <h3 className="font-display text-sm sm:text-lg font-semibold text-indigo leading-snug group-hover:text-copper transition-colors line-clamp-2">
            {product.name}
          </h3>

          {!compact && (
            <p className="hidden sm:block text-xs text-ink-muted leading-relaxed line-clamp-2">
              {product.summary}
            </p>
          )}
        </div>

        <div className="space-y-2.5 pt-2 border-t border-border/70">
          {/* Price row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2">
            <PriceDisplay
              priceUsd={product.priceUsd}
              priceUnit={product.priceUnit}
              priceByInquiry={product.priceByInquiry}
              size={compact ? 'sm' : 'md'}
            />
            {!product.priceByInquiry && (
              <span className="text-[11px] text-ink-muted tabular-nums">
                USD {product.pricePerRollUsd.toFixed(2)}/roll
              </span>
            )}
          </div>

          {/* Small variant chips */}
          <div className="flex flex-wrap gap-1 sm:gap-1.5" aria-label="Available variants">
            {product.variants.slice(0, 3).map((variant) => (
              <span
                key={variant}
                className="inline-block px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] text-ink bg-ivory border border-border rounded"
              >
                {variant}
              </span>
            ))}
            {product.variants.length > 3 && (
              <span className="inline-block px-1.5 py-0.5 text-[10px] sm:text-[11px] text-ink-muted">
                +{product.variants.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
