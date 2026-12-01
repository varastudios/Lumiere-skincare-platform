import React, { useState } from 'react';
import { Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';

const FAQS = [
  {
    q: 'Can I layer products from different partner houses in one routine?',
    a: 'Yes. All six houses in the LUMIÈRE Group (LUMIÈRE Paris, Valais Labs, Aura Botanica, Cellule 09, Solaire Haute, and Épure Clinical) share calibrated pH and non-pilling emulsions designed specifically to work together.',
  },
  {
    q: 'Are formulations safe for pregnancy and sensitive skin?',
    a: 'Yes. Cellule 09 replaces synthetic retinoids with purified 1.5% Cryo-Bakuchiol, and our formulas omit synthetic fragrances, drying alcohols, and harsh sulfates.',
  },
  {
    q: 'What is your return and complimentary sample policy?',
    a: 'Every order includes two 3–5 ml trial vials so you can test texture before opening full-size bottles. Unopened returns are complimentary within 30 days.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Skin Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your inquiry.');
      return;
    }
    setError('');
    setSubmittedRef(`ATELIER-${Math.floor(4100 + Math.random() * 5800)}`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-16">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E5E5E5]">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
          Client Concierge &amp; Salons
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414]">
          Contact Maison Lumière
        </h1>
        <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
          Speak directly with a Parisian aesthetician for cross-brand routine advice, order
          assistance, or private salon appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 bg-white border border-[#E5E5E5] p-7 sm:p-10">
          {submittedRef ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF5F6] border border-[#C8102E]/30 flex items-center justify-center text-[#C8102E]">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-display text-3xl text-[#141414]">
                Concierge Inquiry Received
              </h2>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                Thank you for contacting Maison Lumière. Reference{' '}
                <span className="font-semibold text-[#141414] tabular-nums">{submittedRef}</span> has
                been assigned to our lead aesthetician, who will respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-6 py-3 border border-[#141414] text-xs uppercase tracking-wider font-semibold text-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-display text-3xl text-[#141414]">Direct Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Beaulieu"
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
                >
                  <option>Private Skin Consultation</option>
                  <option>Order &amp; Shipping Assistance</option>
                  <option>Cross-Brand Layering Question</option>
                  <option>Paris / New York Salon Appointment</option>
                  <option>Press &amp; Retail Partnerships</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your skin goals, current routine, or order question..."
                  className="w-full px-3.5 py-2.5 bg-[#F7F7F7] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              {error && <p className="text-xs text-[#C8102E]">{error}</p>}

              <button
                type="submit"
                className="px-8 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#A00C24] transition-colors"
              >
                Send to Atelier Concierge
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="p-7 bg-[#F7F7F7] border border-[#E5E5E5] space-y-5">
            <h2 className="font-display text-2xl text-[#141414]">Flagship Salons</h2>

            <div className="space-y-4 text-sm text-[#4A4A4A]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#141414]">Paris Flagship &amp; Lab</p>
                  <p>18 Rue Saint-Honoré, 75001 Paris, France</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#141414]">New York SoHo Salon</p>
                  <p>42 Mercer Street, New York, NY 10013</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                <p>Monday – Saturday, 10:00 AM – 7:00 PM</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                <p>concierge@lumiere-atelier.com</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                <p className="tabular-nums">+33 1 42 68 55 00 · +1 (212) 555-0194</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-2xl text-[#141414]">Frequently Asked</h3>
            <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#141414]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6E6E6E] shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2.5 text-sm text-[#4A4A4A] leading-relaxed">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
