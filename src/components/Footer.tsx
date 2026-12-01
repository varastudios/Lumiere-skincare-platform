import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PARTNER_BRANDS } from '../data/brands';

export function Footer() {
  const { navigateTo, newsletterEmail, subscribeNewsletter } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    subscribeNewsletter(trimmed);
    setEmailInput('');
  };

  return (
    <footer className="bg-[#141414] text-white border-t-4 border-[#C8102E]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="font-display text-3xl font-semibold tracking-[0.2em] text-white text-left"
            >
              LUMIÈRE
            </button>
            <p className="text-sm text-[#CFCFCF] leading-relaxed">
              The flagship Parisian skincare storefront uniting six specialized French and Swiss
              dermatological houses into one correlated daily ritual.
            </p>
            <p className="text-xs text-[#A3A3A3] leading-relaxed">
              Paris Flagship: 18 Rue Saint-Honoré, 75001 Paris
              <br />
              New York Salon: 42 Mercer Street, SoHo, NY
            </p>
          </div>

          {/* Partner Brands Directory */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
              Correlated Houses
            </h3>
            <ul className="space-y-2 text-sm text-[#CFCFCF]">
              {PARTNER_BRANDS.map((brand) => (
                <li key={brand.id}>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('collections', { category: 'all', brand: brand.id })
                    }
                    className="hover:text-white transition-colors text-left"
                  >
                    {brand.name} · {brand.specialty.split('&')[0].trim()}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop & Maison Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
              Customer Care
            </h3>
            <ul className="space-y-2 text-sm text-[#CFCFCF]">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
                  className="hover:text-white transition-colors text-left"
                >
                  Shop All Skincare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('brands')}
                  className="hover:text-white transition-colors text-left"
                >
                  Brand Directory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('diagnostic')}
                  className="hover:text-white transition-colors text-left"
                >
                  Skin Discovery Quiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('ingredients')}
                  className="hover:text-white transition-colors text-left"
                >
                  Ingredient Library
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('reviews')}
                  className="hover:text-white transition-colors text-left"
                >
                  Verified Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact &amp; FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
              Privé Newsletter
            </h3>
            <p className="text-sm text-[#CFCFCF] leading-relaxed">
              Receive seasonal formulation updates across all six houses and unlock 15% off your
              first order with code <span className="text-white font-semibold">LUMIERE15</span>.
            </p>

            {newsletterEmail ? (
              <div className="flex items-center gap-2.5 p-3.5 bg-[#222222] border border-[#C8102E] text-sm text-white">
                <Check className="w-4 h-4 text-[#C8102E] shrink-0" />
                <span>
                  Subscribed as <span className="font-medium">{newsletterEmail}</span>
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex items-stretch bg-white">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="w-full px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#6E6E6E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-5 py-2.5 bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {emailError && <p className="text-xs text-[#F28B95]">{emailError}</p>}
              </form>
            )}

            <div className="pt-2 flex items-center gap-4 text-xs text-[#A3A3A3]">
              <button
                type="button"
                onClick={() => navigateTo('account')}
                className="hover:text-white transition-colors"
              >
                Client Account
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="hover:text-white transition-colors"
              >
                About Us
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => navigateTo('journal')}
                className="hover:text-white transition-colors"
              >
                Journal
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>© 2026 LUMIÈRE Group Paris. All rights reserved. Dermatologically Tested · Cruelty-Free.</p>
          <p>30-Day Returns · Complimentary Samples · Free Express Shipping $180+</p>
        </div>
      </div>
    </footer>
  );
}
