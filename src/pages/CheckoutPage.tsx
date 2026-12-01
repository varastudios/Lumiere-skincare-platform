import React, { useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ResilientImage } from '../components/ResilientImage';

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    promoCode,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    tax,
    total,
    selectedSamples,
    account,
    placeOrder,
    navigateTo,
  } = useStore();

  const [fullName, setFullName] = useState(account.signedIn ? account.name : '');
  const [email, setEmail] = useState(account.email || '');
  const [phone, setPhone] = useState(account.defaultAddress?.phone || '');
  const [line1, setLine1] = useState(account.defaultAddress?.line1 || '');
  const [city, setCity] = useState(account.defaultAddress?.city || '');
  const [postalCode, setPostalCode] = useState(account.defaultAddress?.postalCode || '');
  const [country, setCountry] = useState(account.defaultAddress?.country || 'United States');
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [error, setError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl text-[#141414]">Your Shopping Bag is Empty</h1>
        <p className="text-sm text-[#4A4A4A]">
          Select formulations from our collections before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
          className="px-7 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold"
        >
          Shop All Skincare
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !phone.trim() ||
      !line1.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setError('Please complete all required shipping and contact fields.');
      return;
    }

    if (paymentMethod === 'Card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setError('Please provide valid payment card details or choose Cash on Delivery.');
        return;
      }
    }

    setError('');
    placeOrder({
      shippingAddress: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        line1: line1.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
      },
      paymentMethod,
    });
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 lg:py-16">
      <button
        type="button"
        onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#6E6E6E] hover:text-[#141414] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Continue Shopping</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <form onSubmit={handlePlaceOrder} noValidate className="lg:col-span-7 space-y-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
              Atelier Dispatch
            </p>
            <h1 className="mt-1 font-display text-4xl text-[#141414]">Secure Checkout</h1>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-[#E5E5E5] space-y-5">
            <h2 className="font-display text-2xl text-[#141414]">01. Client &amp; Shipping Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Camille Desrosiers"
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@domain.com"
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0184"
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Country *
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                Street Address *
              </label>
              <input
                type="text"
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                placeholder="42 Mercer Street, Suite 4B"
                className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  City / State *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York, NY"
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10013"
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-[#E5E5E5] space-y-4">
            <h2 className="font-display text-2xl text-[#141414]">02. Delivery Speed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setShippingMethod('standard')}
                className={`p-4 text-left border transition-colors ${
                  shippingMethod === 'standard'
                    ? 'bg-[#FFF5F6] border-[#C8102E]'
                    : 'bg-[#F7F7F7] border-[#E5E5E5]'
                }`}
              >
                <div className="flex justify-between text-sm font-semibold text-[#141414]">
                  <span>Standard Courier (3–4 Days)</span>
                  <span className="tabular-nums">
                    {subtotal - discount >= 180 ? 'Free' : '$14.00'}
                  </span>
                </div>
                <p className="text-xs text-[#6E6E6E] mt-1">
                  Free on orders over $180
                </p>
              </button>

              <button
                type="button"
                onClick={() => setShippingMethod('express')}
                className={`p-4 text-left border transition-colors ${
                  shippingMethod === 'express'
                    ? 'bg-[#FFF5F6] border-[#C8102E]'
                    : 'bg-[#F7F7F7] border-[#E5E5E5]'
                }`}
              >
                <div className="flex justify-between text-sm font-semibold text-[#141414]">
                  <span>Express Air (1–2 Days)</span>
                  <span className="tabular-nums">$22.00</span>
                </div>
                <p className="text-xs text-[#6E6E6E] mt-1">Temperature-controlled transit</p>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-[#E5E5E5] space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#141414]">03. Payment Method</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6E6E]">
                <Lock className="w-3.5 h-3.5" />
                <span>256-bit Encrypted</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`py-3 px-4 text-xs uppercase tracking-wider font-semibold border ${
                  paymentMethod === 'Card'
                    ? 'bg-[#C8102E] text-white border-[#C8102E]'
                    : 'bg-[#F7F7F7] text-[#4A4A4A] border-[#E5E5E5]'
                }`}
              >
                Credit / Debit Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('Cash on Delivery')}
                className={`py-3 px-4 text-xs uppercase tracking-wider font-semibold border ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'bg-[#C8102E] text-white border-[#C8102E]'
                    : 'bg-[#F7F7F7] text-[#4A4A4A] border-[#E5E5E5]'
                }`}
              >
                Cash on Delivery (COD)
              </button>
            </div>

            {paymentMethod === 'Card' ? (
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4532 •••• •••• 8910"
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] tabular-nums"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                      Expiry (MM/YY) *
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="08/29"
                      className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                      Security Code *
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="412"
                      className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#FFF5F6] border border-[#C8102E]/30 text-sm text-[#4A4A4A] space-y-1">
                <p className="font-semibold text-[#141414]">
                  Pay upon courier arrival — Total due: ${total.toFixed(2)}
                </p>
                <p className="text-xs">
                  Courier verifies phone prior to dispatch. Free shipping threshold applies above $180.
                </p>
              </div>
            )}
          </div>

          {error && (
            <p className="text-sm text-[#C8102E] bg-[#FFF5F6] px-4 py-3 border border-[#C8102E]/30">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-[#C8102E] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#A00C24] transition-colors tabular-nums"
          >
            Place Order · ${total.toFixed(2)}
          </button>
        </form>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 p-6 sm:p-8 bg-[#F7F7F7] border border-[#E5E5E5] space-y-6">
          <h2 className="font-display text-2xl text-[#141414]">Order Summary</h2>

          <ul className="divide-y divide-[#E5E5E5]">
            {cart.map((item) => {
              const prod = PRODUCTS.find((p) => p.id === item.productId);
              if (!prod) return null;
              const variant =
                prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];

              return (
                <li key={`${item.productId}-${item.variantId}`} className="py-3.5 flex gap-3.5">
                  <div className="w-16 h-16 shrink-0 bg-white border border-[#E5E5E5] overflow-hidden">
                    <ResilientImage
                      src={prod.image}
                      alt={prod.name}
                      silhouette={prod.silhouette}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E]">
                      {prod.brandName}
                    </p>
                    <p className="text-sm font-medium text-[#141414] truncate">{prod.name}</p>
                    <p className="text-xs text-[#6E6E6E] tabular-nums">
                      {variant.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#141414] tabular-nums">
                    ${(variant.price * item.quantity).toFixed(2)}
                  </p>
                </li>
              );
            })}
          </ul>

          {selectedSamples.length > 0 && (
            <div className="pt-3 border-t border-[#E5E5E5] text-xs text-[#4A4A4A]">
              <p className="uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                Complimentary Samples
              </p>
              <p>{selectedSamples.join(' · ')}</p>
            </div>
          )}

          <div className="pt-4 border-t border-[#E5E5E5] space-y-2 text-sm">
            <div className="flex justify-between text-[#4A4A4A]">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#C8102E] font-medium">
                <span>Privilege ({promoCode})</span>
                <span className="tabular-nums">−${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#4A4A4A]">
              <span>Shipping</span>
              <span className="tabular-nums">
                {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-[#4A4A4A]">
              <span>Estimated Tax</span>
              <span className="tabular-nums">${tax.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-[#E5E5E5] flex justify-between text-lg font-semibold text-[#141414]">
              <span>Total</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6E6E6E]">
            <ShieldCheck className="w-4 h-4 text-[#C8102E] shrink-0" />
            <span>30-day complimentary returns on unopened glass vessels</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
