import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE_SETTINGS } from '../config/siteSettings';

export function ContactPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="space-y-3 border-b border-border pb-8 max-w-2xl">
        <p className="text-xs font-medium text-copper">{SITE_SETTINGS.businessName}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Contact Our Export Desk
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Connect directly with our Solo Baru workshop for wholesale orders, sample dispatch,
          or custom motif development.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-sand-light border border-border rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-ink-muted">Business Entity</p>
            <p className="font-display text-2xl font-semibold text-indigo">
              {SITE_SETTINGS.businessName}
            </p>
            <p className="text-sm text-ink-muted">({SITE_SETTINGS.publicBrandName})</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-border">
            <p className="text-xs font-medium text-ink-muted">Workshop &amp; Export Address</p>
            <p className="text-base text-ink flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-copper shrink-0 mt-1" />
              <span>{SITE_SETTINGS.contact.address}</span>
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-border">
            <p className="text-xs font-medium text-ink-muted">Email</p>
            <a
              href={SITE_SETTINGS.contact.emailHref}
              className="inline-flex items-center gap-2.5 text-base font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              <Mail className="w-4 h-4 text-copper shrink-0" />
              <span>{SITE_SETTINGS.contact.email}</span>
            </a>
          </div>
        </div>

        <div className="bg-sand-light border border-border rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-copper">
              {SITE_SETTINGS.contact.primaryWhatsApp.label}
            </p>
            <p className="font-display text-xl font-semibold text-indigo tabular-nums">
              {SITE_SETTINGS.contact.primaryWhatsApp.display}
            </p>
            <p className="text-xs text-ink-muted">
              Primary channel for wholesale inquiries, proforma quotations, and sample tracking.
            </p>
            <div className="pt-2">
              <a
                href={SITE_SETTINGS.contact.primaryWhatsApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-indigo text-ivory hover:bg-indigo-dark rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on Primary WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="space-y-2 pt-5 border-t border-border">
            <p className="text-xs font-medium text-ink-muted">
              {SITE_SETTINGS.contact.secondaryWhatsApp.label}
            </p>
            <p className="font-display text-lg font-semibold text-ink tabular-nums">
              {SITE_SETTINGS.contact.secondaryWhatsApp.display}
            </p>
            <a
              href={SITE_SETTINGS.contact.secondaryWhatsApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message Alternate WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-ivory border border-border rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-indigo">
            Ready to prepare a formal product inquiry?
          </h2>
          <p className="text-sm text-ink-muted">
            Select products, specify dimensions and delivery targets, and generate an English
            summary for WhatsApp or email.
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
    </div>
  );
}
