import { useState } from 'react';
import { ChevronDown, CreditCard, ShieldCheck } from 'lucide-react';
import { BUYER_TESTIMONIALS, FAQ_ITEMS, TRUST_POLICIES } from '../data/products';

export function TrustSection() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="border-b border-border bg-ivory"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-medium text-copper">Buyer Assurance</p>
          <h2
            id="trust-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight [text-wrap:balance]"
          >
            Quality Policy, Payment &amp; Buyer Feedback
          </h2>
        </div>

        {/* Policies: Guarantee/Return & Payment Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRUST_POLICIES.map((policy) => {
            const Icon = policy.id === 'guarantee' ? ShieldCheck : CreditCard;
            return (
              <div
                key={policy.id}
                className="p-6 sm:p-7 bg-sand-light border border-border rounded-lg space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-copper shrink-0" />
                  <h3 className="font-display text-xl font-semibold text-indigo">
                    {policy.title}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{policy.summary}</p>
              </div>
            );
          })}
        </div>

        {/* 3 Buyer Testimonials */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-indigo">
              What Wholesale Buyers Value
            </h3>
            <span className="text-xs text-ink-muted">
              Illustrative buyer feedback by segment
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BUYER_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="p-5 sm:p-6 bg-sand-light border border-border rounded-lg flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-ink leading-relaxed">“{item.quote}”</p>
                <footer className="pt-3 border-t border-border/70 text-xs">
                  <p className="font-semibold text-indigo">{item.authorRole}</p>
                  <p className="text-ink-muted">{item.region}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqAccordion({ standalone = false }: { standalone?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const inner = (
    <div className="space-y-8">
      <div className="space-y-2.5 max-w-2xl">
        <p className="text-xs font-medium text-copper">Frequently Asked Questions</p>
        <h2
          id="faq-heading"
          className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight"
        >
          Wholesale Ordering FAQ
        </h2>
      </div>

      <div className="divide-y divide-border border-y border-border bg-ivory">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-4 sm:py-5 px-2 sm:px-4 flex items-center justify-between gap-4 text-left hover:bg-sand-light/60 transition-colors focus-visible:outline-2 focus-visible:outline-copper"
              >
                <span className="font-display text-base sm:text-lg font-semibold text-indigo leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-copper shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div
                  id={`${item.id}-panel`}
                  role="region"
                  className="px-2 sm:px-4 pb-5 text-sm text-ink-muted leading-relaxed max-w-3xl"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (standalone) {
    return <section aria-labelledby="faq-heading">{inner}</section>;
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-border bg-sand-light"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20">{inner}</div>
    </section>
  );
}
