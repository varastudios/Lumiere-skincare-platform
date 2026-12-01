import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PARTNER_BRANDS } from '../data/brands';
import { BrandId, ProductCategory, SkinConcern, SkinType } from '../types';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'cleansers', label: 'Cleansers' },
  { id: 'toners', label: 'Toners & Essences' },
  { id: 'serums', label: 'Serums' },
  { id: 'moisturizers', label: 'Moisturizers' },
  { id: 'eye-creams', label: 'Eye Care' },
  { id: 'sunscreens', label: 'Sunscreens' },
  { id: 'treatments', label: 'Treatments' },
];

const SKIN_TYPES: SkinType[] = ['Dry', 'Balanced', 'Combination', 'Oily', 'Sensitive'];
const CONCERNS: SkinConcern[] = [
  'Radiance',
  'Hydration',
  'Barrier Repair',
  'Fine Lines',
  'Uneven Tone',
  'UV Protection',
];

export function CollectionsPage() {
  const {
    collectionCategoryFilter,
    setCollectionCategoryFilter,
    collectionBrandFilter,
    setCollectionBrandFilter,
    navigateTo,
  } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | 'all'>('all');
  const [selectedConcern, setSelectedConcern] = useState<SkinConcern | 'all'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const activeBrand = PARTNER_BRANDS.find((b) => b.id === collectionBrandFilter);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (collectionCategoryFilter !== 'all' && product.category !== collectionCategoryFilter) {
        return false;
      }
      if (collectionBrandFilter !== 'all' && product.brandId !== collectionBrandFilter) {
        return false;
      }
      if (selectedSkinType !== 'all' && !product.skinTypes.includes(selectedSkinType)) {
        return false;
      }
      if (selectedConcern !== 'all' && !product.concerns.includes(selectedConcern)) {
        return false;
      }
      if (q) {
        const hay = `${product.brandName} ${product.name} ${product.subtitle} ${product.shortDescription} ${product.fullIngredients}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [
    collectionCategoryFilter,
    collectionBrandFilter,
    selectedSkinType,
    selectedConcern,
    searchTerm,
    sortBy,
  ]);

  const hasActiveFilters =
    collectionCategoryFilter !== 'all' ||
    collectionBrandFilter !== 'all' ||
    selectedSkinType !== 'all' ||
    selectedConcern !== 'all' ||
    searchTerm.trim() !== '';

  const resetFilters = () => {
    setCollectionCategoryFilter('all');
    setCollectionBrandFilter('all');
    setSelectedSkinType('all');
    setSelectedConcern('all');
    setSearchTerm('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20">
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            {activeBrand ? `${activeBrand.name} · ${activeBrand.origin}` : 'Complete Skincare Catalog'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414] text-balance">
            {activeBrand ? activeBrand.name : 'All Skincare Collections'}
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
            {activeBrand
              ? activeBrand.description
              : 'Browse formulations across all six correlated French and Swiss skincare houses—engineered to layer seamlessly in any routine.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('diagnostic')}
          className="self-start lg:self-auto px-5 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
        >
          Take Skin Quiz
        </button>
      </div>

      {/* Category Tabs */}
      <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCollectionCategoryFilter(cat.id)}
            className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              collectionCategoryFilter === cat.id
                ? 'bg-[#C8102E] text-white'
                : 'bg-[#F7F7F7] border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414] hover:border-[#141414]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filter & Search Toolbar (including Brand selector) */}
      <div className="mt-5 p-4 sm:p-5 bg-[#F7F7F7] border border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
        <div className="lg:col-span-3 relative">
          <Search className="w-4 h-4 text-[#6E6E6E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search brand or product..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#C8102E]"
          />
        </div>

        <div className="lg:col-span-3">
          <label className="sr-only" htmlFor="brand-filter">
            Brand
          </label>
          <select
            id="brand-filter"
            value={collectionBrandFilter}
            onChange={(e) => setCollectionBrandFilter(e.target.value as BrandId | 'all')}
            className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
          >
            <option value="all">All 6 Partner Houses</option>
            {PARTNER_BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="sr-only" htmlFor="skin-type-filter">
            Skin Type
          </label>
          <select
            id="skin-type-filter"
            value={selectedSkinType}
            onChange={(e) => setSelectedSkinType(e.target.value as SkinType | 'all')}
            className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
          >
            <option value="all">All Skin Types</option>
            {SKIN_TYPES.map((st) => (
              <option key={st} value={st}>
                {st} Skin
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="sr-only" htmlFor="concern-filter">
            Skin Concern
          </label>
          <select
            id="concern-filter"
            value={selectedConcern}
            onChange={(e) => setSelectedConcern(e.target.value as SkinConcern | 'all')}
            className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
          >
            <option value="all">All Concerns</option>
            {CONCERNS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#6E6E6E] shrink-0 hidden xl:block" />
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
          >
            <option value="featured">Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Results Count + Reset */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#6E6E6E]">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-[#141414]">{filteredProducts.length}</span> of{' '}
          {PRODUCTS.length} formulations
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-[#C8102E] font-medium hover:underline"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset all filters</span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 py-20 text-center bg-[#F7F7F7] border border-[#E5E5E5] space-y-4">
          <h2 className="font-display text-3xl text-[#141414]">No Matching Formulations</h2>
          <p className="text-sm text-[#4A4A4A] max-w-md mx-auto">
            No products matched your current filter combination. Clear filters to view all 14 formulations.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
