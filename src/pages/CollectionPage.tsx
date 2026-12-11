import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, ProductApplication, ProductCategory } from '../data/products';
import { SITE_SETTINGS } from '../config/siteSettings';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_TABS: { value: 'all' | ProductCategory; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'quilting', label: 'Quilting Fabrics & Precuts' },
  { value: 'shirt-longyi', label: 'Shirt Fabric, Longyi & Apparel' },
];

const APPLICATION_TABS: { value: 'all' | ProductApplication; label: string }[] = [
  { value: 'all', label: 'All Applications' },
  { value: 'US Quilting & Craft', label: 'US Quilting & Craft' },
  { value: 'Myanmar Shirt & Longyi', label: 'Myanmar Shirt & Longyi' },
  { value: 'Finished Apparel & Custom', label: 'Finished Apparel & Custom' },
];

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as 'all' | ProductCategory) || 'all';
  const initialApp =
    (searchParams.get('application') as 'all' | ProductApplication) || 'all';

  const [category, setCategory] = useState<'all' | ProductCategory>(
    initialCategory === 'quilting' || initialCategory === 'shirt-longyi'
      ? initialCategory
      : 'all'
  );
  const [application, setApplication] = useState<'all' | ProductApplication>(
    APPLICATION_TABS.some((t) => t.value === initialApp) ? initialApp : 'all'
  );
  const [query, setQuery] = useState('');

  const handleCategoryChange = (next: 'all' | ProductCategory) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const handleApplicationChange = (next: 'all' | ProductApplication) => {
    setApplication(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('application');
    else params.set('application', next);
    setSearchParams(params, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (application !== 'all' && p.application !== application) return false;
      if (!q) return true;
      const haystack = [
        p.code,
        p.name,
        p.composition,
        p.construction,
        p.technique,
        p.motifSummary,
        p.summary,
        p.application,
        p.priceUnit,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, application, query]);

  const resetFilters = () => {
    setCategory('all');
    setApplication('all');
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-medium text-copper">
          Wholesale Export Catalog · 14 Core Products
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-indigo tracking-tight">
              Export Batik Collection
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Filter by product category or buyer application. Listed dimensions are proposed
              baselines; request buyer-approved samples for custom runs and continuous meterage.
            </p>
          </div>
          <Link
            to="/specifications"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo hover:text-copper underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Compare Specifications Table</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-sand-light border border-border rounded-lg p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Segmented Filter */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-ink-muted">Category</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleCategoryChange(tab.value)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    category === tab.value
                      ? 'bg-indigo text-ivory'
                      : 'bg-ivory text-ink-muted border border-border hover:text-indigo'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 space-y-1.5">
            <label htmlFor="catalog-search" className="block text-xs font-medium text-ink-muted">
              Search by code, motif, yarn count, or fabric
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Q01, 50s, primisima, longyi..."
                className="w-full pl-9 pr-9 py-2 min-h-[42px] text-sm bg-ivory border border-border rounded-md text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-indigo"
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
          </div>
        </div>

        {/* Application Filter */}
        <div className="pt-3 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-ink-muted mr-1">Application:</span>
            {APPLICATION_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleApplicationChange(tab.value)}
                className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  application === tab.value
                    ? 'bg-copper text-ivory'
                    : 'bg-ivory text-ink-muted border border-border hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-ink-muted tabular-nums shrink-0">
            Showing {filteredProducts.length} of {PRODUCTS.length} products
          </p>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="space-y-4">
          <p className="text-xs text-ink-muted">
            {SITE_SETTINGS.pricingDisplayMode === 'indicative'
              ? SITE_SETTINGS.pricingDisclaimer
              : 'All items quoted per buyer specifications and order quantity.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-sand-light border border-border rounded-lg p-10 text-center space-y-4">
          <p className="font-display text-xl text-indigo">No matching products found</p>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            Try clearing your search query or resetting category and application filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-medium bg-indigo text-ivory rounded-md hover:bg-indigo-dark transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Home Textiles Custom Inquiry Callout */}
      <div className="bg-sand border border-border rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-copper">Custom Production · By inquiry</p>
          <h2 className="font-display text-2xl font-semibold text-indigo">
            Home Textiles — Napkins, Kitchen Towels &amp; Table Linen
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Looking for hand-stamped cotton batik home textiles? Open a prefilled inquiry to
            confirm dimensions, base fabric, hem finishing, and project pricing.
          </p>
        </div>
        <Link
          to="/inquiry?custom=home-textiles"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-copper text-ivory hover:bg-copper-dark rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <span>Inquire About Home Textiles</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
