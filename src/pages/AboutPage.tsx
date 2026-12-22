import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function AboutPage() {
  useEffect(() => {
    updatePageMeta({
      title: 'About — Tier List Maker',
      description:
        'Learn about Tier List Maker, a free browser-based ranking chart creator with custom colors, image uploads, templates, and PNG exports.',
      canonicalPath: '/about',
      ogType: 'website',
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        About Tier List Maker
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        A clean, free ranking chart creator designed to help friends, creators, and small teams build and export custom tier lists without logins, watermarks, or sluggish image uploads.
      </p>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Built for both desktop and mobile
          </h2>
          <p className="mt-3">
            Many tier list sites feel cramped on phones or bury basic controls behind account walls. We designed Tier List Maker so anyone can add text items, upload images, rename tier labels, change colors, drag and drop—or simply tap to select and tap a destination row—right from the moment the page opens.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Private, browser-only processing
          </h2>
          <p className="mt-3">
            Every ranking, color change, image upload, and PNG canvas export happens locally in your browser using standard Web APIs. There is no backend database storing your photos or rankings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Guides, templates, and feedback
          </h2>
          <p className="mt-3">
            Explore our collection of practical ranking articles on the{' '}
            <Link to="/blog" className="font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800">
              blog
            </Link>
            , or email us anytime at{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800"
            >
              m.huzaifa1abid@gmail.com
            </a>{' '}
            with ideas or feedback.
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-slate-200 pt-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
        >
          Create a tier list
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
