import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Mail, MapPin } from 'lucide-react';
import { FEATURED_HOME_CODES, IMAGES, PRODUCTS } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { ProductCard } from '../components/ProductCard';

const EXPORT_STEPS = [
  {
    number: '01',
    title: 'Quality Control',
    description:
      'Review fabric shade, construction, width and finished measurements against the approved sample.',
  },
  {
    number: '02',
    title: 'Packaging',
    description:
      'Confirm bolt length, pack counts, labels and carton requirements.',
  },
  {
    number: '03',
    title: 'Export Documentation',
    description:
      'Confirm the shipment terms and documentation required for the destination.',
  },
  {
    number: '04',
    title: 'Worldwide Shipping',
    description:
      'Agree on the handover point and shipping arrangements for your order.',
  },
];

export function HomePage() {
  const featuredProducts = FEATURED_HOME_CODES.map((code) =>
    PRODUCTS.find((p) => p.code === code)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION: Split layout; mobile places text & buttons above image */}
      <section className="border-b border-border bg-ivory">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Text & Buttons */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium text-copper tracking-wide">
                {SITE_SETTINGS.location} · Wholesale Export Catalog
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-indigo tracking-tight leading-[1.1] [text-wrap:balance]">
                {SITE_SETTINGS.publicBrandName}
              </h1>

              <p className="text-lg sm:text-xl text-ink leading-relaxed max-w-xl">
                Exporting Authentic Hand-Stamped Batik from Solo Baru, Central Java
              </p>

              <p className="text-sm font-medium text-ink-muted">
                Crafted for the World
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/inquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-ivory bg-copper hover:bg-copper-dark rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Export Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={scrollToCollection}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-indigo bg-sand hover:bg-border/60 border border-border rounded-md transition-colors whitespace-nowrap"
                >
                  View Collection
                </button>
              </div>

              <div className="pt-4 border-t border-border/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                <span>US Quilting Cotton &amp; Precuts</span>
                <span aria-hidden="true">·</span>
                <span>Myanmar Shirting &amp; Longyi</span>
                <span aria-hidden="true">·</span>
                <Link
                  to="/specifications"
                  className="text-indigo underline underline-offset-4 hover:text-copper"
                >
                  View Specification Guide
                </Link>
              </div>
            </div>

            {/* Hero Fabric Photography */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] rounded-lg overflow-hidden border border-border bg-sand">
                <img
                  src={IMAGES.heroSoloBatik}
                  alt="Indigo and sogan brown hand-stamped cotton batik from Solo with visible fabric weave in warm daylight"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/60 to-transparent"
                />
                <p className="absolute bottom-3 left-4 text-xs text-ivory/90">
                  Indigo &amp; Sogan (traditional warm brown) cotton Batik Cap from Solo Baru
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="border-b border-border bg-sand-light">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border bg-sand">
                <img
                  src={IMAGES.aboutStamping}
                  alt="Artisan applying hot wax to cotton cloth with a hand-held copper Batik Cap stamp in Solo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/55 to-transparent"
                />
                <p className="absolute bottom-3 left-4 text-xs text-ivory/95">
                  Hand-held copper stamp waxing process · Solo Baru workshop
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight [text-wrap:balance]">
                About Adhi Arto
              </h2>

              <p className="text-base text-ink leading-relaxed max-w-xl">
                Since 2015, Adhi Arto has crafted premium Batik Cap using traditional
                hand-stamp techniques. We blend Javanese heritage with modern quality for
                global export.
              </p>

              <p className="text-base text-ink leading-relaxed max-w-xl border-t border-border pt-4">
                Batik Cap uses a hand-held stamp to apply wax to the cloth before dyeing.
              </p>

              <p className="text-sm text-ink-muted leading-relaxed max-w-xl">
                Operated by {SITE_SETTINGS.businessName}, our workshop pairs consistent weave
                specifications with small-batch color control for quilting fabric importers,
                textile distributors, apparel wholesalers, and longyi buyers.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4"
                >
                  <span>Read Brand Story &amp; Technique</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/samples"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-indigo underline underline-offset-4"
                >
                  <span>Request Physical Swatches</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COLLECTION SECTION */}
      <section id="collection" className="border-b border-border bg-ivory">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight [text-wrap:balance]">
                Explore the Collection
              </h2>
              <p className="text-base text-ink leading-relaxed">
                Hand-stamped batik fabrics, apparel yardage and home textiles for wholesale
                buyers. Explore classic Parang (diagonal blade-inspired motifs), Kawung
                (intersecting geometric ovals) and contemporary motifs in indigo and brown.
              </p>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Browse All 14 Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Three Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/collection?category=quilting"
              className="group flex flex-col justify-between p-6 bg-sand-light border border-border rounded-lg hover:border-indigo/40 transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-copper">Primary US Offer</p>
                <h3 className="font-display text-xl font-semibold text-indigo group-hover:text-copper transition-colors">
                  Quilting Fabrics &amp; Precuts
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Cotton yardage in 40s, 50s and combed cotton, plus coordinated precuts.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo group-hover:text-copper">
                <span>View Quilting Collection</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/collection?category=shirt-longyi"
              className="group flex flex-col justify-between p-6 bg-sand-light border border-border rounded-lg hover:border-indigo/40 transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-copper">Myanmar &amp; Apparel Offer</p>
                <h3 className="font-display text-xl font-semibold text-indigo group-hover:text-copper transition-colors">
                  Shirt Fabric &amp; Longyi
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Cotton batik for shirts, flat longyi panels and sewn longyi (Paso and
                  Htamein).
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo group-hover:text-copper">
                <span>View Apparel &amp; Longyi</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/inquiry?custom=home-textiles"
              className="group flex flex-col justify-between p-6 bg-sand-light border border-border rounded-lg hover:border-indigo/40 transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-ink-muted">
                  Custom Production · By inquiry
                </p>
                <h3 className="font-display text-xl font-semibold text-indigo group-hover:text-copper transition-colors">
                  Home Textiles
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Explore hand-stamped textiles such as napkins and kitchen towels. Confirm
                  dimensions, fabric, finishing and pricing per project.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-copper">
                <span>Open Home Textile Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* Eight Featured Products */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border pb-3">
              <h3 className="font-display text-2xl font-semibold text-indigo">
                Featured Wholesale Specifications
              </h3>
              <p className="text-xs text-ink-muted">
                {SITE_SETTINGS.pricingDisplayMode === 'indicative'
                  ? SITE_SETTINGS.pricingDisclaimer
                  : 'Request pricing per specification and order volume.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.code} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPORT PROCESS SECTION */}
      <section id="export-process" className="border-b border-border bg-sand-light">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight [text-wrap:balance]">
                From Quality Control to Shipping
              </h2>
              <p className="text-sm text-ink-muted">
                {SITE_SETTINGS.trustedPartnersClaimApproved
                  ? SITE_SETTINGS.trustedPartnersText
                  : SITE_SETTINGS.exportWelcomeText}
              </p>
            </div>

            <Link
              to="/export-process"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Full Export &amp; MOQ Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPORT_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 bg-ivory border border-border rounded-lg flex flex-col gap-3"
              >
                <span className="font-mono text-sm font-medium text-copper tabular-nums">
                  {step.number}.
                </span>
                <h3 className="font-display text-xl font-semibold text-indigo">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="contact" className="bg-ivory">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
                Contact
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Reach our export desk at {SITE_SETTINGS.businessName} for fabric swatches,
                sample yardage, construction verification, and FCA Indonesia quotations.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/inquiry"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-ivory bg-copper hover:bg-copper-dark rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Export Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_SETTINGS.contact.primaryWhatsApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-indigo bg-sand hover:bg-border/60 border border-border rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-sand-light border border-border rounded-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-ink-muted">Export Office &amp; Workshop</p>
                <p className="font-medium text-ink">{SITE_SETTINGS.businessName}</p>
                <p className="text-sm text-ink-muted flex items-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                  <span>{SITE_SETTINGS.contact.address}</span>
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-ink-muted">Business Email</p>
                <a
                  href={SITE_SETTINGS.contact.emailHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4"
                >
                  <Mail className="w-4 h-4 text-copper shrink-0" />
                  <span>{SITE_SETTINGS.contact.email}</span>
                </a>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-border/70">
                <p className="text-xs font-medium text-ink-muted">
                  Primary WhatsApp ({SITE_SETTINGS.contact.primaryWhatsApp.label})
                </p>
                <a
                  href={SITE_SETTINGS.contact.primaryWhatsApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-copper shrink-0" />
                  <span>{SITE_SETTINGS.contact.primaryWhatsApp.display}</span>
                </a>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-border/70">
                <p className="text-xs font-medium text-ink-muted">
                  Secondary WhatsApp ({SITE_SETTINGS.contact.secondaryWhatsApp.label})
                </p>
                <a
                  href={SITE_SETTINGS.contact.secondaryWhatsApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo hover:text-copper tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-ink-muted shrink-0" />
                  <span>{SITE_SETTINGS.contact.secondaryWhatsApp.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
