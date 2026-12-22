import { useCallback, useRef } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogListPage } from './pages/BlogListPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';

function AppShell() {
  const { path, navigate } = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFocusTool = useCallback(() => {
    const scrollAndFocus = () => {
      const section = document.getElementById('creator');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 280);
    };

    if (path !== '/') {
      navigate('/', { hash: 'creator' });
      window.setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 360);
    } else {
      scrollAndFocus();
    }
  }, [path, navigate]);

  let content: React.ReactNode;
  if (path === '/') {
    content = <HomePage inputRef={inputRef} onFocusTool={handleFocusTool} />;
  } else if (path === '/blog') {
    content = <BlogListPage />;
  } else if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    content = <BlogArticlePage slug={slug} />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else if (path === '/privacy') {
    content = <PrivacyPage />;
  } else if (path === '/contact') {
    content = <ContactPage />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFB] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header onFocusTool={handleFocusTool} />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
