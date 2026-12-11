import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle, Plus, Trash2 } from 'lucide-react';
import { PRODUCTS, getProductBySlugOrCode } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { useInquiry } from '../context/InquiryContext';
import { PriceDisplay } from '../components/PriceDisplay';

export function InquiryPage() {
  const [searchParams] = useSearchParams();
  const { items, addItem, removeItem, updateQuantity, clearItems } = useInquiry();

  const [productToAdd, setProductToAdd] = useState(PRODUCTS[0].code);
  const [isHomeTextileCustom, setIsHomeTextileCustom] = useState(
    searchParams.get('custom') === 'home-textiles'
  );

  // Buyer & Specification Fields
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [preferredColorMotif, setPreferredColorMotif] = useState('');
  const [requiredDimensions, setRequiredDimensions] = useState(
    searchParams.get('custom') === 'home-textiles'
      ? 'Home Textiles (Napkins / Kitchen Towels) — confirm dimensions, fabric, finishing and pricing per project'
      : ''
  );
  const [destination, setDestination] = useState('');
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('');
  const [notes, setNotes] = useState(
    searchParams.get('custom') === 'home-textiles'
      ? 'Project Inquiry: Hand-stamped Home Textiles (napkins, kitchen towels). Please confirm base cotton construction, hem finishing, MOQ, and FCA Indonesia pricing.'
      : ''
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Support deep link ?product=Q01
  useEffect(() => {
    const productParam = searchParams.get('product');
    if (productParam) {
      const matched = getProductBySlugOrCode(productParam);
      if (matched && !items.some((i) => i.productCode === matched.code)) {
        addItem(matched.code, 10);
      }
    }
    if (searchParams.get('custom') === 'home-textiles') {
      setIsHomeTextileCustom(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const resolvedLines = useMemo(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.code === item.productCode);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotalUsd: product.priceUsd * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [items]);

  const totalIndicativeUsd = useMemo(
    () => resolvedLines.reduce((sum, line) => sum + line.lineTotalUsd, 0),
    [resolvedLines]
  );

  const handleAddSelectedProduct = () => {
    addItem(productToAdd, 10);
    setSubmitted(false);
  };

  const inquirySummary = useMemo(() => {
    const productLines =
      resolvedLines.length > 0
        ? resolvedLines
            .map((line) => {
              const pricePart =
                SITE_SETTINGS.pricingDisplayMode === 'indicative'
                  ? ` — Indicative USD ${line.product.priceUsd.toFixed(2)}/${line.product.priceUnit} (Est. USD ${line.lineTotalUsd.toFixed(2)})`
                  : ` — Unit: ${line.product.priceUnit} (${SITE_SETTINGS.requestPricingLabel})`;
              return `- ${line.product.code} ${line.product.name}: ${line.quantity} ${line.product.priceUnit}(s)${pricePart}`;
            })
            .join('\n')
        : isHomeTextileCustom
          ? '- Custom Project: Home Textiles (Napkins / Kitchen Towels — confirm dimensions, fabric, finishing and pricing per project)'
          : '- No catalog items selected yet';

    const customLine =
      isHomeTextileCustom && resolvedLines.length > 0
        ? '\n- Custom Project: Home Textiles (Napkins / Kitchen Towels)'
        : '';

    const totalLine =
      SITE_SETTINGS.pricingDisplayMode === 'indicative' && resolvedLines.length > 0
        ? `Indicative Total (FCA Indonesia): USD ${totalIndicativeUsd.toFixed(2)} (${SITE_SETTINGS.pricingDisclaimer})`
        : SITE_SETTINGS.pricingDisclaimer;

    return [
      `EXPORT INQUIRY — ${SITE_SETTINGS.businessName} (${SITE_SETTINGS.publicBrandName})`,
      SITE_SETTINGS.contact.address,
      '',
      '1. BUYER INFORMATION',
      `Name: ${name || '-'}`,
      `Company: ${company || '-'}`,
      `Country: ${country || '-'}`,
      `Business Email: ${email || '-'}`,
      '',
      '2. SELECTED PRODUCTS & QUANTITIES',
      productLines + customLine,
      totalLine,
      '',
      '3. SPECIFICATIONS & LOGISTICS',
      `Preferred Color or Motif: ${preferredColorMotif || 'To be confirmed on sample'}`,
      `Required Width or Finished Size: ${requiredDimensions || 'Standard proposed dimensions'}`,
      `Destination: ${destination || country || '-'}`,
      `Target Delivery Date: ${targetDeliveryDate || 'To be confirmed'}`,
      `Notes: ${notes || 'Please confirm MOQ, production lead time, confirmed test results, and exact FCA Indonesia handover point.'}`,
    ].join('\n');
  }, [
    resolvedLines,
    isHomeTextileCustom,
    totalIndicativeUsd,
    name,
    company,
    country,
    email,
    preferredColorMotif,
    requiredDimensions,
    destination,
    targetDeliveryDate,
    notes,
  ]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!company.trim()) next.company = 'Please enter your company name.';
    if (!country.trim()) next.country = 'Please enter your country.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid business email.';
    }
    if (resolvedLines.length === 0 && !isHomeTextileCustom) {
      next.products = 'Please add at least one product or enable Custom Home Textiles.';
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
      await navigator.clipboard.writeText(inquirySummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback
    }
  };

  const whatsappHref = `${SITE_SETTINGS.contact.primaryWhatsApp.url}?text=${encodeURIComponent(
    inquirySummary
  )}`;
  const emailHref = `${SITE_SETTINGS.contact.emailHref}?subject=${encodeURIComponent(
    `Export Inquiry — ${company || name || 'Wholesale Buyer'}`
  )}&body=${encodeURIComponent(inquirySummary)}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 border-b border-border pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">
          {SITE_SETTINGS.businessName} · Wholesale Quotation Request
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
          Export Inquiry Builder
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Combine quilting yardage, precut packs, shirt fabrics, and sewn longyi into one
          export inquiry. Generate an English summary to copy or send directly via WhatsApp
          or email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-8">
          {/* Selected Products Module */}
          <div className="bg-sand-light border border-border rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-indigo">
                1. Selected Products &amp; Quantities
              </h2>
              {resolvedLines.length > 0 && (
                <button
                  type="button"
                  onClick={clearItems}
                  className="text-xs text-ink-muted hover:text-copper underline underline-offset-4 self-start sm:self-auto"
                >
                  Clear All Items
                </button>
              )}
            </div>

            {/* Add any product to mixed inquiry */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="add-product-select" className="sr-only">
                Add product to inquiry
              </label>
              <select
                id="add-product-select"
                value={productToAdd}
                onChange={(e) => setProductToAdd(e.target.value)}
                className="flex-1 px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md text-ink focus:outline-none focus:border-indigo"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} — {p.name} ({p.priceUnit})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddSelectedProduct}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-indigo text-ivory hover:bg-indigo-dark rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            {/* Product Lines List */}
            {resolvedLines.length > 0 ? (
              <div className="divide-y divide-border border border-border rounded-md bg-ivory">
                {resolvedLines.map(({ product, quantity, lineTotalUsd }) => (
                  <div
                    key={product.code}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <span className="font-mono font-medium text-copper tabular-nums">
                          {product.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Sold per {product.priceUnit}</span>
                      </div>
                      <Link
                        to={`/products/${product.slug}`}
                        className="block font-medium text-sm text-indigo hover:text-copper truncate"
                      >
                        {product.name}
                      </Link>
                      <PriceDisplay
                        priceUsd={product.priceUsd}
                        priceUnit={product.priceUnit}
                        size="sm"
                      />
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="flex items-center border border-border rounded-md bg-sand-light">
                        <label
                          htmlFor={`qty-${product.code}`}
                          className="px-2.5 text-xs text-ink-muted whitespace-nowrap"
                        >
                          Qty ({product.priceUnit}s)
                        </label>
                        <input
                          id={`qty-${product.code}`}
                          type="number"
                          min={1}
                          value={quantity}
                          onChange={(e) =>
                            updateQuantity(product.code, Number(e.target.value))
                          }
                          className="w-20 px-2 py-2 text-sm text-ink bg-ivory border-l border-border rounded-r-md tabular-nums focus:outline-none"
                        />
                      </div>

                      {SITE_SETTINGS.pricingDisplayMode === 'indicative' && (
                        <span className="text-xs font-medium text-ink tabular-nums min-w-[76px] text-right">
                          USD {lineTotalUsd.toFixed(2)}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => removeItem(product.code)}
                        aria-label={`Remove ${product.name}`}
                        className="p-2 text-ink-muted hover:text-copper transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-5 bg-ivory border border-border rounded-md text-sm text-ink-muted space-y-2">
                <p>No catalog products added yet. Select a product above or browse the catalog.</p>
                <Link
                  to="/collection"
                  className="inline-block text-xs font-medium text-indigo hover:text-copper underline underline-offset-4"
                >
                  Browse Collection
                </Link>
              </div>
            )}

            {/* Home Textiles custom toggle */}
            <label className="flex items-start gap-3 p-3.5 bg-ivory border border-border rounded-md cursor-pointer">
              <input
                type="checkbox"
                checked={isHomeTextileCustom}
                onChange={(e) => setIsHomeTextileCustom(e.target.checked)}
                className="mt-1 accent-indigo"
              />
              <div className="text-xs space-y-0.5">
                <span className="font-medium text-ink">
                  Include Custom Home Textiles Inquiry (Napkins, Kitchen Towels)
                </span>
                <p className="text-ink-muted">
                  Confirm dimensions, base fabric, finishing, and pricing per project.
                </p>
              </div>
            </label>

            {errors.products && (
              <p className="text-xs text-copper font-medium">{errors.products}</p>
            )}
          </div>

          {/* Buyer Information & Specifications */}
          <div className="bg-sand-light border border-border rounded-lg p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-indigo">
              2. Buyer &amp; Shipment Specifications
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="inq-name" className="block text-xs font-medium text-ink">
                  Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
                {errors.name && (
                  <p className="text-xs text-copper font-medium">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-company" className="block text-xs font-medium text-ink">
                  Company *
                </label>
                <input
                  id="inq-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or distributor name"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
                {errors.company && (
                  <p className="text-xs text-copper font-medium">{errors.company}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-country" className="block text-xs font-medium text-ink">
                  Country *
                </label>
                <input
                  id="inq-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. United States, Myanmar, Germany"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
                {errors.country && (
                  <p className="text-xs text-copper font-medium">{errors.country}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-email" className="block text-xs font-medium text-ink">
                  Business Email *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="purchasing@company.com"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
                {errors.email && (
                  <p className="text-xs text-copper font-medium">{errors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-color" className="block text-xs font-medium text-ink">
                  Preferred Color or Motif
                </label>
                <input
                  id="inq-color"
                  type="text"
                  value={preferredColorMotif}
                  onChange={(e) => setPreferredColorMotif(e.target.value)}
                  placeholder="e.g. Indigo & Sogan, Teal/Moss, Parang, Kawung"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-size" className="block text-xs font-medium text-ink">
                  Required Width or Finished Size
                </label>
                <input
                  id="inq-size"
                  type="text"
                  value={requiredDimensions}
                  onChange={(e) => setRequiredDimensions(e.target.value)}
                  placeholder="e.g. 44–45 in width, 210×110 cm, or continuous meters"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-dest" className="block text-xs font-medium text-ink">
                  Destination Port / City
                </label>
                <input
                  id="inq-dest"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Los Angeles, Yangon, Rotterdam"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-date" className="block text-xs font-medium text-ink">
                  Target Delivery Date
                </label>
                <input
                  id="inq-date"
                  type="date"
                  value={targetDeliveryDate}
                  onChange={(e) => setTargetDeliveryDate(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inq-notes" className="block text-xs font-medium text-ink">
                Additional Notes &amp; Packaging / Labeling Requirements
              </label>
              <textarea
                id="inq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specify continuous meterage requests, bolt length, selvage preference, sizing chart, or test requirements..."
                className="w-full px-3 py-2.5 text-sm bg-ivory border border-border rounded-md focus:outline-none focus:border-indigo"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
            >
              Generate Export Inquiry Summary
            </button>
          </div>
        </form>

        {/* Right Column: Generated English Summary & Commercial Checklist */}
        <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-ivory border border-border rounded-lg p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-indigo">
                English Inquiry Summary
              </h2>
              {submitted && (
                <span className="text-xs font-medium text-copper">Validated</span>
              )}
            </div>

            {SITE_SETTINGS.pricingDisplayMode === 'indicative' && resolvedLines.length > 0 && (
              <div className="p-3.5 bg-sand-light border border-border rounded-md flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-ink-muted">
                  Indicative Subtotal
                </span>
                <span className="text-base font-semibold text-indigo tabular-nums">
                  USD {totalIndicativeUsd.toFixed(2)}
                </span>
              </div>
            )}

            <pre className="p-4 bg-sand-light border border-border rounded-md text-xs font-mono text-ink whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
              {inquirySummary}
            </pre>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-sand text-indigo border border-border hover:bg-border/60 rounded-md transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-copper" />
                    <span>Inquiry copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Inquiry Summary</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-indigo text-ivory hover:bg-indigo-dark rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open in WhatsApp</span>
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open in Email</span>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-sand-light border border-border rounded-lg p-5 space-y-2.5 text-xs text-ink-muted leading-relaxed">
            <p className="font-semibold text-ink text-sm">Quotation &amp; Export Terms</p>
            <p>{SITE_SETTINGS.pricingDisclaimer}</p>
            <ul className="space-y-1 pt-2 border-t border-border/70">
              <li>
                <span className="font-medium text-ink">MOQ:</span>{' '}
                {SITE_SETTINGS.commercialNotes.moq}
              </li>
              <li>
                <span className="font-medium text-ink">Lead Time:</span>{' '}
                {SITE_SETTINGS.commercialNotes.leadTime}
              </li>
              <li>
                <span className="font-medium text-ink">Test Results:</span>{' '}
                {SITE_SETTINGS.commercialNotes.testResults}
              </li>
              <li>
                <span className="font-medium text-ink">Handover:</span>{' '}
                {SITE_SETTINGS.commercialNotes.fcaPoint}
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
