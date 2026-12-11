import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';

export function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-border pb-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-copper">
            {SITE_SETTINGS.businessName} · Solo Baru, Central Java
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-indigo tracking-tight leading-tight">
            About Adhi Arto
          </h1>
          <p className="text-base sm:text-lg text-ink leading-relaxed">
            Since 2015, Adhi Arto has crafted premium Batik Cap using traditional hand-stamp
            techniques. We blend Javanese heritage with modern quality for global export.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            Batik Cap uses a hand-held stamp to apply wax to the cloth before dyeing. Each
            copper stamp (<em>cap</em>) is crafted to repeat geometric or botanical motifs
            with consistent alignment across bolts, precut assortments, shirt pieces, and
            longyi panels.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/samples"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
            >
              <span>Request Samples</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-lg overflow-hidden border border-border bg-sand">
            <img
              src={IMAGES.aboutStamping}
              alt="Solo Baru batik artisan stamping hot wax onto cotton cloth using a copper Batik Cap"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Terminology & Craftsmanship Guide */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-indigo">
          Batik Techniques &amp; Motif Vocabulary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">Batik Cap</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Batik Cap uses a hand-held copper stamp dipped in molten wax to apply
              repeating motifs before dyeing. It allows uniform repeat placement across
              wholesale yardage and apparel pieces.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Canting (Batik Tulis)
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              A traditional spouted copper pen used to draw fine wax lines entirely by hand.
              Featured in M07 Hand-Drawn Primisima Batik for boutique and collector lines.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Parang &amp; Kawung
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Classic Solo court motifs: <strong>Parang</strong> features rhythmic diagonal
              bands symbolizing continuity, while <strong>Kawung</strong> arranges
              intersecting palm-fruit ovals in balanced geometry.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Sogan &amp; Indigo Palette
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Traditional Solo colorways combining deep indigo blues with{' '}
              <strong>Sogan</strong>—warm earth-brown and copper tones suited to classic
              shirting and heirloom quilts.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Paso &amp; Htamein
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Myanmar longyi formats tailored in Solo: <strong>Paso</strong> refers to a
              sewn tubular men’s waist wrap, while <strong>Htamein</strong> is a sewn
              women’s wrap skirt with optional border or top panel.
            </p>
          </div>

          <div className="p-6 bg-sand-light border border-border rounded-lg space-y-2">
            <h3 className="font-display text-lg font-semibold text-indigo">
              Prima &amp; Primisima Cotton
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Indonesian cotton weaving grades: <strong>Prima</strong> (40s yarn, 90×70)
              balances breathability and value, while <strong>Primisima</strong> (50s combed
              yarn, 133×72) provides a dense, smooth hand-feel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
