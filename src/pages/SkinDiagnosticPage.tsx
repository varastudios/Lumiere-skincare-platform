import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { SkinConcern, SkinType } from '../types';
import { ResilientImage } from '../components/ResilientImage';

const SKIN_TYPE_OPTIONS: { type: SkinType; description: string }[] = [
  { type: 'Dry', description: 'Often feels tight after cleansing; seeks rich ceramide nourishment.' },
  { type: 'Balanced', description: 'Even hydration and minimal shine; focuses on radiance preservation.' },
  { type: 'Combination', description: 'T-zone shine paired with drier cheeks; seeks weightless equilibrium.' },
  { type: 'Oily', description: 'Visible midday luster or congestion; prefers fluid, pore-refining layers.' },
  { type: 'Sensitive', description: 'Reactive to fragrance, weather, or acids; prioritizes barrier calm.' },
];

const CONCERN_OPTIONS: { concern: SkinConcern; detail: string }[] = [
  { concern: 'Radiance', detail: 'Awaken dullness and amplify light reflection' },
  { concern: 'Hydration', detail: 'Replenish multi-depth cellular moisture' },
  { concern: 'Barrier Repair', detail: 'Calm redness and reinforce lipid resilience' },
  { concern: 'Fine Lines', detail: 'Smooth expression lines and support firmness' },
  { concern: 'Uneven Tone', detail: 'Soften sun spots and refine texture clarity' },
  { concern: 'UV Protection', detail: 'Daily broad-spectrum mineral defense' },
];

