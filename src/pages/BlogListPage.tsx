import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategoryFilter,
} from '../data/articles';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function BlogListPage() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryFilter>('All');

  useEffect(() => {
    updatePageMeta({
      title: 'Blog & Tier List Guides — Tier List Maker',
      description:
        'Read 10 original articles on how tier lists work, why S tier comes first, ranking ideas for movies, games, and food, color design, and sharing tips.',
      canonicalPath: '/blog',
      ogType: 'website',
    });
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Tier list guides &amp; ideas
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Ten original articles covering ranking strategy, pop-culture debate themes, visual contrast, PNG exports, and team prioritization.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="mt-10 flex w-fit flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1"
      >
        {BLOG_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                active
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
      </p>

      <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col border-t border-slate-200 pt-6"
          >
            <p className="text-xs text-slate-500">
              {article.category} · {article.publishedDate} · {article.readTime}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-slate-950">
              <Link
                to={`/blog/${article.slug}`}
                className="transition-colors hover:text-orange-700"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
              {article.excerpt}
            </p>
            <Link
              to={`/blog/${article.slug}`}
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-800"
            >
              Read article
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <AdSlot variant="banner" />
      </div>
    </div>
  );
}
