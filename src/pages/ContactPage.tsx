import { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';
import { copyToClipboard } from '../lib/tierShare';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    updatePageMeta({
      title: 'Contact — Tier List Maker',
      description:
        'Contact Tier List Maker by email with template suggestions, bug reports, or questions.',
      canonicalPath: '/contact',
      ogType: 'website',
    });
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL);
    if (ok) {
      setCopied(true);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Have a template idea, spotted an issue exporting a PNG, or want to suggest a guide? Send an email anytime.
      </p>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
        <p className="text-xs font-medium text-slate-500">Direct email</p>
        <p className="mt-2 font-display text-2xl font-semibold text-slate-950 break-all sm:text-3xl">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="transition-colors hover:text-orange-700"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          No contact form trackers—clicking below opens your default email client directly.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Tier%20List%20Maker%20Inquiry`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Copied email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy address
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <h2 className="font-semibold text-slate-950">Helpful links</h2>
          <p className="mt-2 leading-relaxed">
            Browse ranking ideas and tutorials on our{' '}
            <Link to="/blog" className="text-orange-700 underline underline-offset-4 hover:text-orange-800">
              blog
            </Link>
            , or review how local storage works on our{' '}
            <Link to="/privacy" className="text-orange-700 underline underline-offset-4 hover:text-orange-800">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-slate-950">Reporting a bug</h2>
          <p className="mt-2 leading-relaxed">
            Mention your device, browser, and whether you were dragging text items or uploaded images so we can reproduce the issue quickly.
          </p>
        </div>
      </div>
    </div>
  );
}
