import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { SITE_SETTINGS } from '../config/siteSettings';
import { FaqAccordion } from '../components/TrustAndFaq';

export function ContactPage() {
  const defaultWaUrl = `${SITE_SETTINGS.contact.primaryWhatsApp.url}?text=${encodeURIComponent(
    `Hello ${SITE_SETTINGS.businessName}, I would like to inquire about wholesale Batik Cap yardage.`
  )}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="space-y-3 border-b border-border pb-8 max-w-2xl">
        <p className="text-xs font-medium text-copper">{SITE_SETTINGS.businessName}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Contact Our Export Desk
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Connect directly with our Solo Baru workshop for wholesale orders, swatch dispatch,
          or continuous 22-yard roll availability.
        </p>
      </div>

      {/* Direct Contact Cards + Response Hours SLA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-sand-light border border-border rounded-lg p-6 space-y-5">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-copper">
              {SITE_SETTINGS.contact.primaryWhatsApp.label}
            </p>
            <p className="font-display text-xl font-semibold text-indigo tabular-nums">
              {SITE_SETTINGS.contact.primaryWhatsApp.display}
            </p>
            <p className="text-xs text-ink-muted leading-relaxed">
              Primary WhatsApp for wholesale quotations, motif photos, and order tracking.
            </p>
            <div className="pt-2">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-border">
            <p className="text-xs font-medium text-ink-muted">
              {SITE_SETTINGS.contact.secondaryWhatsApp.label}
            </p>
            <a
              href={SITE_SETTINGS.contact.secondaryWhatsApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper tabular-nums underline underline-offset-4"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{SITE_SETTINGS.contact.secondaryWhatsApp.display}</span>
            </a>
          </div>
        </div>

        <div className="bg-sand-light border border-border rounded-lg p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-copper">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Response Hours &amp; SLA</span>
            </div>
            <p className="font-display text-xl font-semibold text-indigo">
              {SITE_SETTINGS.contact.businessHours}
            </p>
          </div>

          <dl className="space-y-3 pt-3 border-t border-border text-xs">
            <div className="space-y-0.5">
              <dt className="font-semibold text-ink">WhatsApp Response SLA</dt>
              <dd className="text-ink-muted leading-relaxed">
                {SITE_SETTINGS.contact.slaWhatsApp}
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className="font-semibold text-ink">Email Response SLA</dt>
              <dd className="text-ink-muted leading-relaxed">
                {SITE_SETTINGS.contact.slaEmail}
              </dd>
            </div>
          </dl>

          <div className="pt-2 border-t border-border">
            <a
              href={SITE_SETTINGS.contact.emailHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              <Mail className="w-4 h-4 text-copper shrink-0" />
              <span>{SITE_SETTINGS.contact.email}</span>
            </a>
          </div>
        </div>

        <div className="bg-sand-light border border-border rounded-lg p-6 space-y-4 md:col-span-2 lg:col-span-1">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-ink-muted">Business Entity</p>
            <p className="font-display text-xl font-semibold text-indigo">
              {SITE_SETTINGS.businessName}
            </p>
            <p className="text-xs text-ink-muted">({SITE_SETTINGS.publicBrandName})</p>
          </div>

          <div className="space-y-2 pt-3 border-t border-border">
            <p className="text-xs font-medium text-ink-muted">Workshop &amp; Export Address</p>
            <p className="text-sm text-ink flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-copper shrink-0 mt-1" />
              <span>{SITE_SETTINGS.contact.address}</span>
            </p>
          </div>

          <div className="pt-2">
            <a
              href={SITE_SETTINGS.contact.mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              <span>Open Solo Baru in OpenStreetMap</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Embedded Workshop Location Map (OpenStreetMap, zero API key required) */}
      <section aria-labelledby="map-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="map-heading" className="font-display text-2xl font-semibold text-indigo">
            Solo Baru Location Map
          </h2>
          <span className="text-xs text-ink-muted">Central Java, Indonesia</span>
        </div>

        <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-lg overflow-hidden border border-border bg-sand">
          <iframe
            title="Map of Solo Baru, Central Java — UD Adhi Arto"
            src={SITE_SETTINGS.contact.mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Formal Inquiry CTA Banner */}
      <div className="bg-ivory border border-border rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Ready to prepare a formal product inquiry?
          </h2>
          <p className="text-sm text-ink-muted">
            Select Yardage Motif or Yardage Non-Motif, specify roll lengths, and generate an
            English summary for WhatsApp or email.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/inquiry"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors whitespace-nowrap"
          >
            <span>Export Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/samples"
            className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors whitespace-nowrap"
          >
            <span>Request Samples</span>
          </Link>
        </div>
      </div>

      {/* 5-Item FAQ on Contact Page */}
      <div className="pt-4 border-t border-border">
        <FaqAccordion standalone />
      </div>
    </div>
  );
}
