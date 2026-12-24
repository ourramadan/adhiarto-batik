import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, YARDAGE_REFERENCE_NOTES } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { PriceDisplay } from '../components/PriceDisplay';

export function SpecificationsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="space-y-3 border-b border-border pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">Technical Buyer Reference</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Yardage Width, GSM &amp; Roll Length Guide
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Clear measurement reference for Adhi Arto’s two core export fabric lines:
          Patterned Batik Fabric by the Yard (Yardage Motif) and Solid &amp; Tonal Cotton
          Fabric by the Yard (Yardage Non-Motif).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Yardage &amp; Width
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {YARDAGE_REFERENCE_NOTES.conversionLine}
          </p>
        </div>

        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Continuous Roll Put-Up
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {YARDAGE_REFERENCE_NOTES.rollLengthLine}
          </p>
        </div>

        <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Motif Scale &amp; Swatches
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {YARDAGE_REFERENCE_NOTES.swatchGuidance}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-indigo">
            Core Product Specification Matrix
          </h2>
          <p className="text-xs text-ink-muted">
            {YARDAGE_REFERENCE_NOTES.pricingDisclaimer}
          </p>
        </div>

        <div className="overflow-x-auto border border-border rounded-lg bg-ivory">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-sand border-b border-border text-xs font-semibold text-indigo">
                <th className="py-3.5 px-4 whitespace-nowrap">Code</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Product</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Composition</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Width</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Reference GSM</th>
                <th className="py-3.5 px-4 whitespace-nowrap text-right">Per Yard</th>
                <th className="py-3.5 px-4 whitespace-nowrap text-right">22-Yd Roll</th>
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
                      {p.localLabel} — {p.name}
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-ink-muted">{p.composition}</td>
                  <td className="py-3.5 px-4 text-ink tabular-nums whitespace-nowrap">
                    {p.widthSpec} ({p.widthCmApprox})
                  </td>
                  <td className="py-3.5 px-4 text-ink tabular-nums">{p.referenceGsm}</td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <PriceDisplay
                      priceUsd={p.priceUsd}
                      priceUnit={p.priceUnit}
                      priceByInquiry={p.priceByInquiry}
                      size="sm"
                    />
                  </td>
                  <td className="py-3.5 px-4 text-right font-medium text-ink tabular-nums whitespace-nowrap">
                    {p.priceByInquiry
                      ? 'By inquiry'
                      : SITE_SETTINGS.pricingDisplayMode === 'indicative'
                        ? `USD ${p.pricePerRollUsd.toFixed(2)}`
                        : SITE_SETTINGS.requestPricingLabel}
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
