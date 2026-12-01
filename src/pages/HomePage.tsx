import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PARTNER_BRANDS } from '../data/brands';
import { JOURNAL_ARTICLES } from '../data/journal';
import { BrandId } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export function HomePage() {
  const { navigateTo, reviews } = useStore();
  const [selectedBrandTab, setSelectedBrandTab] = useState<BrandId | 'featured'>('featured');

  const displayedProducts = useMemo(() => {
    if (selectedBrandTab === 'featured') {
      return PRODUCTS.filter((p) => p.featured).slice(0, 6);
    }
    return PRODUCTS.filter((p) => p.brandId === selectedBrandTab);
  }, [selectedBrandTab]);

  const spotlightArticle = JOURNAL_ARTICLES[0];
  const topReviews = reviews.slice(0, 3);

  return (
    <div className="bg-white">
      {/* SECTION 1: Traditional Split Luxury Storefront Hero */}
      <section className="border-b border-[#E5E5E5] bg-white">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 px-4 sm:px-8 lg:pr-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-center space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-xs uppercase tracking-[0.22em] text-[#C8102E] font-semibold"
            >
              LUMIÈRE Paris &amp; 5 Partner Houses
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#141414] leading-[1.08] text-balance"
            >
              Precision Skincare. Six Correlated Houses.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed max-w-xl"
            >
              Discover French botanical bio-fermentation and Swiss clinical dermatology
              engineered to layer seamlessly from morning cleanse to mineral SPF.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="pt-2 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
                className="px-7 py-3.5 bg-[#C8102E] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#A00C24] transition-colors inline-flex items-center gap-2.5 min-h-[44px]"
              >
                <span>Shop All Skincare</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo('brands')}
                className="px-7 py-3.5 border border-[#141414] text-[#141414] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#141414] hover:text-white transition-colors min-h-[44px]"
              >
                Explore 6 Partner Brands
              </button>
            </motion.div>

            {/* Traditional 4-column Storefront Assurance Row */}
            <div className="pt-8 mt-4 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <p className="font-semibold text-[#141414]">6 Partner Houses</p>
                <p className="text-[#6E6E6E] mt-0.5">Synergistic formulas</p>
              </div>
              <div>
                <p className="font-semibold text-[#141414]">Free Shipping</p>
                <p className="text-[#6E6E6E] mt-0.5">Express orders $180+</p>
              </div>
              <div>
                <p className="font-semibold text-[#141414]">2 Free Samples</p>
                <p className="text-[#6E6E6E] mt-0.5">Included every order</p>
              </div>
              <div>
                <p className="font-semibold text-[#141414]">30-Day Returns</p>
                <p className="text-[#6E6E6E] mt-0.5">Complimentary courier</p>
              </div>
            </div>
          </div>

          {/* Right Full-Height Campaign Photography */}
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[580px] bg-[#F7F7F7]">
            <img
              src="/src/assets/images/hero_lumiere_campaign_1796096643795.jpg"
              alt="LUMIÈRE luxury skincare bottle and cream jar on natural stone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: Correlated Brand Showcase & Bestsellers Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 lg:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5E5E5]">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
              Shop by House or Category
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414]">
              Signature Formulations Across Our Brands
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('brands')}
            className="text-xs uppercase tracking-[0.16em] font-semibold text-[#C8102E] hover:underline inline-flex items-center gap-1.5 self-start md:self-auto"
          >
            <span>See How All 6 Brands Layer Together</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clickable Correlated Brand Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedBrandTab('featured')}
            className={`p-3.5 text-left border transition-colors ${
              selectedBrandTab === 'featured'
                ? 'bg-[#C8102E] text-white border-[#C8102E]'
                : 'bg-[#F7F7F7] text-[#141414] border-[#E5E5E5] hover:border-[#141414]'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider">Bestsellers</p>
            <p
              className={`text-[11px] mt-0.5 truncate ${
                selectedBrandTab === 'featured' ? 'text-white/85' : 'text-[#6E6E6E]'
              }`}
            >
              Signature Six
            </p>
          </button>

          {PARTNER_BRANDS.map((brand) => {
            const active = selectedBrandTab === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => setSelectedBrandTab(brand.id)}
                className={`p-3.5 text-left border transition-colors ${
                  active
                    ? 'bg-[#C8102E] text-white border-[#C8102E]'
                    : 'bg-white text-[#141414] border-[#E5E5E5] hover:border-[#C8102E]'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider truncate">
                  {brand.name}
                </p>
                <p
                  className={`text-[11px] mt-0.5 truncate ${
                    active ? 'text-white/85' : 'text-[#6E6E6E]'
                  }`}
                >
                  {brand.specialty.split('&')[0].trim()}
                </p>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
            className="px-8 py-3.5 bg-[#141414] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#333333] transition-colors inline-flex items-center gap-2 min-h-[44px]"
          >
            <span>Browse Full Catalog (14 Products)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* SECTION 3: Cross-Brand Regimen & Clinical Proof Split */}
      <section className="bg-[#F7F7F7] border-y border-[#E5E5E5] py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#E5E5E5] overflow-hidden min-h-[380px] lg:min-h-[520px]">
            <ResilientImage
              src="/src/assets/images/editorial_science_ritual_1796096646677.jpg"
              alt="LUMIÈRE clinical skincare portrait"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                Cross-Brand Clinical Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#141414] leading-[1.12] text-balance">
                One Unified Protocol Built Across Six Specialist Labs
              </h2>
              <p className="text-base text-[#4A4A4A] leading-relaxed max-w-2xl">
                Every house within the LUMIÈRE Group shares pH calibration, non-comedogenic
                emulsifiers, and cold-processed bio-ferments—so you can pair Valais Labs
                cleansers, Aura Botanica essences, LUMIÈRE Paris serums, and Solaire Haute SPF
                without friction or pilling.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('diagnostic')}
                  className="px-6 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24] transition-colors min-h-[44px]"
                >
                  Take the 60-Second Skin Quiz
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('ingredients')}
                  className="px-6 py-3.5 bg-white border border-[#141414] text-[#141414] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#141414] hover:text-white transition-colors min-h-[44px]"
                >
                  Explore Active Ingredients
                </button>
              </div>
            </div>

            {/* Claim-to-Proof Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E5E5E5]">
              <div>
                <p className="font-display text-4xl font-semibold text-[#C8102E] tabular-nums">
                  +46%
                </p>
                <p className="mt-1 text-sm font-semibold text-[#141414]">
                  Visible Radiance (28 Days)
                </p>
                <p className="mt-1 text-xs text-[#6E6E6E]">
                  LUMIÈRE Paris 10% Vitamin C Ester clinical trial (n=64)
                </p>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold text-[#C8102E] tabular-nums">
                  −44%
                </p>
                <p className="mt-1 text-sm font-semibold text-[#141414]">
                  Moisture Loss Reduction
                </p>
                <p className="mt-1 text-xs text-[#6E6E6E]">
                  Valais Labs 3:1:1 Ceramide barrier evaluation at Day 14
                </p>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold text-[#C8102E] tabular-nums">
                  SPF 50
                </p>
                <p className="mt-1 text-sm font-semibold text-[#141414]">
                  Zero-Cast Mineral Shield
                </p>
                <p className="mt-1 text-xs text-[#6E6E6E]">
                  Solaire Haute PA++++ tested across Fitzpatrick I–VI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Editorial Monograph & Verified Client Voices */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 lg:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E5E5E5] p-6 sm:p-10">
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden bg-[#F7F7F7]">
            <ResilientImage
              src={spotlightArticle.image}
              alt={spotlightArticle.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#6E6E6E]">
              <span className="text-[#C8102E] font-semibold uppercase tracking-wider">
                The Skincare Journal
              </span>
              <span aria-hidden="true">·</span>
              <span>{spotlightArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{spotlightArticle.readTime}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414] text-balance">
              {spotlightArticle.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed max-w-xl">
              {spotlightArticle.excerpt}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => navigateTo('journal')}
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#C8102E] border-b border-[#C8102E] pb-1 hover:text-[#141414] hover:border-[#141414] transition-colors inline-flex items-center gap-2"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#4A4A4A] hover:text-[#141414] transition-colors"
              >
                About Our Houses
              </button>
            </div>
          </div>
        </div>

        {/* Verified Reviews Strip */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                Verified Client Reviews
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#141414]">
                Trusted by Clients Worldwide
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('reviews')}
              className="text-xs uppercase tracking-[0.16em] font-semibold text-[#C8102E] hover:underline self-start sm:self-auto"
            >
              Read All Reviews ({reviews.length})
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {topReviews.map((review) => (
              <article
                key={review.id}
                className="bg-[#F7F7F7] border border-[#E5E5E5] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6E6E6E]">
                    <div
                      className="flex items-center gap-0.5 text-[#C8102E]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span>{review.skinType} Skin</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#141414] leading-snug">
                    &ldquo;{review.title}&rdquo;
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{review.comment}</p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] text-xs text-[#6E6E6E]">
                  <p className="font-semibold text-[#141414]">
                    {review.authorName} · {review.authorLocation}
                  </p>
                  <p className="mt-0.5">{review.productName}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
