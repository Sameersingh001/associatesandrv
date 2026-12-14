import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Share2,
  Check,
  AlertCircle,
  ListTree,
} from 'lucide-react';
import { api } from '../lib/api';
import { useSEO } from '../lib/useSEO';
import { TextReveal, ImageMaskReveal } from '../components/RevealPrimitives';
import MarkdownRenderer, { extractHeadings } from '../components/MarkdownRenderer';
import ArticleCard, { formatDate } from '../components/ArticleCard';
import MagneticButton from '../components/MagneticButton';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    api
      .getArticleBySlug(slug)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Article not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const article = data?.article;
  const related = data?.related || [];
  const headings = useMemo(() => extractHeadings(article?.content || ''), [article?.content]);

  useSEO({
    title: article?.seo?.metaTitle || article?.title || 'Legal Insight',
    description: article?.seo?.metaDescription || article?.excerpt,
    structuredData: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          author: {
            '@type': 'Person',
            name: article.author?.name || 'Adv. Ravindra Vikram',
          },
        }
      : undefined,
  });

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 mx-auto max-w-4xl px-6 space-y-6 animate-pulse">
        <div className="h-4 w-48 bg-[#0B1F42]/10" />
        <div className="h-14 w-full bg-[#0B1F42]/10" />
        <div className="h-64 w-full bg-[#0B1F42]/10" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="pt-32 pb-20 mx-auto max-w-3xl px-6 text-center space-y-6">
        <h1 className="font-serif text-4xl font-semibold text-[#0B1F42]">Article Not Found</h1>
        <p className="text-[#334155]">{error}</p>
        <MagneticButton to="/insights/" variant="dark">
          Return to Insights
        </MagneticButton>
      </div>
    );
  }

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(article.title);

  return (
    <div className="pt-20 sm:pt-24 bg-[#F8FAFC]">
      <article>
        <header className="mx-auto max-w-5xl px-5 pt-10 pb-8 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#475569]"
          >
            <Link to="/" className="hover:text-[#0B1F42]">
              Home
            </Link>
            <span>/</span>
            <Link to="/insights/" className="hover:text-[#0B1F42]">
              Insights
            </Link>
            <span>/</span>
            <Link
              to={`/insights/?category=${encodeURIComponent(article.category)}`}
              className="text-[#0369A1] font-semibold"
            >
              {article.category}
            </Link>
          </nav>

          <TextReveal
            as="h1"
            immediate
            className="mt-5 font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] text-[#0B1F42]"
          >
            {article.title}
          </TextReveal>

          <div className="mt-6 pt-5 border-t border-b border-[#0B1F42]/12 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
            <div className="flex flex-wrap items-center gap-5">
              <div>
                <span className="uppercase tracking-[0.16em] text-[10px] font-semibold block text-[#0369A1]">
                  Author
                </span>
                <span className="font-semibold text-[#0B1F42]">
                  {article.author?.name || 'Adv. Ravindra Vikram'}
                </span>
                {article.author?.role && <span> · {article.author.role}</span>}
              </div>
              <div className="h-6 w-[1px] bg-[#0B1F42]/15 hidden sm:block" />
              <div>
                <span className="uppercase tracking-[0.16em] text-[10px] font-semibold block text-[#0369A1]">
                  Published
                </span>
                <span className="font-medium text-[#0B1F42]">{formatDate(article.publishedAt)}</span>
              </div>
              <div className="h-6 w-[1px] bg-[#0B1F42]/15 hidden sm:block" />
              <div className="inline-flex items-center gap-1.5 font-medium text-[#0B1F42]">
                <Clock className="h-3.5 w-3.5 text-[#0369A1]" />
                <span>{article.readingTime || 5} min read</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                className="border border-[#0B1F42]/20 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B1F42] hover:border-[#0B1F42]"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noreferrer"
                className="border border-[#0B1F42]/20 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B1F42] hover:border-[#0B1F42]"
              >
                X
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 border border-[#0B1F42]/20 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B1F42] hover:border-[#0B1F42]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Share'}
              </button>
            </div>
          </div>
        </header>

        {/* Compact Featured Image */}
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <ImageMaskReveal
            src={article.featuredImage?.url || '/images/insights-column.jpg'}
            alt={article.featuredImage?.alt || article.title}
            className="h-56 sm:h-72 lg:h-[360px] w-full border border-[#0B1F42]/15 rounded-sm"
          />
        </div>

        {/* Body + Sticky Table of Contents */}
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            {headings.length > 0 && (
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-24 border border-[#0B1F42]/15 bg-[#EEF2F7] p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F42]">
                    <ListTree className="h-4 w-4 text-[#0369A1]" />
                    <span>Table of Contents</span>
                  </div>
                  <nav aria-label="Article Table of Contents">
                    <ul className="space-y-2.5 text-sm">
                      {headings.map((h) => (
                        <li key={h.id} className={h.level === 3 ? 'pl-4 text-xs' : 'font-medium'}>
                          <a
                            href={`#${h.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-[#334155] hover:text-[#0284C7] transition-colors block"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            )}

            <div className={headings.length > 0 ? 'lg:col-span-8' : 'lg:col-span-10 lg:col-start-2'}>
              <div className="max-w-[68ch]">
                {article.legalReviewNote && (
                  <div className="mb-7 flex items-start gap-3 border-l-3 border-[#0369A1] bg-[#EEF2F7] p-4 text-xs leading-relaxed text-[#0B1F42] text-justify">
                    <AlertCircle className="h-4 w-4 text-[#0369A1] shrink-0 mt-0.5" />
                    <div>
                      <strong className="uppercase tracking-[0.14em] block mb-0.5">
                        Editorial Currency Note
                      </strong>
                      {article.legalReviewNote}
                    </div>
                  </div>
                )}

                <p className="mb-7 font-editorial text-lg sm:text-xl leading-relaxed text-[#1E293B] italic text-justify">
                  {article.excerpt}
                </p>

                <MarkdownRenderer content={article.content} />

                {article.tags?.length > 0 && (
                  <div className="mt-10 pt-6 border-t border-[#0B1F42]/12 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569] mr-2">
                      Topics:
                    </span>
                    {article.tags.map((tag) => (
                      <Link
                        key={tag}
                        to={`/insights/?search=${encodeURIComponent(tag)}`}
                        className="border border-[#0B1F42]/20 bg-white px-3 py-1 text-xs font-medium text-[#334155] hover:border-[#0B1F42] hover:text-[#0B1F42]"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}

                <div className="mt-9 border border-[#0B1F42]/15 bg-[#EEF2F7] p-5 sm:p-6 text-xs leading-relaxed text-[#334155] text-justify">
                  <strong className="text-[#0B1F42] uppercase tracking-[0.16em] block mb-1.5">
                    Informational Disclaimer
                  </strong>
                  This article is published for general legal awareness and educational purposes
                  only. It does not constitute formal legal advice or establish an advocate–client
                  relationship. Readers should consult qualified legal counsel regarding specific
                  statutory developments or factual circumstances.{' '}
                  <Link to="/disclaimer/" className="underline font-semibold text-[#0B1F42]">
                    Read Full Disclaimer
                  </Link>
                  .
                </div>

                <div
                  data-cursor-theme="dark"
                  className="mt-9 bg-[#0B1F42] text-white p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F2B029]">
                      Need Further Clarity?
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-medium">
                      Discuss This Subject With Our Chambers
                    </h3>
                  </div>
                  <MagneticButton
                    to={`/contact-us/?area=${encodeURIComponent(article.category)}`}
                    variant="gold"
                  >
                    Enquire Now
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#0B1F42]/12 bg-[#EEF2F7] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F42]">
                Related Legal Insights
              </h2>
              <Link
                to="/insights/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] hover:text-[#0284C7]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All Insights
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ArticleCard key={item._id || item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
