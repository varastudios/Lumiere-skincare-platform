import { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { JOURNAL_ARTICLES } from '../data/journal';
import { PRODUCTS } from '../data/products';
import { JournalArticle } from '../types';
import { ResilientImage } from '../components/ResilientImage';

export function JournalPage() {
  const { navigateTo } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const categories = ['All', 'Clinical Science', 'Ingredient Atelier', 'Ritual Guide'];

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
            Editorial Monographs
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414]">
            The LUMIÈRE Skincare Journal
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
            Essays on dermal biology, cold bio-fermentation, and mindful daily routines
            authored by our Parisian chemists and Swiss research partners.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-[#F7F7F7] border border-[#E5E5E5] text-[#4A4A4A] hover:text-[#141414]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="bg-white border border-[#E5E5E5] flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F7F7]">
                <ResilientImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E6E]">
                  <span className="text-[#C8102E] font-semibold uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-display text-3xl text-[#141414] leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">{article.excerpt}</p>
              </div>
            </div>

            <div className="px-7 pb-7 pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
              <div className="text-xs text-[#6E6E6E]">
                <p className="font-semibold text-[#141414]">{article.author}</p>
                <p>{article.authorRole}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#C8102E] hover:underline"
              >
                <span>Read Essay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 bg-[#141414]/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="bg-white border border-[#E5E5E5] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-6 sm:px-10 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close essay"
                className="p-2 text-[#4A4A4A] hover:text-[#141414]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7F7F7]">
                <ResilientImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl text-[#141414] leading-tight">
                  {activeArticle.title}
                </h2>
                <p className="text-xs text-[#6E6E6E]">
                  By {activeArticle.author}, {activeArticle.authorRole} · {activeArticle.publishedAt}
                </p>
              </div>

              <div className="space-y-4 text-base text-[#4A4A4A] leading-relaxed">
                {activeArticle.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="p-6 bg-[#F7F7F7] border border-[#E5E5E5] space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8102E] font-semibold">
                  Key Formulation Takeaways
                </p>
                <ul className="space-y-2 text-sm text-[#141414]">
                  {activeArticle.keyTakeaways.map((tk) => (
                    <li key={tk}>• {tk}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5] space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6E6E6E] font-semibold">
                  Referenced Formulations
                </p>
                <div className="flex flex-wrap gap-3">
                  {activeArticle.featuredProductIds.map((pid) => {
                    const prod = PRODUCTS.find((p) => p.id === pid);
                    if (!prod) return null;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          setActiveArticle(null);
                          navigateTo('product', { productSlug: prod.slug });
                        }}
                        className="px-4 py-2.5 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#A00C24] transition-colors"
                      >
                        {prod.brandName} · {prod.name} (${prod.price})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
