import { SITE_SETTINGS } from '../config/siteSettings';

interface PriceDisplayProps {
  priceUsd: number;
  priceUnit: string;
  priceByInquiry?: boolean;
  showDisclaimer?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceDisplay({
  priceUsd,
  priceUnit,
  priceByInquiry = false,
  showDisclaimer = false,
  size = 'md',
}: PriceDisplayProps) {
  const isRequestOnly = SITE_SETTINGS.pricingDisplayMode === 'request' || priceByInquiry;

  const textSize =
    size === 'lg'
      ? 'text-2xl font-semibold'
      : size === 'sm'
        ? 'text-sm font-semibold'
        : 'text-base font-semibold';

  if (isRequestOnly) {
    return (
      <div>
        <span className={`${textSize} text-indigo`}>
          {priceByInquiry ? 'By inquiry' : SITE_SETTINGS.requestPricingLabel}
          {priceByInquiry && (
            <span className="text-xs font-normal text-ink-muted"> / {priceUnit}</span>
          )}
        </span>
        {showDisclaimer && (
          <p className="mt-1 text-xs text-ink-muted leading-relaxed">
            {priceByInquiry
              ? 'Unit price confirmed per project specifications, dimensions, finishing, and order volume.'
              : SITE_SETTINGS.pricingDisclaimer}
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <span className={`${textSize} text-ink tabular-nums`}>
        USD {priceUsd.toFixed(2)}
        <span className="font-normal text-ink-muted">/{priceUnit}</span>
      </span>
      {showDisclaimer && (
        <p className="mt-1 text-xs text-ink-muted leading-relaxed">
          {SITE_SETTINGS.pricingDisclaimer}
        </p>
      )}
    </div>
  );
}
