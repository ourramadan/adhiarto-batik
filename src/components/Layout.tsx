import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_SETTINGS } from '../config/siteSettings';
import { useInquiry } from '../context/InquiryContext';

const PRIMARY_NAV = [
  { label: 'About', to: '/about' },
  { label: 'Collection', to: '/collection' },
  { label: 'Export Process', to: '/export-process' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalLines } = useInquiry();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const activeCerts = [
    SITE_SETTINGS.certifications.sustainable,
    SITE_SETTINGS.certifications.halal,
  ].filter((c) => c.enabled);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-indigo whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
          >
            {SITE_SETTINGS.publicBrandName}
          </Link>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-ink-muted"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper ${
                    isActive
                      ? 'text-indigo border-copper'
                      : 'border-transparent hover:text-indigo hover:border-border'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary sticky action + mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/inquiry"
              className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-ivory bg-copper hover:bg-copper-dark rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
            >
              Export Inquiry{totalLines > 0 ? ` (${totalLines})` : ''}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-indigo hover:bg-sand rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-copper"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-border bg-ivory px-4 py-4 space-y-1"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3 px-2 text-base font-medium text-ink hover:text-copper border-b border-border/60"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/specifications"
                className="py-3 px-2 text-sm font-medium text-ink-muted hover:text-copper border-b border-border/60"
              >
                Fabric Specifications Guide
              </Link>
              <Link
                to="/samples"
                className="py-3 px-2 text-sm font-medium text-ink-muted hover:text-copper"
              >
                Request Samples
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-indigo text-ivory mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-ivory/15">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-semibold tracking-tight text-ivory">
                {SITE_SETTINGS.publicBrandName}
              </p>
              <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
                {SITE_SETTINGS.businessName} · {SITE_SETTINGS.location}. Hand-stamped
                patterned Batik Cap and coordinating solid or tonal cotton yardage for
                wholesale buyers.
              </p>
              <p className="text-xs text-ivory/70">
                {SITE_SETTINGS.contact.address}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-ivory/70">Navigation</p>
              <ul className="space-y-2 text-sm">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ivory/85 hover:text-ivory underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-ivory/70">
                Buyer Resources
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/specifications"
                    className="text-ivory/85 hover:text-ivory underline-offset-4 hover:underline"
                  >
                    Fabric Specifications Guide
                  </Link>
                </li>
                <li>
                  <Link
                    to="/samples"
                    className="text-ivory/85 hover:text-ivory underline-offset-4 hover:underline"
                  >
                    Request Samples
                  </Link>
                </li>
                <li>
                  <Link
                    to="/inquiry"
                    className="text-ivory/85 hover:text-ivory underline-offset-4 hover:underline"
                  >
                    Export Inquiry Form
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_SETTINGS.contact.emailHref}
                    className="text-ivory/85 hover:text-ivory underline-offset-4 hover:underline"
                  >
                    {SITE_SETTINGS.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ivory/80">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {SITE_SETTINGS.copyrightYear} Adhi Arto — Export Batik Cap</span>
              <span aria-hidden="true">·</span>
              <span>Global Export</span>
            </div>

            {activeCerts.length > 0 && (
              <div className="flex flex-wrap items-center gap-4">
                {activeCerts.map((cert) =>
                  cert.detailsUrl ? (
                    <a
                      key={cert.label}
                      href={cert.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-ivory"
                    >
                      {cert.label}
                    </a>
                  ) : (
                    <span key={cert.label}>{cert.label}</span>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button across all pages */}
      <a
        href={`${SITE_SETTINGS.contact.primaryWhatsApp.url}?text=${encodeURIComponent(
          `Hello ${SITE_SETTINGS.businessName}, I would like to ask about wholesale Batik Cap yardage.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Adhi Arto on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2 px-4 sm:px-5 h-12 rounded-full bg-copper text-ivory shadow-lg hover:bg-copper-dark transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
