import { Link } from '../lib/router';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap"
            >
              Tier List Maker
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              A free, browser-based tier list creator. Rank movies, games, food, or team ideas with custom S–F tiers, drag-and-drop plus touch support, and instant PNG exports.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Tools &amp; Guides</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/" className="hover:text-slate-950 hover:underline underline-offset-4">
                    Tier List Creator
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-slate-950 hover:underline underline-offset-4">
                    Blog &amp; Ranking Guides
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/what-is-a-tier-list"
                    className="hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    What Is a Tier List?
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/movie-tier-list-ideas"
                    className="hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    Movie Tier List Ideas
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-950">Company &amp; Legal</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/about" className="hover:text-slate-950 hover:underline underline-offset-4">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-slate-950 hover:underline underline-offset-4">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-slate-950 hover:underline underline-offset-4">
                    Contact
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:m.huzaifa1abid@gmail.com"
                    className="hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    m.huzaifa1abid@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Tier List Maker. Free online ranking chart creator.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/blog" className="hover:text-slate-900">
              Blog
            </Link>
            <Link to="/about" className="hover:text-slate-900">
              About
            </Link>
            <Link to="/privacy" className="hover:text-slate-900">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-slate-900">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
