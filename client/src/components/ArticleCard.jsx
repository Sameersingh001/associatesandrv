import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/insights/${article.slug}/`}
      data-cursor="read"
      className="group flex flex-col justify-between w-full border border-[#0B1F42]/15 bg-white transition-all duration-300 hover:border-[#0284C7] hover:shadow-md"
    >
      <div>
        <div className="h-44 sm:h-48 w-full overflow-hidden bg-[#EEF2F7]">
          <img
            src={article.featuredImage?.url || '/images/insights-column.jpg'}
            alt={article.featuredImage?.alt || article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="p-5 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#475569]">
            <span className="text-[#0369A1] font-semibold">{article.category}</span>
            <span className="font-medium">{formatDate(article.publishedAt)}</span>
          </div>
          <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#0B1F42] group-hover:text-[#0284C7] transition-colors">
            {article.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="mx-5 mb-5 pt-3.5 border-t border-[#0B1F42]/10 flex items-center justify-between text-xs uppercase tracking-[0.15em] text-[#0B1F42]">
        <span className="inline-flex items-center gap-1.5 text-[#475569] font-medium">
          <Clock className="h-3.5 w-3.5 text-[#0369A1]" />
          {article.readingTime || 5} min read
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0B1F42] group-hover:text-[#0284C7] transition-colors">
          Read Article
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
