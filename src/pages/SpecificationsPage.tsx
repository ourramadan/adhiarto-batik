import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { PriceDisplay } from '../components/PriceDisplay';

export function SpecificationsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="space-y-3 border-b border-border pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">Technical Buyer Reference</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Fabric Construction, Width &amp; Specification Guide
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Reference guide to cotton yarn counts, thread density, finished dimensions, GSM
          weight, and wholesale sales units across the Adhi Arto export catalog.
        </p>
      </div>

      {/* Core Technical Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Yarn Count &amp; Cotton Grades
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">40s / Prima Cotton:</strong> Standard crisp 40s
            yarn suitable for durable quilting cotton (Q02) and breathable shirting (M01,
            90×70 construction).
          </p>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">50s / Primisima &amp; Combed:</strong> Finer 50s
            combed cotton (133×72 construction) offering higher thread density, smoother
            surface definition, and crisp piecing for premium quilting (Q01, Q04) and fine
            batik shirts (M02).
          </p>
        </div>

        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Fabric Construction &amp; GSM
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">133×72 Plain Weave:</strong> 133 warp ends × 72
            weft picks per inch, balanced for needle penetration and wax-resist clarity.
          </p>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">Reference GSM:</strong> Combed 50s×50s cotton (Q04)
            measures approximately 105 g/m², subject to buyer sample measurement and wash
            testing.
          </p>
        </div>

        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Widths &amp; Sales Units
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">Yardage &amp; Precuts:</strong> Quilting yardage is
            proposed at 44–45 in finished width (priced per yard). Precuts ship per pack (42
            squares or 40 strips).
          </p>
          <p className="text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">Apparel &amp; Longyi:</strong> Shirt cuts (210 × 110
            cm) and sewn Paso/Htamein (200 × 80 cm) are priced per piece; flat panels per
            panel. Continuous meterage is quoted on request.
          </p>
        </div>
      </div>

      {/* Full Comparison Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-indigo">
            Complete Catalog Specification Matrix
          </h2>
          <p className="text-xs text-ink-muted">
            {SITE_SETTINGS.pricingDisplayMode === 'indicative'
              ? SITE_SETTINGS.pricingDisclaimer
              : 'Request pricing for volume orders.'}
          </p>
        </div>

        <div className="overflow-x-auto border border-border rounded-lg bg-ivory">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-sand border-b border-border text-xs font-semibold text-indigo">
                <th className="py-3.5 px-4 whitespace-nowrap">Code</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Product Name</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Composition</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Construction</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Proposed Dimensions</th>
                <th className="py-3.5 px-4 whitespace-nowrap text-right">Indicative Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PRODUCTS.map((p) => (
                <tr key={p.code} className="hover:bg-sand-light transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs font-medium text-copper tabular-nums whitespace-nowrap">
                    {p.code}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-indigo">
                    <Link
                      to={`/products/${p.slug}`}
                      className="hover:text-copper underline-offset-4 hover:underline"
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-ink-muted">{p.composition}</td>
                  <td className="py-3.5 px-4 text-ink tabular-nums">{p.construction}</td>
                  <td className="py-3.5 px-4 text-ink tabular-nums">
                    {p.finishedDimensions}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <PriceDisplay priceUsd={p.priceUsd} priceUnit={p.priceUnit} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/samples"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
        >
          <span>Request Physical Samples</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/inquiry"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
        >
          <span>Build Export Inquiry</span>
        </Link>
      </div>
    </div>
  );
}