export function SkinDiagnosticPage() {
  const { addToCart, saveSkinProfile, navigateTo, account } = useStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(account.skinProfile ? 4 : 1);
  const [skinType, setSkinType] = useState<SkinType>(account.skinProfile?.skinType ?? 'Balanced');
  const [concerns, setConcerns] = useState<SkinConcern[]>(
    account.skinProfile?.concerns ?? ['Radiance', 'Hydration']
  );
  const [sensitivity, setSensitivity] = useState<'Low' | 'Moderate' | 'High'>(
    account.skinProfile?.sensitivity ?? 'Moderate'
  );
  const [climate, setClimate] = useState<'Humid' | 'Temperate' | 'Dry / Cold'>(
    account.skinProfile?.climate ?? 'Temperate'
  );

  const toggleConcern = (c: SkinConcern) => {
    setConcerns((prev) => {
      if (prev.includes(c)) {
        return prev.length > 1 ? prev.filter((item) => item !== c) : prev;
      }
      if (prev.length >= 3) return [...prev.slice(1), c];
      return [...prev, c];
    });
  };

  const recommendedRegimen = useMemo(() => {
    const cleanser =
      skinType === 'Dry' || climate === 'Dry / Cold'
        ? PRODUCTS.find((p) => p.id === 'lum-cleanser-balm')!
        : PRODUCTS.find((p) => p.id === 'lum-cleanser-silk')!;

    const toner =
      sensitivity === 'High'
        ? PRODUCTS.find((p) => p.id === 'lum-toner-mist')!
        : PRODUCTS.find((p) => p.id === 'lum-toner-essence')!;

    let serum = PRODUCTS.find((p) => p.id === 'lum-serum-eclat')!;
    if (concerns.includes('Fine Lines') && !concerns.includes('Radiance')) {
      serum = PRODUCTS.find((p) => p.id === 'lum-treatment-bakuchiol')!;
    } else if (concerns.includes('Hydration') && sensitivity === 'High') {
      serum = PRODUCTS.find((p) => p.id === 'lum-serum-hydra')!;
    }

    const moisturizer =
      skinType === 'Oily' || (skinType === 'Combination' && climate === 'Humid')
        ? PRODUCTS.find((p) => p.id === 'lum-cream-gel')!
        : PRODUCTS.find((p) => p.id === 'lum-cream-velours')!;

    const sun =
      concerns.includes('Radiance')
        ? PRODUCTS.find((p) => p.id === 'lum-sun-fluid-tinted')!
        : PRODUCTS.find((p) => p.id === 'lum-sun-veil')!;

    return [
      { stepLabel: 'Step 01 · Cleanse', product: cleanser },
      { stepLabel: 'Step 02 · Prepare', product: toner },
      { stepLabel: 'Step 03 · Concentrate', product: serum },
      { stepLabel: 'Step 04 · Seal & Restore', product: moisturizer },
      { stepLabel: 'Step 05 · Daylight Shield', product: sun },
    ];
  }, [skinType, concerns, sensitivity, climate]);

  const handleComplete = () => {
    saveSkinProfile({
      skinType,
      concerns,
      sensitivity,
      climate,
      completedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      recommendedProductIds: recommendedRegimen.map((r) => r.product.id),
    });
    setStep(4);
  };

  const totalRegimenPrice = recommendedRegimen.reduce((sum, item) => sum + item.product.price, 0);

  const addFullRegimenToBag = () => {
    recommendedRegimen.forEach((item, index) => {
      addToCart(item.product.id, item.product.variants[0].id, 1, index === recommendedRegimen.length - 1);
    });
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E5E5E5]">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
          Cross-Brand Skin Consultation
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414] text-balance">
          Personalized 5-Step Skin Ritual
        </h1>
        <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
          Answer three concise questions to build a matched morning and evening prescription
          combining specialists across all six partner houses.
        </p>
      </div>

      {step < 4 && (
        <div className="mt-8 flex items-center gap-4 text-xs uppercase tracking-[0.16em] text-[#6E6E6E]">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center gap-2">
              <span
                className={`w-6 h-6 flex items-center justify-center border tabular-nums font-semibold ${
                  step >= num
                    ? 'bg-[#C8102E] text-white border-[#C8102E]'
                    : 'border-[#E5E5E5] text-[#6E6E6E]'
                }`}
              >
                {num}
              </span>
              <span className={step === num ? 'text-[#141414] font-semibold' : ''}>
                {num === 1 ? 'Skin Type' : num === 2 ? 'Concerns' : 'Environment'}
              </span>
            </div>
          ))}
        </div>
      )}

      {step === 1 && (
        <motion.div
          key="step1"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 space-y-6"
        >
          <h2 className="font-display text-3xl text-[#141414]">
            How does your skin typically behave by midday?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKIN_TYPE_OPTIONS.map((opt) => {
              const active = skinType === opt.type;
              return (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => setSkinType(opt.type)}
                  className={`p-6 text-left border transition-colors ${
                    active
                      ? 'bg-[#FFF5F6] border-[#C8102E] text-[#141414]'
                      : 'bg-white border-[#E5E5E5] text-[#4A4A4A] hover:border-[#141414]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-[#141414]">{opt.type}</span>
                    {active && <Check className="w-4 h-4 text-[#C8102E]" />}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed">{opt.description}</p>
                </button>
              );
            })}
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-7 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 hover:bg-[#A00C24] transition-colors"
            >
              <span>Continue to Concerns</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          key="step2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 space-y-6"
        >
          <div>
            <h2 className="font-display text-3xl text-[#141414]">
              Select up to three primary priorities
            </h2>
            <p className="text-sm text-[#6E6E6E] mt-1">
              Selected: {concerns.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONCERN_OPTIONS.map((opt) => {
              const active = concerns.includes(opt.concern);
              return (
                <button
                  key={opt.concern}
                  type="button"
                  onClick={() => toggleConcern(opt.concern)}
                  className={`p-5 text-left border transition-colors ${
                    active
                      ? 'bg-[#FFF5F6] border-[#C8102E]'
                      : 'bg-white border-[#E5E5E5] hover:border-[#141414]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-[#141414]">{opt.concern}</span>
                    {active && <Check className="w-4 h-4 text-[#C8102E]" />}
                  </div>
                  <p className="mt-1.5 text-sm text-[#4A4A4A]">{opt.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-3.5 border border-[#E5E5E5] text-xs uppercase tracking-wider font-semibold text-[#141414] inline-flex items-center gap-2 hover:bg-[#F7F7F7]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-7 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 hover:bg-[#A00C24]"
            >
              <span>Continue to Climate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          key="step3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 space-y-8"
        >
          <div className="space-y-4">
            <h2 className="font-display text-3xl text-[#141414]">
              How reactive is your skin to new actives?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['Low', 'Moderate', 'High'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSensitivity(level)}
                  className={`p-5 text-left border transition-colors ${
                    sensitivity === level
                      ? 'bg-[#FFF5F6] border-[#C8102E]'
                      : 'bg-white border-[#E5E5E5] hover:border-[#141414]'
                  }`}
                >
                  <p className="font-display text-2xl text-[#141414]">{level} Sensitivity</p>
                  <p className="mt-1 text-xs text-[#4A4A4A]">
                    {level === 'Low'
                      ? 'Tolerates concentrated Vitamin C and resurfacing steps easily.'
                      : level === 'Moderate'
                      ? 'Benefits from buffered bio-ferments and balanced pH.'
                      : 'Requires fragrance-free, barrier-first lipid cushioning.'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-3xl text-[#141414]">
              Your primary climate environment
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['Humid', 'Temperate', 'Dry / Cold'] as const).map((env) => (
                <button
                  key={env}
                  type="button"
                  onClick={() => setClimate(env)}
                  className={`p-5 text-left border transition-colors ${
                    climate === env
                      ? 'bg-[#FFF5F6] border-[#C8102E]'
                      : 'bg-white border-[#E5E5E5] hover:border-[#141414]'
                  }`}
                >
                  <p className="font-display text-2xl text-[#141414]">{env}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-3.5 border border-[#E5E5E5] text-xs uppercase tracking-wider font-semibold text-[#141414] inline-flex items-center gap-2 hover:bg-[#F7F7F7]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handleComplete}
              className="px-7 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 hover:bg-[#A00C24]"
            >
              <span>Reveal My Prescription</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {step === 4 && (
        <motion.div
          key="step4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-10 space-y-10"
        >
          <div className="p-6 sm:p-8 bg-[#F7F7F7] border border-[#E5E5E5] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
                Cross-Brand Prescription Saved
              </p>
              <h2 className="font-display text-3xl text-[#141414]">
                {skinType} Complexion · {concerns.join(', ')}
              </h2>
              <p className="text-sm text-[#4A4A4A]">
                Calibrated for {sensitivity.toLowerCase()} sensitivity in a {climate.toLowerCase()} climate.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={addFullRegimenToBag}
                className="px-6 py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24] transition-colors tabular-nums"
              >
                Add Complete 5-Step Ritual (${totalRegimenPrice})
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3.5 border border-[#E5E5E5] bg-white text-xs uppercase tracking-wider font-semibold text-[#141414] inline-flex items-center gap-1.5 hover:border-[#141414]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {recommendedRegimen.map(({ stepLabel, product }) => (
              <div
                key={product.id}
                className="p-5 sm:p-6 bg-white border border-[#E5E5E5] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-3 aspect-[4/3] bg-[#F7F7F7] overflow-hidden">
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    silhouette={product.silhouette}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 space-y-2">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C8102E] font-semibold">
                    {stepLabel} · {product.brandName} · {product.variants[0].size}
                  </p>
                  <h3 className="font-display text-2xl text-[#141414]">{product.name}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">
                    {product.shortDescription}
                  </p>
                  <p className="text-xs text-[#6E6E6E]">
                    <span className="font-semibold text-[#141414]">How to Use:</span>{' '}
                    {product.usageMorning}
                  </p>
                </div>
                <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3">
                  <p className="text-lg font-semibold text-[#141414] tabular-nums">
                    ${product.price}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('product', { productSlug: product.slug })}
                      className="px-4 py-2 border border-[#E5E5E5] text-xs uppercase tracking-wider font-semibold text-[#141414] hover:border-[#141414]"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(product.id, product.variants[0].id, 1, true)}
                      className="px-4 py-2 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#A00C24]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
