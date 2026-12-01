import { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { INGREDIENTS } from '../data/ingredients';
import { PRODUCTS } from '../data/products';

const CATEGORIES = ['All', 'Bio-Ferment', 'Barrier Lipid', 'Botanical Active', 'Antioxidant', 'Peptide Complex'] as const;

export function IngredientsPage() {
  const { highlightedIngredientId, navigateTo } = useStore();
  const [categoryFilter, setCategoryFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [search, setSearch] = useState('');

  const filteredIngredients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INGREDIENTS.filter((ing) => {
      if (categoryFilter !== 'All' && ing.category !== categoryFilter) return false;
      if (q) {
        const hay = `${ing.name} ${ing.scientificName} ${ing.summary} ${ing.origin}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [categoryFilter, search]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#E5E5E5]">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            Formulation Science &amp; Transparency
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414] text-balance">
            Active Ingredient Library
          </h1>
          <p className="text-base text-[#4A4A4A] leading-relaxed max-w-2xl">
            Every active ingredient shared across our six French and Swiss houses is selected for
            clinical efficacy, cold-processed stability, and barrier compatibility.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-[#F7F7F7] p-6 border border-[#E5E5E5]">
          <div>
            <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">&lt; 28°C</p>
            <p className="text-xs text-[#4A4A4A] mt-1">Cold bio-fermentation thermal ceiling</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">3:1:1</p>
            <p className="text-xs text-[#4A4A4A] mt-1">Skin-identical lamellar lipid ratio</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">0%</p>
            <p className="text-xs text-[#4A4A4A] mt-1">Silicones, parabens, synthetic dyes</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">100%</p>
            <p className="text-xs text-[#4A4A4A] mt-1">Traceable alpine &amp; coastal sourcing</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-[#F7F7F7] border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6E6E6E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search active ingredients..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#C8102E]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredIngredients.map((ing) => {
          const linkedProducts = PRODUCTS.filter((p) => p.keyIngredientIds.includes(ing.id));
          const isHighlighted = highlightedIngredientId === ing.id;

          return (
            <article
              key={ing.id}
              className={`p-7 sm:p-8 border transition-colors flex flex-col justify-between gap-6 ${
                isHighlighted
                  ? 'bg-[#FFF5F6] border-[#C8102E]'
                  : 'bg-white border-[#E5E5E5]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E6E]">
                  <span className="uppercase tracking-[0.14em] text-[#C8102E] font-semibold">
                    {ing.category} · {ing.concentrationRange}
                  </span>
                  <span>{ing.origin}</span>
                </div>

                <div>
                  <h2 className="font-display text-3xl text-[#141414]">{ing.name}</h2>
                  <p className="text-xs italic text-[#6E6E6E] mt-0.5">{ing.scientificName}</p>
                </div>

                <p className="text-sm text-[#141414] leading-relaxed font-medium">
                  {ing.summary}
                </p>

                <p className="text-sm text-[#4A4A4A] leading-relaxed">{ing.mechanism}</p>

                <ul className="space-y-1.5 pt-2">
                  {ing.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#4A4A4A]">
                      <Check className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E5E5E5] space-y-3">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                  Compatible: {ing.compatibleSkinTypes.join(' · ')}
                </p>
                {linkedProducts.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {linkedProducts.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => navigateTo('product', { productSlug: prod.slug })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F7F7] border border-[#E5E5E5] text-xs font-medium text-[#141414] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors"
                      >
                        <span>
                          {prod.brandName} · {prod.name}
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
