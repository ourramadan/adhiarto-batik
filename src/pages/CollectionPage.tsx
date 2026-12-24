import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  ProductCategory,
  YARDAGE_REFERENCE_NOTES,
} from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'popular' | 'price-asc' | 'price-desc';

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as 'all' | ProductCategory | null;
  const validCategories = new Set(['all', 'yardage-motif', 'yardage-non-motif', 'samples']);

  const [category, setCategory] = useState<'all' | ProductCategory>(
    initialCategory && validCategories.has(initialCategory) ? initialCategory : 'all'
  );
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const handleCategoryChange = (next: 'all' | ProductCategory) => {
    setCategory(next);
    if (next === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      if (category !== 'all' && product.category !== category) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        product.code,
        product.name,
        product.shortName,
        product.localLabel,
        product.categoryLabel,
        product.summary,
        product.typicalUse,
        product.badge,
        ...product.variants,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...matches];
    if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === 'price-asc') {
      // Push "By inquiry" service packs to the end when sorting by price
      sorted.sort((a, b) => {
        const priceA = a.priceByInquiry ? Number.POSITIVE_INFINITY : a.priceUsd;
        const priceB = b.priceByInquiry ? Number.POSITIVE_INFINITY : b.priceUsd;
        if (priceA === priceB) return b.popularity - a.popularity;
        return priceA - priceB;
      });
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => {
        const priceA = a.priceByInquiry ? -1 : a.priceUsd;
        const priceB = b.priceByInquiry ? -1 : b.priceUsd;
        if (priceA === priceB) return b.popularity - a.popularity;
        return priceB - priceA;
      });
    }

    return sorted;
  }, [category, query, sortBy]);

  const motifRef = PRODUCTS.find((p) => p.code === 'Y01-KWG');
  const solidRef = PRODUCTS.find((p) => p.code === 'Y02-SLD');
  const tonalRef = PRODUCTS.find((p) => p.code === 'Y02-TNL');

  const clearFilters = () => {
    handleCategoryChange('all');
    setQuery('');
    setSortBy('popular');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-12">
      {/* Header */}
      <div className="space-y-3 border-b border-border pb-6 sm:pb-8 max-w-3xl">
        <p className="text-xs font-medium text-copper">
          Wholesale Yardage Catalog · {SITE_SETTINGS.publicBrandName}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-indigo tracking-tight">
          Collection Catalog
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          Focused wholesale selection across hand-stamped <strong>Yardage Motif</strong>,
          coordinating <strong>Yardage Non-Motif</strong> (Solid &amp; Tonal cotton), and our
          pre-order swatch pack service.
        </p>
      </div>

      {/* Filter, Search & Sort Toolbar */}
      <section aria-label="Filter and sort catalog" className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filters */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORY_FILTERS.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(item.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-indigo text-ivory border-indigo'
                      : 'bg-ivory text-ink border-border hover:border-indigo/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:min-w-[400px]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="catalog-search" className="sr-only">
                Search products, motifs, or colors
              </label>
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search motif, color, GSM..."
                className="w-full pl-9 pr-8 py-2 min-h-[42px] text-sm bg-ivory border border-border rounded-md text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-indigo"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="catalog-sort" className="sr-only">
                Sort catalog
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full sm:w-auto pl-8 pr-7 py-2 min-h-[42px] text-sm bg-ivory border border-border rounded-md text-ink focus:outline-none focus:border-indigo"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="price-asc">Sort: Lowest Price</option>
                <option value="price-desc">Sort: Highest Price</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result summary line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted border-b border-border/70 pb-3">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-ink">{filteredProducts.length}</span> of{' '}
            {PRODUCTS.length} items
          </p>
          {(category !== 'all' || query.trim() !== '') && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-indigo hover:text-copper underline underline-offset-4"
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      {/* Product Grid: 2 columns on mobile, 3 columns on desktop */}
      <section aria-label="Catalog products">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-14 px-6 text-center bg-sand-light border border-border rounded-lg space-y-3">
            <p className="font-display text-xl font-semibold text-indigo">
              No matching products found
            </p>
            <p className="text-sm text-ink-muted">
              Try searching for Kawung, Parang, Polos, Gradasi, or swatch pack.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-medium bg-indigo text-ivory hover:bg-indigo-dark rounded-md transition-colors"
            >
              Show All Products
            </button>
          </div>
        )}
      </section>

      {/* Yardage Motif vs Non-Motif Technical Comparison */}
      {motifRef && solidRef && tonalRef && (
        <section className="space-y-4 pt-6 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-indigo">
              Yardage Motif vs Non-Motif Guide
            </h2>
            <Link
              to="/specifications"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo hover:text-copper underline underline-offset-4"
            >
              <span>Full Specification Sheet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto border border-border rounded-lg bg-ivory">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
              <thead>
                <tr className="bg-indigo text-ivory text-xs font-medium">
                  <th className="py-3 px-4 w-44">Specification</th>
                  <th className="py-3 px-4">Yardage Motif (Y01)</th>
                  <th className="py-3 px-4">Solid Non-Motif (Polos)</th>
                  <th className="py-3 px-4">Tonal Non-Motif (Gradasi)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="bg-ivory">
                  <td className="py-3 px-4 font-medium text-ink-muted">Visual Style</td>
                  <td className="py-3 px-4 text-ink">Kawung, Parang, Botanical</td>
                  <td className="py-3 px-4 text-ink">Flat uniform solid color</td>
                  <td className="py-3 px-4 text-ink">Single-family tonal gradient</td>
                </tr>
                <tr className="bg-sand-light/60">
                  <td className="py-3 px-4 font-medium text-ink-muted">Width</td>
                  <td className="py-3 px-4 text-ink tabular-nums">44 in (≈ 112 cm)</td>
                  <td className="py-3 px-4 text-ink tabular-nums">44 in (≈ 112 cm)</td>
                  <td className="py-3 px-4 text-ink tabular-nums">44 in (≈ 112 cm)</td>
                </tr>
                <tr className="bg-ivory">
                  <td className="py-3 px-4 font-medium text-ink-muted">Reference GSM</td>
                  <td className="py-3 px-4 text-ink tabular-nums">≈ 105 GSM</td>
                  <td className="py-3 px-4 text-ink tabular-nums">≈ 147 GSM</td>
                  <td className="py-3 px-4 text-ink tabular-nums">≈ 105 GSM</td>
                </tr>
                <tr className="bg-sand-light/60">
                  <td className="py-3 px-4 font-medium text-ink-muted">Continuous Roll</td>
                  <td className="py-3 px-4 text-ink tabular-nums">Up to 22 yd (≈ 20.12 m)</td>
                  <td className="py-3 px-4 text-ink tabular-nums">Up to 22 yd (≈ 20.12 m)</td>
                  <td className="py-3 px-4 text-ink tabular-nums">Up to 22 yd (≈ 20.12 m)</td>
                </tr>
                {SITE_SETTINGS.pricingDisplayMode === 'indicative' && (
                  <tr className="bg-ivory">
                    <td className="py-3 px-4 font-medium text-ink-muted">Indicative Price</td>
                    <td className="py-3 px-4 font-semibold text-indigo tabular-nums">
                      USD {motifRef.priceUsd.toFixed(2)}/yd · USD {motifRef.pricePerRollUsd.toFixed(2)}/roll
                    </td>
                    <td className="py-3 px-4 font-semibold text-indigo tabular-nums">
                      USD {solidRef.priceUsd.toFixed(2)}/yd · USD {solidRef.pricePerRollUsd.toFixed(2)}/roll
                    </td>
                    <td className="py-3 px-4 font-semibold text-indigo tabular-nums">
                      USD {tonalRef.priceUsd.toFixed(2)}/yd · USD {tonalRef.pricePerRollUsd.toFixed(2)}/roll
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-ink-muted leading-relaxed">
            <div className="p-4 bg-sand-light border border-border rounded-lg space-y-1">
              <p className="font-semibold text-indigo">Yardage Conversion</p>
              <p>{YARDAGE_REFERENCE_NOTES.conversionLine}</p>
            </div>
            <div className="p-4 bg-sand-light border border-border rounded-lg space-y-1">
              <p className="font-semibold text-indigo">Motif Scale Verification</p>
              <p>{YARDAGE_REFERENCE_NOTES.swatchGuidance}</p>
            </div>
            <div className="p-4 bg-sand-light border border-border rounded-lg space-y-1">
              <p className="font-semibold text-indigo">Indicative Pricing Basis</p>
              <p>{YARDAGE_REFERENCE_NOTES.pricingDisclaimer}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
