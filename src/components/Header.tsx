import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const { route, navigateTo, cartCount, wishlist, setIsCartOpen } = useStore();
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [maisonOpen, setMaisonOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const maisonRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (maisonRef.current && !maisonRef.current.contains(e.target as Node)) {
        setMaisonOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.concerns.some((c) => c.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const go = (page: PageRoute, options?: Parameters<typeof navigateTo>[1]) => {
    setMaisonOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    navigateTo(page, options);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-[#C8102E] border-[#C8102E]'
        : 'text-[#4A4A4A] border-transparent hover:text-[#141414] hover:border-[#141414]/30'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E5E5]">
      {/* Classic Crimson Announcement Strip (<= 32px) */}
      {!bannerDismissed && (
        <div className="bg-[#C8102E] text-white px-4 py-1.5 text-[11px] sm:text-xs flex items-center justify-center relative">
          <p className="text-center tracking-wide truncate pr-6 font-medium">
            Free Express Shipping over $180 · Use code{' '}
            <span className="underline underline-offset-2 font-semibold">LUMIERE15</span> for 15% off across all 6 partner houses
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Traditional Top Bar Contract */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 -ml-2 text-[#141414] hover:bg-[#F7F7F7] rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go('home');
            }}
            className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.2em] text-[#141414] whitespace-nowrap shrink-0"
          >
            LUMIÈRE
          </a>
        </div>

        {/* Zone 2: 5 Concise Single-Line Traditional Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              go('collections', { category: 'all', brand: 'all' });
            }}
            className={navLinkClass(route === 'collections' || route === 'product')}
          >
            Shop All
          </a>
          <a
            href="#brands"
            onClick={(e) => {
              e.preventDefault();
              go('brands');
            }}
            className={navLinkClass(route === 'brands')}
          >
            Brands
          </a>
          <a
            href="#diagnostic"
            onClick={(e) => {
              e.preventDefault();
              go('diagnostic');
            }}
            className={navLinkClass(route === 'diagnostic')}
          >
            Skin Quiz
          </a>
          <a
            href="#journal"
            onClick={(e) => {
              e.preventDefault();
              go('journal');
            }}
            className={navLinkClass(route === 'journal')}
          >
            Journal
          </a>

          <div ref={maisonRef} className="relative">
            <button
              type="button"
              onClick={() => setMaisonOpen((prev) => !prev)}
              aria-expanded={maisonOpen}
              className={`${navLinkClass(
                route === 'ingredients' ||
                  route === 'about' ||
                  route === 'reviews' ||
                  route === 'contact'
              )} inline-flex items-center gap-1`}
            >
              <span>Maison</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  maisonOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {maisonOpen && (
              <div className="absolute left-0 top-full mt-3 w-56 bg-white border border-[#E5E5E5] shadow-lg py-2 z-50">
                <button
                  type="button"
                  onClick={() => go('ingredients')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#141414] hover:bg-[#F7F7F7] hover:text-[#C8102E] transition-colors"
                >
                  Ingredients &amp; Research
                </button>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#141414] hover:bg-[#F7F7F7] hover:text-[#C8102E] transition-colors"
                >
                  About House of Lumière
                </button>
                <button
                  type="button"
                  onClick={() => go('reviews')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#141414] hover:bg-[#F7F7F7] hover:text-[#C8102E] transition-colors"
                >
                  Customer Reviews
                </button>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#141414] hover:bg-[#F7F7F7] hover:text-[#C8102E] transition-colors"
                >
                  Contact &amp; Consultations
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Search, Account, Wishlist & Red Primary Bag CTA */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products and brands"
            className="p-2.5 text-[#4A4A4A] hover:text-[#C8102E] hover:bg-[#F7F7F7] rounded-full transition-colors"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => go('account')}
            aria-label="Wishlist"
            className="hidden sm:inline-flex relative p-2.5 text-[#4A4A4A] hover:text-[#C8102E] hover:bg-[#F7F7F7] rounded-full transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C8102E]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => go('account')}
            aria-label="Client account"
            className="p-2.5 text-[#4A4A4A] hover:text-[#C8102E] hover:bg-[#F7F7F7] rounded-full transition-colors"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-1 inline-flex items-center gap-2 px-4 py-2 bg-[#C8102E] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Expandable Live Search Overlay */}
      {searchOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-4 sm:px-8 py-6 shadow-md">
          <div className="max-w-[1000px] mx-auto">
            <div className="flex items-center gap-3 border-b border-[#141414]/20 pb-3">
              <Search className="w-4 h-4 text-[#6E6E6E] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by brand (Valais Labs, Cellule 09), product, or concern..."
                className="w-full bg-transparent text-sm sm:text-base text-[#141414] placeholder:text-[#6E6E6E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-[#4A4A4A] hover:text-[#141414]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-[0.14em] text-[#6E6E6E]">
                  {searchQuery ? 'Matching Products' : 'Popular Formulations'}
                </span>
                <button
                  type="button"
                  onClick={() => go('collections', { category: 'all', brand: 'all' })}
                  className="text-xs font-semibold text-[#C8102E] hover:underline"
                >
                  Browse All 14 Products
                </button>
              </div>

              {searchResults.length === 0 ? (
                <p className="text-sm text-[#4A4A4A] py-4">
                  No formulations matched &ldquo;{searchQuery}&rdquo;. Try searching for Serum, Valais Labs, or SPF.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => go('product', { productSlug: product.slug })}
                      className="flex items-center gap-3 p-2.5 text-left bg-[#F7F7F7] hover:bg-[#EFEFEF] border border-[#E5E5E5] transition-colors"
                    >
                      <div className="w-14 h-14 shrink-0 overflow-hidden bg-white">
                        <ResilientImage
                          src={product.image}
                          alt={product.name}
                          silhouette={product.silhouette}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E] truncate">
                          {product.brandName}
                        </p>
                        <p className="text-sm font-medium text-[#141414] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#4A4A4A] tabular-nums mt-0.5">
                          ${product.price}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E5] bg-white px-6 py-6 space-y-2">
          {[
            { label: 'Home', page: 'home' as PageRoute },
            { label: 'Shop All Skincare', page: 'collections' as PageRoute },
            { label: 'House & Partner Brands', page: 'brands' as PageRoute },
            { label: 'Skin Discovery Quiz', page: 'diagnostic' as PageRoute },
            { label: 'Ingredients & Research', page: 'ingredients' as PageRoute },
            { label: 'Skincare Journal', page: 'journal' as PageRoute },
            { label: 'About House of Lumière', page: 'about' as PageRoute },
            { label: 'Customer Reviews', page: 'reviews' as PageRoute },
            { label: 'Contact & Consultations', page: 'contact' as PageRoute },
            { label: 'Account & Wishlist', page: 'account' as PageRoute },
          ].map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => go(item.page)}
              className={`block w-full text-left py-2.5 text-base border-b border-[#E5E5E5] ${
                route === item.page ? 'text-[#C8102E] font-semibold' : 'text-[#4A4A4A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
