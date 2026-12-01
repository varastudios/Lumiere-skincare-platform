import { Heart, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigateTo, addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const defaultVariant = product.variants[0];

  return (
    <article className="group flex flex-col bg-white border border-[#E5E5E5] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(20,20,20,0.07)]">
      {/* Uniform 4:3 Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F7]">
        <button
          type="button"
          onClick={() => navigateTo('product', { productSlug: product.slug })}
          className="block w-full h-full text-left focus-visible:outline-none"
          aria-label={`View ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            silhouette={product.silhouette}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E5E5E5] flex items-center justify-center text-[#141414] hover:border-[#C8102E] transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-[#C8102E] text-[#C8102E]' : 'text-[#4A4A4A]'
            }`}
          />
        </button>
      </div>

      {/* Traditional E-Commerce Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Clean Brand + Category metadata line (zero pill boxes) */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() =>
                navigateTo('collections', { category: 'all', brand: product.brandId })
              }
              className="font-semibold uppercase tracking-[0.12em] text-[#C8102E] hover:underline truncate"
            >
              {product.brandName}
            </button>
            {product.tag && (
              <span className="text-[11px] font-medium text-[#6E6E6E] whitespace-nowrap shrink-0">
                {product.tag}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-xl font-medium text-[#141414] leading-snug">
            <button
              type="button"
              onClick={() => navigateTo('product', { productSlug: product.slug })}
              className="text-left hover:text-[#C8102E] transition-colors"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1 text-xs text-[#6E6E6E] truncate">
            {product.categoryLabel} · {defaultVariant.size} · {product.subtitle}
          </p>

          <p className="mt-2.5 text-sm text-[#4A4A4A] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-[#141414] tabular-nums">
              ${defaultVariant.price}
            </p>
            <div className="flex items-center gap-1 text-xs text-[#6E6E6E] tabular-nums mt-0.5">
              <Star className="w-3 h-3 fill-[#C8102E] text-[#C8102E]" />
              <span className="font-medium text-[#141414]">{product.rating.toFixed(1)}</span>
              <span aria-hidden="true">·</span>
              <span>{product.reviewCount} reviews</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, defaultVariant.id, 1, true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C8102E] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  );
}
