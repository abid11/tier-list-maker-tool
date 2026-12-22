import { useEffect } from 'react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    updatePageMeta({
      title: 'Page Not Found — Tier List Maker',
      description: 'The requested page could not be found. Return to Tier List Maker or browse our guides.',
      canonicalPath: '/',
      ogType: 'website',
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-medium text-orange-600">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950">
        Page not found
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The link you followed doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
        >
          Open Tier List Maker
        </Link>
        <Link
          to="/blog"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
        >
          Browse Blog
        </Link>
      </div>
    </div>
  );
}
