import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, Calendar, BookOpen } from 'lucide-react';
import { api } from '../lib/api';
import { useSEO } from '../lib/useSEO';
import { TextReveal } from '../components/RevealPrimitives';
import ArticleCard from '../components/ArticleCard';

export default function InsightsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articlesData, setArticlesData] = useState({ items: [], total: 0, page: 1, totalPages: 1 });
  const [meta, setMeta] = useState({ categories: [], archives: [], tags: [], totalPublished: 0 });
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [loading, setLoading] = useState(true);

  const activeCategory = searchParams.get('category') || 'All';
  const activeYear = searchParams.get('year') || '';
  const activePage = Number(searchParams.get('page') || 1);
  const activeSearch = searchParams.get('search') || '';

  useSEO({
    title: 'Insights & Legal Publications',
    description:
      'Legal articles, statutory updates, and case commentary from Ravindra Vikram Law Associates covering Corporate, Family, Cyber, Arbitration, and Criminal Law in India.',
  });

  useEffect(() => {
    api
      .getArticlesMeta()
      .then(setMeta)
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getArticles({
        category: activeCategory !== 'All' ? activeCategory : '',
        year: activeYear,
        search: activeSearch,
        page: activePage,
        limit: 9,
      })
      .then((res) => {
        if (active) setArticlesData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory, activeYear, activeSearch, activePage]);

  const updateFilter = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'All') {
        next.delete(k);
      } else {
        next.set(k, String(v));
      }
    });
    if (!('page' in updates)) {
      next.delete('page');
    }
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilter({ search: searchInput.trim() });
  };

  const gridItems = articlesData.items;

  return (
    <div className="pt-20 sm:pt-24 bg-[#F8FAFC]">
      {/* Page Hero */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16 border-b border-[#0B1F42]/12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
              <span className="h-[2px] w-8 bg-[#0369A1]" />
              <span>Legal Journal &amp; Commentary</span>
            </div>
            <TextReveal
              as="h1"
              immediate
              className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#0B1F42]"
            >
              Insights &amp; Legal Updates
            </TextReveal>
            <p className="mt-3 text-sm sm:text-lg text-[#334155] text-justify max-w-2xl">
              Educational resources, statutory guides, and analytical notes across Indian corporate,
              matrimonial, cyber, and dispute resolution law.
            </p>
          </div>

          <div className="w-full lg:w-96 space-y-3">
            <form onSubmit={handleSearchSubmit}>
              <label htmlFor="insights-search" className="sr-only">
                Search legal articles
              </label>
              <div className="relative flex items-center border border-[#0B1F42]/25 bg-white focus-within:border-[#0B1F42]">
                <Search className="ml-4 h-4 w-4 text-[#475569]" />
                <input
                  id="insights-search"
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search topics, statutes, keywords..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#0B1F42] placeholder:text-[#64748B] focus:outline-none"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateFilter({ search: '' });
                    }}
                    aria-label="Clear search"
                    className="p-2 text-[#475569] hover:text-[#0B1F42]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="bg-[#0B1F42] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#0284C7] transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => updateFilter({ category: 'All' })}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] border transition-colors ${
              activeCategory === 'All'
                ? 'bg-[#0B1F42] text-white border-[#0B1F42]'
                : 'border-[#0B1F42]/20 bg-white text-[#334155] hover:border-[#0B1F42] hover:text-[#0B1F42]'
            }`}
          >
            All ({meta.totalPublished || 0})
          </button>
          {meta.categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => updateFilter({ category: cat.name })}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] border transition-colors ${
                activeCategory === cat.name
                  ? 'bg-[#0B1F42] text-white border-[#0B1F42]'
                  : 'border-[#0B1F42]/20 bg-white text-[#334155] hover:border-[#0B1F42] hover:text-[#0B1F42]'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        {/* Archives Row */}
        {meta.archives.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#334155]">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[#0B1F42]">
              <Calendar className="h-3.5 w-3.5 text-[#0369A1]" />
              Archives:
            </span>
            <button
              type="button"
              onClick={() => updateFilter({ year: '' })}
              className={`underline-offset-4 ${
                !activeYear ? 'underline text-[#0B1F42] font-semibold' : 'hover:text-[#0B1F42]'
              }`}
            >
              All Years
            </button>
            {meta.archives.map((arc) => (
              <button
                key={arc.year}
                type="button"
                onClick={() => updateFilter({ year: arc.year })}
                className={`underline-offset-4 ${
                  String(arc.year) === String(activeYear)
                    ? 'underline text-[#0B1F42] font-semibold'
                    : 'hover:text-[#0B1F42]'
                }`}
              >
                {arc.year} ({arc.count})
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Content Area */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 border border-[#0B1F42]/10 bg-[#EEF2F7] animate-pulse" />
            ))}
          </div>
        ) : articlesData.items.length === 0 ? (
          <div className="border border-[#0B1F42]/15 bg-[#EEF2F7] p-8 sm:p-12 text-center space-y-4">
            <BookOpen className="mx-auto h-8 w-8 text-[#0369A1]" />
            <h2 className="font-serif text-3xl text-[#0B1F42]">No Matching Articles Found</h2>
            <p className="text-sm text-[#334155]">
              Try clearing your search filter or choosing a different legal category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setSearchParams({});
              }}
              className="mt-2 inline-block border border-[#0B1F42] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] hover:bg-[#0B1F42] hover:text-white transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Articles Grid (9 per page) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridItems.map((article) => (
                <ArticleCard key={article._id || article.slug} article={article} />
              ))}
            </div>

            {/* Pagination */}
            {articlesData.totalPages > 1 && (
              <div className="pt-8 border-t border-[#0B1F42]/12 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#475569]">
                  Page {articlesData.page} of {articlesData.totalPages} ({articlesData.total} articles)
                </span>
                <div className="flex items-center gap-2">
                  {Array.from({ length: articlesData.totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => updateFilter({ page: pageNum })}
                      className={`h-10 w-10 border text-xs font-semibold transition-colors ${
                        pageNum === articlesData.page
                          ? 'bg-[#0B1F42] text-white border-[#0B1F42]'
                          : 'border-[#0B1F42]/20 bg-white text-[#0B1F42] hover:border-[#0B1F42]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
