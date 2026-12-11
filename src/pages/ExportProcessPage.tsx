import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_SETTINGS } from '../config/siteSettings';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Quality Control',
    description:
      'Review fabric shade, construction, width and finished measurements against the approved sample.',
    details:
      'Every production batch is checked on inspection tables in Solo Baru for wax-resist crispness, dye uniformity, usable selvedge-to-selvedge width, and garment seam integrity before folding or rolling.',
  },
  {
    number: '02',
    title: 'Packaging',
    description:
      'Confirm bolt length, pack counts, labels and carton requirements.',
    details:
      'Quilting yardage can be folded on bolts or rolled per buyer preference; precuts are banded in 42-square or 40-strip sets; shirting and longyi pieces are individually packed with agreed export carton markings.',
  },
  {
    number: '03',
    title: 'Export Documentation',
    description:
      'Confirm the shipment terms and documentation required for the destination.',
    details:
      'We prepare commercial invoice, packing list, and destination-specific documentation (such as Certificate of Origin where required) aligned with your customs broker instructions.',
  },
  {
    number: '04',
    title: 'Worldwide Shipping',
    description:
      'Agree on the handover point and shipping arrangements for your order.',
    details:
      'Pricing baselines are quoted indicative FCA Indonesia. Exact handover point, air courier or sea freight consolidation, and dispatch schedule are confirmed in your final proforma quotation.',
  },
];

export function ExportProcessPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <div className="space-y-3 border-b border-border pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">
          {SITE_SETTINGS.trustedPartnersClaimApproved
            ? SITE_SETTINGS.trustedPartnersText
            : SITE_SETTINGS.exportWelcomeText}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          From Quality Control to Shipping
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          A transparent workflow from initial sample approval to export carton dispatch for
          quilting importers, textile distributors, and apparel wholesalers.
        </p>
      </div>

      {/* Four Numbered Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.number}
            className="p-6 sm:p-8 bg-sand-light border border-border rounded-lg space-y-3"
          >
            <span className="font-mono text-sm font-medium text-copper tabular-nums">
              {step.number}.
            </span>
            <h2 className="font-display text-2xl font-semibold text-indigo">
              {step.title}
            </h2>
            <p className="text-base font-medium text-ink leading-relaxed">
              {step.description}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed pt-1">{step.details}</p>
          </div>
        ))}
      </div>

      {/* Commercial Terms Confirmed in Final Quotation */}
      <div className="bg-ivory border border-border rounded-lg p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-2xl font-semibold text-indigo">
          Confirmed in Your Final Quotation
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div className="space-y-1.5">
            <p className="font-semibold text-ink">Minimum Order Quantity (MOQ)</p>
            <p className="text-ink-muted leading-relaxed">
              {SITE_SETTINGS.commercialNotes.moq}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-ink">Production Lead Time</p>
            <p className="text-ink-muted leading-relaxed">
              {SITE_SETTINGS.commercialNotes.leadTime}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-ink">Confirmed Test Results</p>
            <p className="text-ink-muted leading-relaxed">
              {SITE_SETTINGS.commercialNotes.testResults}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-ink">FCA Handover Point</p>
            <p className="text-ink-muted leading-relaxed">
              {SITE_SETTINGS.commercialNotes.fcaPoint}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          to="/samples"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
        >
          <span>Request Evaluation Samples</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/inquiry"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
        >
          <span>Start Export Inquiry</span>
        </Link>
      </div>
    </div>
  );
}
