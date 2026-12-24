import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { PRODUCTS, getProductBySlugOrCode } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';

const SAMPLE_TYPES = ['Swatches', 'Fabric Cuts', 'Ruler-Scale Motif Photo'] as const;
type SampleType = (typeof SAMPLE_TYPES)[number];

export function SamplesPage() {
  const [searchParams] = useSearchParams();
  const initialProductParam = searchParams.get('product');
  const preselected = initialProductParam
    ? getProductBySlugOrCode(initialProductParam)?.code
    : undefined;

  const [selectedCodes, setSelectedCodes] = useState<string[]>(
    preselected ? [preselected] : ['Y01-KWG']
  );
  const [selectedTypes, setSelectedTypes] = useState<SampleType[]>(['Swatches']);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [motifPreference, setMotifPreference] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleCode = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const toggleType = (type: SampleType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const summaryText = useMemo(() => {
    const chosenProducts = selectedCodes
      .map((code) => {
        const p = PRODUCTS.find((item) => item.code === code);
        return p
          ? `- ${p.code}: ${p.localLabel} — ${p.name} (${p.widthSpec}, ${p.referenceGsm})`
          : `- ${code}`;
      })
      .join('\n');

    return [
      `SAMPLE REQUEST — ${SITE_SETTINGS.businessName} (${SITE_SETTINGS.publicBrandName})`,
      '',
      'Buyer Details:',
      `Name: ${name || '-'}`,
      `Company: ${company || '-'}`,
      `Country: ${country || '-'}`,
      `Business Email: ${email || '-'}`,
      `Courier / Shipping Address: ${shippingAddress || '-'}`,
      '',
      `Sample Format(s): ${selectedTypes.length > 0 ? selectedTypes.join(', ') : '-'}`,
      '',
      'Selected Products:',
      chosenProducts || '- None selected',
      '',
      `Preferred Color or Motif: ${motifPreference || 'Standard workshop assortment'}`,
      `Additional Notes: ${notes || 'Please confirm sample cost, courier options, and test availability.'}`,
    ].join('\n');
  }, [
    selectedCodes,
    selectedTypes,
    name,
    company,
    country,
    email,
    shippingAddress,
    motifPreference,
    notes,
  ]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!company.trim()) next.company = 'Please enter your company name.';
    if (!country.trim()) next.country = 'Please enter your destination country.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid business email address.';
    }
    if (selectedTypes.length === 0) {
      next.types = 'Please select at least one sample format.';
    }
    if (selectedCodes.length === 0) {
      next.products = 'Please select at least one product for sampling.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const whatsappUrl = `${SITE_SETTINGS.contact.primaryWhatsApp.url}?text=${encodeURIComponent(
    summaryText
  )}`;
  const emailUrl = `${SITE_SETTINGS.contact.emailHref}?subject=${encodeURIComponent(
    `Sample Request — ${company || name || 'Wholesale Buyer'}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 border-b border-border pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">Sample Evaluation</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Request Batik Samples
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Evaluate hand-feel, yarn construction, dye shade, and motif repeat before placing
          a production order. Choose from swatches, fabric cuts, or ruler-scale motif photos
          for Yardage Motif and Yardage Non-Motif.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-8">
          {/* Step 1: Sample Formats */}
          <div className="bg-sand-light border border-border rounded-lg p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-indigo">
              1. Select Sample Format
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SAMPLE_TYPES.map((type) => {
                const active = selectedTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleType(type)}
                    className={`px-3 py-3 min-h-[44px] text-xs font-medium rounded-md border transition-colors text-center ${
                      active
                        ? 'bg-indigo text-ivory border-indigo'
                        : 'bg-ivory text-ink border-border hover:border-indigo/50'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
            {errors.types && <p className="text-xs text-copper font-medium">{errors.types}</p>}
          </div>

          {/* Step 2: Select Products */}
          <div className="bg-sand-light border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-indigo">
                2. Select Products to Sample
              </h2>
              <span className="text-xs text-ink-muted tabular-nums">
                {selectedCodes.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
              {PRODUCTS.map((p) => {
                const checked = selectedCodes.includes(p.code);
                return (
                  <label
                    key={p.code}
                    className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-ivory border-indigo'
                        : 'bg-ivory/70 border-border hover:border-indigo/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCode(p.code)}
                      className="mt-1 accent-indigo"
                    />
                    <div className="text-xs space-y-0.5">
                      <p className="font-medium text-ink">
                        <span className="font-mono text-copper mr-1.5">{p.code}</span>
                        {p.name}
                      </p>
                      <p className="text-ink-muted">{p.sampleOptions.join(' · ')}</p>
                    </div>
                  </label>
                );
              })}
            </div>
            {errors.products && (
              <p className="text-xs text-copper font-medium">{errors.products}</p>
            )}
          </div>

          {/* Step 3: Buyer & Courier Details */}
          <div className="bg-sand-light border border-border rounded-lg p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-indigo">
              3. Buyer &amp; Courier Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="sample-name" className="block text-xs font-medium text-ink">
                  Full Name *
                </label>
                <input
                  id="sample-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                  placeholder="e.g. Sarah Jenkins"
                />
                {errors.name && (
                  <p className="text-xs text-copper font-medium">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sample-company" className="block text-xs font-medium text-ink">
                  Company *
                </label>
                <input
                  id="sample-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                  placeholder="e.g. Heartland Quilt Textiles"
                />
                {errors.company && (
                  <p className="text-xs text-copper font-medium">{errors.company}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sample-country" className="block text-xs font-medium text-ink">
                  Country *
                </label>
                <input
                  id="sample-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                  placeholder="e.g. United States / Myanmar"
                />
                {errors.country && (
                  <p className="text-xs text-copper font-medium">{errors.country}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sample-email" className="block text-xs font-medium text-ink">
                  Business Email *
                </label>
                <input
                  id="sample-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                  placeholder="buying@company.com"
                />
                {errors.email && (
                  <p className="text-xs text-copper font-medium">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sample-address" className="block text-xs font-medium text-ink">
                Courier Delivery Address
              </label>
              <input
                id="sample-address"
                type="text"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                placeholder="Street, city, postal code, and contact phone for courier"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sample-motif" className="block text-xs font-medium text-ink">
                Preferred Colorway or Motif
              </label>
              <input
                id="sample-motif"
                type="text"
                value={motifPreference}
                onChange={(e) => setMotifPreference(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                placeholder="e.g. Indigo & sogan brown, teal/moss marbled, 40s vs 50s hand-feel"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sample-notes" className="block text-xs font-medium text-ink">
                Additional Notes
              </label>
              <textarea
                id="sample-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                placeholder="Optional: courier account number, specific GSM or shrinkage test requirements..."
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
            >
              Generate Sample Request Summary
            </button>
          </div>
        </form>

        {/* Right Column: Generated English Summary & Dispatch Actions */}
        <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <div className="bg-ivory border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-indigo">
                Sample Request Summary
              </h2>
              {submitted && (
                <span className="text-xs font-medium text-copper">Ready to send</span>
              )}
            </div>

            <p className="text-xs text-ink-muted leading-relaxed">
              {submitted
                ? 'Your sample request summary is ready. Copy the summary below or send it directly to UD Adhi Arto via WhatsApp or email.'
                : 'Complete the form to generate a formatted English sample request ready for WhatsApp or email.'}
            </p>

            <pre className="p-4 bg-sand-light border border-border rounded-md text-xs font-mono text-ink whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {summaryText}
            </pre>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-copper" />
                    <span>Inquiry copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-indigo text-ivory hover:bg-indigo-dark rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open in WhatsApp</span>
                </a>
                <a
                  href={emailUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open in Email</span>
                </a>
              </div>
            </div>
          </div>

          <div className="p-5 bg-sand-light border border-border rounded-lg text-xs text-ink-muted space-y-2">
            <p className="font-semibold text-ink">Need a bulk export quotation instead?</p>
            <p>
              Use the Export Inquiry Builder to quote Yardage Motif and Yardage Non-Motif
              by the yard or in continuous 22-yard rolls.
            </p>
            <Link
              to="/inquiry"
              className="inline-block font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              Go to Export Inquiry Form
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
