import { ArrowRight, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PARTNER_BRANDS } from '../data/brands';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function BrandsPage() {
  const { navigateTo } = useStore();

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-16">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#E5E5E5]">
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            The House of Lumière Ecosystem
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#141414] text-balance">
            Six Specialized Skincare Houses Engineered to Layer Together
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] max-w-2xl leading-relaxed">
            Instead of one generalist line, the LUMIÈRE Group unites six dedicated French and
            Swiss laboratories—each mastering one step of the dermal ritual so products across
            every brand correlate cleanly without pilling or ingredient conflict.
          </p>
        </div>

        <div className="lg:col-span-4 flex lg:justify-end">
          <button
            type="button"
            onClick={() => navigateTo('diagnostic')}
            className="px-6 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24] transition-colors"
          >
            Build Cross-Brand Routine
          </button>
        </div>
      </div>

      {/* Cross-Brand Synergy Diagram */}
      <section className="p-6 sm:p-8 bg-[#F7F7F7] border border-[#E5E5E5] space-y-6">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-[#C8102E]" />
          <h2 className="font-display text-2xl text-[#141414]">
            How Our Six Houses Correlate in One Daily Regimen
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {[
            { step: '01. Cleanse', brand: PARTNER_BRANDS[1], role: 'pH 5.2 Amino Wash' },
            { step: '02. Essence', brand: PARTNER_BRANDS[2], role: 'Rose & Niacinamide Prep' },
            { step: '03. Brighten', brand: PARTNER_BRANDS[0], role: '10% Vitamin C Serum' },
            { step: '04. Target', brand: PARTNER_BRANDS[3], role: 'Eye Peptide & Night Oil' },
            { step: '05. Seal', brand: PARTNER_BRANDS[5], role: 'Hyaluronic & Cloud Gel' },
            { step: '06. Shield', brand: PARTNER_BRANDS[4], role: 'Mineral SPF 50 Veil' },
          ].map((node) => (
            <button
              key={node.brand.id}
              type="button"
              onClick={() =>
                navigateTo('collections', { category: 'all', brand: node.brand.id })
              }
              className="p-4 bg-white border border-[#E5E5E5] hover:border-[#C8102E] text-left transition-colors"
            >
              <p className="text-[11px] uppercase tracking-wider text-[#C8102E] font-semibold">
                {node.step}
              </p>
              <p className="mt-1 font-display text-lg font-medium text-[#141414]">
                {node.brand.name}
              </p>
              <p className="mt-1 text-xs text-[#6E6E6E]">{node.role}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Detailed Brand Cards + Flagship Products */}
      <div className="space-y-16">
        {PARTNER_BRANDS.map((brand) => {
          const brandProducts = PRODUCTS.filter((p) => p.brandId === brand.id);
          const pairedBrand = PARTNER_BRANDS.find((b) => b.id === brand.pairsWithBrandId);

          return (
            <section
              key={brand.id}
              className="pt-10 border-t border-[#E5E5E5] space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
                    {brand.origin} · {brand.ritualStep}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#141414]">
                    {brand.name}
                  </h2>
                  <p className="text-sm font-medium text-[#141414]">{brand.tagline}</p>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                    {brand.description}
                  </p>

                  {pairedBrand && (
                    <div className="p-4 bg-[#FFF5F6] border border-[#C8102E]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <p className="text-[#141414]">
                        <span className="font-semibold text-[#C8102E]">
                          Correlates with {pairedBrand.name}:
                        </span>{' '}
                        {brand.pairsNote}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo('collections', { category: 'all', brand: brand.id })
                        }
                        className="inline-flex items-center gap-1.5 font-semibold text-[#C8102E] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Shop {brand.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {brandProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
