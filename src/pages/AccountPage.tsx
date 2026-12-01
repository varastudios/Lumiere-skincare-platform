import React, { useState } from 'react';
import { Heart, LogOut, Package, Sparkles, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

export function AccountPage() {
  const {
    account,
    signIn,
    signOut,
    wishlist,
    orders,
    navigateTo,
    addToCart,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'wishlist' | 'orders'>('wishlist');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState('');

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    setAuthError('');
    signIn(nameInput || 'Atelier Client', emailInput);
    setActiveTab('overview');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            {account.signedIn ? account.memberTier : 'Client Account'}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#141414]">
            {account.signedIn ? `Welcome back, ${account.name}` : 'Your LUMIÈRE Account'}
          </h1>
          {account.signedIn && (
            <p className="mt-1 text-sm text-[#4A4A4A]">{account.email}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'wishlist' as const, label: `Wishlist (${wishlistedProducts.length})` },
            { id: 'orders' as const, label: `Orders (${orders.length})` },
            { id: 'overview' as const, label: 'Profile & Skin Ritual' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-[#F7F7F7] border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          {account.signedIn && (
            <button
              type="button"
              onClick={signOut}
              className="px-3.5 py-2 border border-[#E5E5E5] text-xs text-[#6E6E6E] hover:text-[#141414] inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-[#141414] flex items-center gap-2.5">
              <Heart className="w-5 h-5 text-[#C8102E]" />
              <span>Saved Products</span>
            </h2>
            {wishlistedProducts.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  wishlistedProducts.forEach((p, idx) =>
                    addToCart(p.id, p.variants[0].id, 1, idx === wishlistedProducts.length - 1)
                  );
                }}
                className="text-xs uppercase tracking-wider font-semibold text-[#C8102E] underline underline-offset-4"
              >
                Add All Saved to Bag
              </button>
            )}
          </div>

          {wishlistedProducts.length === 0 ? (
            <div className="p-12 text-center bg-[#F7F7F7] border border-[#E5E5E5] space-y-4">
              <p className="font-display text-2xl text-[#141414]">Your wishlist is empty</p>
              <p className="text-sm text-[#4A4A4A]">
                Save formulations with the heart icon while browsing our six partner houses.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
                className="px-6 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold"
              >
                Shop All Skincare
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {wishlistedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="font-display text-3xl text-[#141414] flex items-center gap-2.5">
            <Package className="w-5 h-5 text-[#C8102E]" />
            <span>Order History</span>
          </h2>

          {orders.length === 0 ? (
            <div className="p-12 text-center bg-[#F7F7F7] border border-[#E5E5E5]">
              <p className="font-display text-2xl text-[#141414]">No orders placed yet</p>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 sm:p-8 bg-white border border-[#E5E5E5] space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#C8102E] font-semibold">
                        Order {order.orderNumber}
                      </p>
                      <p className="text-sm text-[#4A4A4A] mt-0.5">
                        Placed {order.createdAt} · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block text-xs font-semibold text-[#141414] bg-[#F7F7F7] border border-[#E5E5E5] px-3 py-1">
                        {order.status}
                      </span>
                      <p className="text-base font-semibold text-[#141414] tabular-nums mt-1">
                        Total: ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.productId}-${item.variantSize}`}
                        className="flex items-center gap-3.5"
                      >
                        <div className="w-16 h-16 shrink-0 bg-[#F7F7F7] border border-[#E5E5E5] overflow-hidden">
                          <ResilientImage
                            src={item.image}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-sm">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E]">
                            {item.brandName}
                          </p>
                          <p className="font-medium text-[#141414]">{item.productName}</p>
                          <p className="text-xs text-[#6E6E6E] tabular-nums">
                            {item.variantSize} · Qty {item.quantity} · ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-7 sm:p-8 bg-white border border-[#E5E5E5] space-y-5">
            <h2 className="font-display text-3xl text-[#141414] flex items-center gap-2.5">
              <User className="w-5 h-5 text-[#C8102E]" />
              <span>{account.signedIn ? 'Member Profile' : 'Sign In or Register'}</span>
            </h2>

            {account.signedIn ? (
              <div className="space-y-4 text-sm text-[#4A4A4A]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Client Name</p>
                  <p className="text-base font-medium text-[#141414] mt-0.5">{account.name}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Email</p>
                  <p className="text-base font-medium text-[#141414] mt-0.5">{account.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Membership Tier</p>
                  <p className="text-base font-semibold text-[#C8102E] mt-0.5">
                    {account.memberTier} · Complimentary Samples
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                <p className="text-sm text-[#4A4A4A]">
                  Sign in with your email to save your personalized cross-brand routine and track orders.
                </p>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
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
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414]"
                  />
                </div>
                {authError && <p className="text-xs text-[#C8102E]">{authError}</p>}
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24]"
                >
                  Sign In to Account
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 p-7 sm:p-8 bg-[#F7F7F7] border border-[#E5E5E5] space-y-5">
            <h2 className="font-display text-3xl text-[#141414] flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#C8102E]" />
              <span>Your Skin Prescription</span>
            </h2>

            {account.skinProfile ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Skin Type</p>
                    <p className="font-semibold text-[#141414] mt-0.5">
                      {account.skinProfile.skinType}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Sensitivity</p>
                    <p className="font-semibold text-[#141414] mt-0.5">
                      {account.skinProfile.sensitivity}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">
                      Primary Priorities
                    </p>
                    <p className="font-semibold text-[#141414] mt-0.5">
                      {account.skinProfile.concerns.join(' · ')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('diagnostic')}
                  className="px-5 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold"
                >
                  View or Update Prescription
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  Complete our 60-second Skin Quiz to receive a tailored 5-step cross-brand
                  prescription saved to your account.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('diagnostic')}
                  className="px-6 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold"
                >
                  Start Skin Quiz
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
