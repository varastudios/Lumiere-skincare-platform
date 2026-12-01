import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PARTNER_BRANDS } from '../data/brands';
import { INGREDIENTS } from '../data/ingredients';
import { BottleIllustration } from '../components/BottleIllustration';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const {
    selectedProductSlug,
    navigateTo,
    addToCart,
    toggleWishlist,
    isWishlisted,
    reviews,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? PRODUCTS[0],
    [selectedProductSlug]
  );

  const brandInfo = PARTNER_BRANDS.find((b) => b.id === product.brandId);

  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [galleryTab, setGalleryTab] = useState<'studio' | 'vessel' | 'profile'>('studio');
  const [detailTab, setDetailTab] = useState<'benefits' | 'ingredients' | 'ritual'>('benefits');

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setGalleryTab('studio');
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const keyIngredients = INGREDIENTS.filter((ing) =>
    product.keyIngredientIds.includes(ing.id)
  );

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const correlatedProducts = product.correlatedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const saved = isWishlisted(product.id);

  return (
    <div className="pb-24 lg:pb-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-8 lg:pt-10">
        {/* Traditional E-Commerce Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E6E] mb-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="hover:text-[#141414]"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() =>
              navigateTo('collections', { category: 'all', brand: product.brandId })
            }
            className="text-[#C8102E] font-medium hover:underline"
          >
            {product.brandName}
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() =>
              navigateTo('collections', { category: product.category, brand: 'all' })
            }
            className="hover:text-[#141414]"
          >
            {product.categoryLabel}
          </button>
          <span>/</span>
          <span className="text-[#141414] font-medium truncate">{product.name}</span>
        </nav>

        {/* Main Sticky Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Interactive Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-[4/3] w-full bg-[#F7F7F7] border border-[#E5E5E5] overflow-hidden">
              {galleryTab === 'studio' && (
                <ResilientImage
                  src={product.image}
                  alt={product.name}
                  silhouette={product.silhouette}
                  fallbackLabel={product.name}
                  className="w-full h-full object-cover"
                />
              )}

              {galleryTab === 'vessel' && (
                <BottleIllustration
                  silhouette={product.silhouette}
                  label={`${product.brandName} · ${activeVariant.size}`}
                  className="w-full h-full"
                />
              )}

              {galleryTab === 'profile' && (
                <div className="w-full h-full bg-white p-8 sm:p-10 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                      {product.brandName} · Formulation Spec
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#141414]">
                      {product.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-y border-[#E5E5E5] py-5 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Texture</p>
                      <p className="mt-1 text-[#141414] font-medium">{product.texture}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Scent Profile</p>
                      <p className="mt-1 text-[#141414] font-medium">{product.scentProfile}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Skin Types</p>
                      <p className="mt-1 text-[#141414]">{product.skinTypes.join(' · ')}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Primary Targets</p>
                      <p className="mt-1 text-[#141414]">{product.concerns.join(' · ')}</p>
                    </div>
                  </div>

                  <p className="text-xs text-[#6E6E6E]">
                    SKU {activeVariant.sku} · Origin: {brandInfo?.origin ?? 'Paris'}
                  </p>
                </div>
              )}
            </div>

            {/* Gallery View Switcher */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'studio' as const, label: 'Product Photo' },
                { id: 'vessel' as const, label: 'Vessel Diagram' },
                { id: 'profile' as const, label: 'Texture & Spec' },
              ].map((view) => (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setGalleryTab(view.id)}
                  className={`py-2.5 text-xs uppercase tracking-wider font-semibold border transition-colors ${
                    galleryTab === view.id
                      ? 'bg-[#141414] text-white border-[#141414]'
                      : 'bg-white text-[#4A4A4A] border-[#E5E5E5] hover:border-[#141414]'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 pb-6 border-b border-[#E5E5E5]">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('collections', { category: 'all', brand: product.brandId })
                  }
                  className="uppercase tracking-[0.18em] text-[#C8102E] font-semibold hover:underline"
                >
                  {product.brandName}
                </button>
                <span aria-hidden="true" className="text-[#6E6E6E]">·</span>
                <span className="text-[#6E6E6E]">{product.subtitle}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#141414] leading-[1.1] text-balance">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-2xl font-semibold text-[#141414] tabular-nums">
                  ${activeVariant.price}
                </p>

                <button
                  type="button"
                  onClick={() => navigateTo('reviews')}
                  className="inline-flex items-center gap-1.5 text-xs text-[#4A4A4A] hover:text-[#141414] tabular-nums"
                >
                  <Star className="w-3.5 h-3.5 fill-[#C8102E] text-[#C8102E]" />
                  <span className="font-semibold text-[#141414]">{product.rating.toFixed(1)}</span>
                  <span>({product.reviewCount} verified reviews)</span>
                </button>
              </div>

              <p className="text-base text-[#4A4A4A] leading-relaxed">
                {product.editorialDescription}
              </p>
            </div>

            {/* Volume / Variation Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.14em] text-[#6E6E6E] font-semibold">
                  Select Size
                </span>
                <span className="text-[#141414] font-medium tabular-nums">
                  {activeVariant.inStock ? 'In Stock · Ready to Ship' : 'Out of Stock'}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`px-5 py-3 text-sm border transition-colors min-h-[44px] tabular-nums font-medium ${
                      variant.id === activeVariant.id
                        ? 'bg-[#141414] text-white border-[#141414]'
                        : 'bg-white text-[#141414] border-[#E5E5E5] hover:border-[#141414]'
                    }`}
                  >
                    {variant.size} — ${variant.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Crimson Primary Buy CTA + Wishlist */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center justify-between border border-[#E5E5E5] bg-white px-2 h-12 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#4A4A4A] hover:text-[#141414]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-[#141414] tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-[#4A4A4A] hover:text-[#141414]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, activeVariant.id, quantity, true)}
                className="flex-1 h-12 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#A00C24] transition-colors"
              >
                Add to Bag · ${(activeVariant.price * quantity).toFixed(2)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`h-12 px-4 border flex items-center justify-center transition-colors ${
                  saved
                    ? 'border-[#C8102E] bg-[#FFF5F6] text-[#C8102E]'
                    : 'border-[#E5E5E5] bg-white text-[#4A4A4A] hover:border-[#141414]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-[#C8102E]' : ''}`} />
              </button>
            </div>

            {/* Brand Correlation Note */}
            {brandInfo && (
              <div className="p-4 bg-[#F7F7F7] border border-[#E5E5E5] space-y-1.5 text-xs text-[#4A4A4A]">
                <div className="flex items-center gap-2 font-semibold text-[#141414]">
                  <ShieldCheck className="w-4 h-4 text-[#C8102E] shrink-0" />
                  <span>{brandInfo.name} · {brandInfo.ritualStep}</span>
                </div>
                <p>{brandInfo.pairsNote}</p>
              </div>
            )}

            {/* Clinical Tabs */}
            <div className="pt-2">
              <div className="flex border-b border-[#E5E5E5] gap-6">
                {[
                  { id: 'benefits' as const, label: 'Clinical Benefits' },
                  { id: 'ingredients' as const, label: 'Ingredients' },
                  { id: 'ritual' as const, label: 'How to Apply' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDetailTab(tab.id)}
                    className={`pb-3 text-xs uppercase tracking-[0.16em] font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                      detailTab === tab.id
                        ? 'border-[#C8102E] text-[#C8102E]'
                        : 'border-transparent text-[#6E6E6E] hover:text-[#141414]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-6 space-y-6">
                {detailTab === 'benefits' && (
                  <div className="space-y-6">
                    <ul className="space-y-2.5 text-sm text-[#4A4A4A]">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {product.clinicalClaims.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E5E5]">
                        {product.clinicalClaims.map((claim) => (
                          <div key={claim.label} className="p-4 bg-[#F7F7F7] border border-[#E5E5E5]">
                            <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">
                              {claim.stat}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[#141414]">{claim.label}</p>
                            <p className="mt-1 text-[11px] text-[#6E6E6E]">{claim.studyNote}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {detailTab === 'ingredients' && (
                  <div className="space-y-5">
                    <div className="space-y-3">
                      {keyIngredients.map((ing) => (
                        <div
                          key={ing.id}
                          className="p-4 bg-[#F7F7F7] border border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs uppercase tracking-wider text-[#C8102E] font-semibold">
                              {ing.category} · {ing.concentrationRange}
                            </p>
                            <h4 className="font-display text-xl text-[#141414] mt-0.5">
                              {ing.name}
                            </h4>
                            <p className="text-xs text-[#4A4A4A] mt-1">{ing.summary}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigateTo('ingredients', { ingredientId: ing.id })}
                            className="text-xs uppercase tracking-wider font-semibold text-[#141414] underline underline-offset-4 hover:text-[#C8102E] whitespace-nowrap shrink-0"
                          >
                            Ingredient Profile
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E5E5E5]">
                      <p className="text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1.5">
                        Full INCI List
                      </p>
                      <p className="text-xs text-[#4A4A4A] leading-relaxed">
                        {product.fullIngredients}
                      </p>
                    </div>
                  </div>
                )}

                {detailTab === 'ritual' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 bg-[#F7F7F7] border border-[#E5E5E5] space-y-2">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#C8102E] font-semibold">
                        Morning Routine
                      </p>
                      <p className="text-sm text-[#4A4A4A] leading-relaxed">
                        {product.usageMorning}
                      </p>
                    </div>
                    <div className="p-5 bg-[#F7F7F7] border border-[#E5E5E5] space-y-2">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#C8102E] font-semibold">
                        Evening Routine
                      </p>
                      <p className="text-sm text-[#4A4A4A] leading-relaxed">
                        {product.usageEvening}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Product-Specific Verified Reviews */}
        {productReviews.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#E5E5E5] space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                  Verified Impressions
                </p>
                <h2 className="mt-1 font-display text-3xl text-[#141414]">
                  Client Reviews for {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('reviews')}
                className="text-xs uppercase tracking-wider font-semibold text-[#C8102E] underline underline-offset-4"
              >
                Write a Review
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {productReviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-[#F7F7F7] border border-[#E5E5E5] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6E6E6E]">
                    <div className="flex items-center gap-0.5 text-[#C8102E]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span>
                      {rev.skinType} Skin · {rev.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-[#141414]">{rev.title}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{rev.comment}</p>
                  <p className="text-xs text-[#6E6E6E]">
                    {rev.authorName} · {rev.authorLocation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Correlated Companion Formulations Across Sister Brands */}
        <section className="mt-20 pt-14 border-t border-[#E5E5E5] space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                Cross-Brand Synergy
              </p>
              <h2 className="mt-1 font-display text-3xl text-[#141414]">
                Correlated Companions Across Our Houses
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('brands')}
              className="text-xs uppercase tracking-wider font-semibold text-[#141414] underline underline-offset-4 hover:text-[#C8102E]"
            >
              Explore All 6 Brands
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {correlatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E5E5] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#141414] truncate">{product.name}</p>
          <p className="text-xs text-[#6E6E6E] tabular-nums">
            {activeVariant.size} · ${activeVariant.price}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, activeVariant.id, 1, true)}
          className="px-5 py-2.5 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold whitespace-nowrap shrink-0"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
