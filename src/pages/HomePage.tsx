import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { TierListMakerTool } from '../components/TierListMakerTool';
import { BLOG_ARTICLES } from '../data/articles';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

interface HomePageProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onFocusTool: () => void;
}

const FAQ_ITEMS = [
  {
    q: 'Is this tier list maker free and private?',
    a: 'Yes. Everything runs locally inside your web browser. Uploaded images are read via FileReader directly on your device and are never sent to a remote server. No account or API key is required.',
  },
  {
    q: 'How do I rank items on a phone or tablet?',
    a: 'Tap any item card to select it (it highlights with an orange outline), then tap any tier row or the Unranked Pool to move it there. On desktop, you can use either tap-to-place or standard drag and drop.',
  },
  {
    q: 'Can I rename tiers and change their colors?',
    a: 'Yes. Click directly on any tier label (S, A, B, C, D, F) to rename it, click the color swatch underneath to pick any custom color, remove rows you do not need, or click Add Tier Row to create more.',
  },
  {
    q: 'How does Download PNG work?',
    a: 'Clicking Download PNG renders your exact title, tier labels, custom colors, text cards, and uploaded images onto a high-resolution HTML5 canvas right in your browser and saves a crisp PNG file to your device.',
  },
  {
    q: 'Can I share a link to my tier list?',
    a: 'Yes. For text-based tier lists, Copy Link encodes your title, rows, colors, and items into a shareable URL so friends can open and edit your exact board. Lists containing uploaded images stay private in your browser—use Download PNG or Copy Text to share those.',
  },
  {
    q: 'What templates are included?',
    a: 'Switch between Movies, Video Games, and Food templates with one click to test ranking right away, or click Reset to start from a clean blank S–F board.',
  },
];

export function HomePage({ inputRef, onFocusTool }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  useEffect(() => {
    updatePageMeta({
      title: 'Tier List Maker — Free Tier List Creator',
      description:
        'Free online tier list maker. Create custom S–F tier lists with text or uploaded images, drag and drop on desktop or mobile, customize colors and labels, and export crisp PNG images privately in your browser.',
      canonicalPath: '/',
      ogType: 'website',
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 text-center sm:px-6 sm:pt-20 lg:px-8">
        <h1 className="mx-auto max-w-3xl font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-slate-950">
          Rank anything in a clean tier list.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Build custom S–F rankings with text or uploaded images, drag and drop or tap to place on mobile, customize every label and color, and export a sharp PNG right in your browser.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onFocusTool}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-orange-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
          >
            Start Ranking
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Primary Interactive Tool */}
      <section
        id="creator"
        aria-label="Interactive tier list maker"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-12 sm:px-6 lg:px-8"
      >
        <TierListMakerTool inputRef={inputRef} />
      </section>

      {/* Ad Placeholder 1 */}
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <AdSlot variant="banner" />
      </div>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="border-t border-slate-200 bg-white py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              How to create your tier list
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Go from blank canvas to shareable PNG chart in under two minutes.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-orange-600 tabular-nums">01.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Pick a template or add items
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Start with the Movies, Video Games, or Food template, or type custom item names and upload multiple images straight from your device.
              </p>
            </div>
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-orange-600 tabular-nums">02.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Drag or tap into tiers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Move cards between S–F rows and the unranked pool using mouse drag-and-drop or touch tap-to-select. Rename labels, swap colors, or add extra rows anytime.
              </p>
            </div>
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-orange-600 tabular-nums">03.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Download PNG or share
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Export a crisp high-DPI PNG rendered locally via HTML5 Canvas, copy a clean plain-text breakdown, or share a direct link with friends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento */}
      <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="features-heading"
            className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Everything you need, zero clutter
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Designed to feel fast on desktop and genuinely comfortable on touch screens.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 md:col-span-2">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              High-resolution PNG export built in
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
              Your finished board is drawn straight to a 2× HTML5 canvas with your custom title, tier colors, automatic dark/light label contrast, wrapped text items, and properly cropped uploaded photos—ready for Discord, Reddit, X, or slides.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              100% client-side privacy
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Images are read locally with FileReader and never uploaded anywhere. No sign-ups, watermarks, or server storage.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Touch-friendly ranking
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Native HTML5 drag-and-drop works alongside one-tap selection: tap any item, then tap the tier row where it belongs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 md:col-span-2">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Fully customizable rows and colors
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Edit any tier badge label inline, pick custom colors with instant contrast adjustment, add as many rows as you need, or delete unwanted tiers while automatically returning their items to the unranked pool.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Blog Articles */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Tier list guides &amp; ideas
              </h2>
              <p className="mt-2 text-base text-slate-600">
                History, design tips, fair ranking strategies, and ready-made debate topics.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-800 whitespace-nowrap shrink-0"
            >
              Read all 10 guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article key={article.slug} className="flex flex-col border-t border-slate-200 pt-6">
                <p className="text-xs text-slate-500">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-slate-950">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="transition-colors hover:text-orange-700"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
                <Link
                  to={`/blog/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-orange-700 hover:text-orange-800"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything to know about image uploads, mobile controls, sharing, and PNG exports.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${idx}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-950 transition-colors hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-orange-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14">
          <AdSlot variant="banner" />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
