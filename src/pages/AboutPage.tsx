import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PARTNER_BRANDS } from '../data/brands';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  const { navigateTo } = useStore();

  return (
    <div className="space-y-20 pb-20 bg-white">
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-14 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
              House of Lumière · Paris &amp; Switzerland
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#141414] leading-[1.08] text-balance">
              Six Specialist Laboratories Under One Standard
            </h1>
            <p className="text-base text-[#4A4A4A] leading-relaxed max-w-xl">
              Founded in Paris by biochemist Dr. Camille Laurent and botanical formulator Henri
              Moreau, the LUMIÈRE Group brings together six independent European skincare houses—each
              devoted to mastering one critical phase of daily dermal health.
            </p>
            <p className="text-base text-[#4A4A4A] leading-relaxed max-w-xl">
              From Valais Labs ceramide barrier creams to Solaire Haute zero-cast mineral sunscreens,
              every formula is co-tested for pH harmony and seamless layering.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigateTo('brands')}
                className="px-6 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold inline-flex items-center gap-2 hover:bg-[#A00C24] transition-colors"
              >
                <span>Meet All 6 Houses</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('ingredients')}
                className="px-6 py-3.5 border border-[#141414] text-[#141414] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#141414] hover:text-white transition-colors"
              >
                Formulation Standards
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[3/4] lg:aspect-auto lg:min-h-[520px] bg-[#F7F7F7] border border-[#E5E5E5] overflow-hidden">
            <ResilientImage
              src="/src/assets/images/editorial_science_ritual_1796096646677.jpg"
              alt="LUMIÈRE Parisian beauty editorial"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7F7] border-y border-[#E5E5E5] py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
              Our Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#141414]">
              Correlated Sister Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_BRANDS.map((brand) => (
              <div key={brand.id} className="p-6 bg-white border border-[#E5E5E5] space-y-2.5">
                <p className="text-xs uppercase tracking-wider text-[#C8102E] font-semibold">
                  {brand.origin}
                </p>
                <h3 className="font-display text-2xl text-[#141414]">{brand.name}</h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">{brand.tagline}</p>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('collections', { category: 'all', brand: brand.id })
                  }
                  className="pt-2 text-xs uppercase tracking-wider font-semibold text-[#141414] hover:text-[#C8102E] inline-flex items-center gap-1"
                >
                  <span>Shop {brand.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
