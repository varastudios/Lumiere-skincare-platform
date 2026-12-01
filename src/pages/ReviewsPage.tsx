import React, { useMemo, useState } from 'react';
import { Star, ThumbsUp, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { SkinType } from '../types';

export function ReviewsPage() {
  const { reviews, addReview, markReviewHelpful, navigateTo } = useStore();
  const [skinFilter, setSkinFilter] = useState<SkinType | 'All'>('All');
  const [productFilter, setProductFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const [skinType, setSkinType] = useState<SkinType>('Balanced');
  const [ageRange, setAgeRange] = useState('25–34');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 5.0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (skinFilter !== 'All' && r.skinType !== skinFilter) return false;
      if (productFilter !== 'all' && r.productId !== productFilter) return false;
      return true;
    });
  }, [reviews, skinFilter, productFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !title.trim() || !comment.trim()) {
      setFormError('Please provide your name, review headline, and reflection.');
      return;
    }
    const prod = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
    addReview({
      productId: prod.id,
      productName: prod.name,
      authorName: authorName.trim(),
      authorLocation: authorLocation.trim() || 'Verified Client',
      skinType,
      ageRange,
      rating,
      title: title.trim(),
      comment: comment.trim(),
    });
    setAuthorName('');
    setAuthorLocation('');
    setTitle('');
    setComment('');
    setFormError('');
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#E5E5E5]">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            Client Perspectives
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414]">
            Verified Customer Reviews
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] max-w-2xl leading-relaxed">
            Real feedback from clients pairing formulations across our six skincare houses.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-[#F7F7F7] border border-[#E5E5E5]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold text-[#141414] tabular-nums">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-sm text-[#6E6E6E]">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 mt-1 text-[#C8102E]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
              <span className="ml-2 text-xs text-[#6E6E6E] tabular-nums">
                {reviews.length} reviews
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
          >
            Write a Review
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Dry', 'Balanced', 'Combination', 'Oily', 'Sensitive'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSkinFilter(st)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
                skinFilter === st
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-[#F7F7F7] border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414]'
              }`}
            >
              {st === 'All' ? 'All Skin Types' : `${st} Skin`}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter reviews by product"
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="px-3.5 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C8102E] max-w-xs"
        >
          <option value="all">All Formulations</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.brandName} · {p.name}
            </option>
          ))}
        </select>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="p-12 text-center bg-[#F7F7F7] border border-[#E5E5E5] space-y-3">
          <p className="font-display text-2xl text-[#141414]">No reviews match these filters yet</p>
          <button
            type="button"
            onClick={() => {
              setSkinFilter('All');
              setProductFilter('all');
            }}
            className="text-xs uppercase tracking-wider text-[#C8102E] font-semibold underline underline-offset-4"
          >
            Show all reviews
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredReviews.map((review) => {
            const linkedProd = PRODUCTS.find((p) => p.id === review.productId);
            return (
              <article
                key={review.id}
                className="p-7 bg-white border border-[#E5E5E5] flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6E6E6E]">
                    <div className="flex items-center gap-0.5 text-[#C8102E]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span>
                      {review.skinType} · Age {review.ageRange} · {review.date}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl text-[#141414] leading-snug">
                    {review.title}
                  </h2>

                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{review.comment}</p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-[#141414]">
                      {review.authorName} · {review.authorLocation}
                    </p>
                    {linkedProd ? (
                      <button
                        type="button"
                        onClick={() => navigateTo('product', { productSlug: linkedProd.slug })}
                        className="text-[#C8102E] hover:underline mt-0.5 text-left"
                      >
                        {linkedProd.brandName} · {review.productName}
                      </button>
                    ) : (
                      <p className="text-[#6E6E6E] mt-0.5">{review.productName}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => markReviewHelpful(review.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414] hover:bg-[#F7F7F7] transition-colors tabular-nums"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Helpful ({review.helpfulCount})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Submit a review"
          className="fixed inset-0 z-50 bg-[#141414]/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E5E5E5] max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
              <h2 className="font-display text-3xl text-[#141414]">Write a Product Review</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-[#4A4A4A] hover:text-[#141414]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Product
                </label>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.brandName} · {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Camille D."
                    className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={authorLocation}
                    onChange={(e) => setAuthorLocation(e.target.value)}
                    placeholder="e.g. Paris, France"
                    className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Skin Type
                  </label>
                  <select
                    value={skinType}
                    onChange={(e) => setSkinType(e.target.value as SkinType)}
                    className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                  >
                    {(['Dry', 'Balanced', 'Combination', 'Oily', 'Sensitive'] as SkinType[]).map(
                      (st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Age Range
                  </label>
                  <select
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                  >
                    {['18–24', '25–34', '35–44', '45–54', '55+'].map((ar) => (
                      <option key={ar} value={ar}>
                        {ar}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                    Rating
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Review Headline *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarize your experience"
                  className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6E6E] font-semibold mb-1">
                  Your Experience *
                </label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe texture, absorption, and visible skin improvements..."
                  className="w-full px-3 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#141414]"
                />
              </div>

              {formError && <p className="text-xs text-[#C8102E]">{formError}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C8102E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#A00C24] transition-colors"
              >
                Publish Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
