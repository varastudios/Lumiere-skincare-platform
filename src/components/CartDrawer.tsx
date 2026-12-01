import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { COMPLIMENTARY_SAMPLES, useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    promoCode,
    promoError,
    applyPromoCode,
    clearPromoCode,
    shippingCost,
    total,
    selectedSamples,
    toggleSample,
    navigateTo,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const freeShippingThreshold = 180;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - (subtotal - discount));
  const progressPercent = Math.min(100, ((subtotal - discount) / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyPromoCode(codeInput)) {
      setCodeInput('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-[#E5E5E5] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5E5E5] flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#141414]">
                  Shopping Bag
                </h2>
                <p className="text-xs text-[#6E6E6E] mt-0.5 tabular-nums">
                  {cart.reduce((a, b) => a + b.quantity, 0)} items selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="p-2 text-[#4A4A4A] hover:text-[#141414] hover:bg-[#F7F7F7] rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F7F7F7] border-b border-[#E5E5E5]">
                <p className="text-xs text-[#141414] font-medium tabular-nums">
                  {remainingForFreeShipping === 0
                    ? 'Free Express Shipping unlocked.'
                    : `Add $${remainingForFreeShipping.toFixed(0)} more for Free Express Shipping.`}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#E5E5E5] overflow-hidden">
                  <div
                    className="h-full bg-[#C8102E] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F7F7] flex items-center justify-center text-[#6E6E6E]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-[#141414]">
                      Your shopping bag is empty
                    </h3>
                    <p className="mt-2 text-sm text-[#4A4A4A] max-w-xs mx-auto">
                      Browse formulations across our six partner skincare houses or take the Skin
                      Discovery Quiz.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col gap-2.5 max-w-xs mx-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('collections', { category: 'all', brand: 'all' });
                      }}
                      className="w-full py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#A00C24] transition-colors"
                    >
                      Shop All Skincare
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('diagnostic');
                      }}
                      className="w-full py-3 border border-[#141414]/25 text-[#141414] text-xs uppercase tracking-wider font-semibold hover:bg-[#F7F7F7] transition-colors"
                    >
                      Take Skin Quiz
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-[#E5E5E5]">
                    {cart.map((item) => {
                      const product = PRODUCTS.find((p) => p.id === item.productId);
                      if (!product) return null;
                      const variant =
                        product.variants.find((v) => v.id === item.variantId) ??
                        product.variants[0];

                      return (
                        <li
                          key={`${item.productId}-${item.variantId}`}
                          className="py-4 first:pt-0 flex gap-4"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setIsCartOpen(false);
                              navigateTo('product', { productSlug: product.slug });
                            }}
                            className="w-20 h-20 shrink-0 bg-[#F7F7F7] border border-[#E5E5E5] overflow-hidden"
                          >
                            <ResilientImage
                              src={product.image}
                              alt={product.name}
                              silhouette={product.silhouette}
                              fallbackLabel={product.name}
                              className="w-full h-full object-cover"
                            />
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E]">
                                  {product.brandName} · {variant.size}
                                </p>
                                <h4 className="text-sm font-medium text-[#141414] leading-snug mt-0.5">
                                  {product.name}
                                </h4>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId, item.variantId)}
                                aria-label={`Remove ${product.name}`}
                                className="text-[#6E6E6E] hover:text-[#C8102E] p-1 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[#E5E5E5] bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.productId, item.variantId, item.quantity - 1)
                                  }
                                  aria-label="Decrease quantity"
                                  className="p-1.5 text-[#4A4A4A] hover:text-[#141414]"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-3 text-xs font-medium text-[#141414] tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.productId, item.variantId, item.quantity + 1)
                                  }
                                  aria-label="Increase quantity"
                                  className="p-1.5 text-[#4A4A4A] hover:text-[#141414]"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <p className="text-sm font-semibold text-[#141414] tabular-nums">
                                ${(variant.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Complimentary Samples Selector */}
                  <div className="pt-4 border-t border-[#E5E5E5]">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#6E6E6E] font-semibold mb-2.5">
                      Complimentary Partner Samples (Pick 2)
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {COMPLIMENTARY_SAMPLES.map((sample) => {
                        const selected = selectedSamples.includes(sample);
                        return (
                          <button
                            key={sample}
                            type="button"
                            onClick={() => toggleSample(sample)}
                            className={`flex items-center justify-between px-3 py-2 text-xs text-left border transition-colors ${
                              selected
                                ? 'bg-[#FFF5F6] border-[#C8102E] text-[#141414] font-medium'
                                : 'bg-white border-[#E5E5E5] text-[#4A4A4A] hover:border-[#141414]/35'
                            }`}
                          >
                            <span>{sample}</span>
                            {selected && <Check className="w-3.5 h-3.5 text-[#C8102E]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#F7F7F7] border-t border-[#E5E5E5] space-y-4">
                {promoCode ? (
                  <div className="flex items-center justify-between px-3 py-2 bg-[#FFF5F6] border border-[#C8102E]/30 text-xs text-[#141414]">
                    <span>
                      Code <span className="font-semibold text-[#C8102E]">{promoCode}</span> applied (−$
                      {discount.toFixed(2)})
                    </span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="text-[#6E6E6E] hover:text-[#141414] underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-1">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Promo code (try LUMIERE15)"
                        className="flex-1 bg-white border border-[#E5E5E5] px-3 py-2 text-xs text-[#141414] placeholder:text-[#6E6E6E] focus:outline-none focus:border-[#C8102E]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 border border-[#141414] text-xs font-semibold uppercase tracking-wider text-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-[11px] text-[#C8102E]">{promoError}</p>}
                  </form>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#4A4A4A]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#C8102E] font-medium">
                      <span>Privilege Savings</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4A4A4A]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E5E5] flex justify-between font-semibold text-base text-[#141414]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('checkout');
                  }}
                  className="w-full py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#A00C24] transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
