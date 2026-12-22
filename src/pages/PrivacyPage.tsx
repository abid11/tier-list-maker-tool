import { useEffect } from 'react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function PrivacyPage() {
  useEffect(() => {
    updatePageMeta({
      title: 'Privacy Policy — Tier List Maker',
      description:
        'Read how Tier List Maker protects your privacy: images and rankings stay inside your browser, cookie consent details, localStorage usage, and AdSense preparation.',
      canonicalPath: '/privacy',
      ogType: 'website',
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 22, 2026</p>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Your rankings and images stay in your browser
          </h2>
          <p className="mt-3">
            Tier List Maker runs 100% client-side. All item labels, uploaded images (processed via local <span className="font-mono text-sm">FileReader</span>), custom tier colors, and PNG canvas exports execute strictly inside your web browser.
          </p>
          <p className="mt-3">
            We do not upload, store, log, sell, or inspect any image or text you add to your tier list. There are no user accounts and no backend server storing your boards.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Cookies and local storage
          </h2>
          <p className="mt-3">
            We use browser <span className="font-mono text-sm">localStorage</span> solely to remember your choice from the cookie consent banner (<span className="font-mono text-sm">accepted</span> or <span className="font-mono text-sm">declined</span>) so you are not asked again on every visit. You can clear this preference at any time in your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Future advertising &amp; Google AdSense preparation
          </h2>
          <p className="mt-3">
            This site displays clearly marked placeholder slots labeled &ldquo;Advertisement&rdquo; in preparation for potential future support via Google AdSense. No live AdSense script or publisher ID is active right now.
          </p>
          <p className="mt-3">
            If advertising is enabled in the future, Google and third-party vendors may use cookies to serve ads based on your prior visits to this or other websites. Where applicable, ads will respect your cookie preference, and you may opt out of personalized advertising at{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800"
            >
              aboutads.info/choices
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Share links and email contact
          </h2>
          <p className="mt-3">
            When you copy a shareable link for a text-only tier list, your title, rows, colors, and text labels are encoded directly in the URL query parameter—nothing is stored on a server. Lists with uploaded images are never encoded into URLs.
          </p>
          <p className="mt-3">
            If you email us via our{' '}
            <Link to="/contact" className="font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800">
              contact page
            </Link>{' '}
            at{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800"
            >
              m.huzaifa1abid@gmail.com
            </a>
            , we use your email address solely to reply to your message.
          </p>
        </section>
      </div>
    </div>
  );
}
