import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Header from './components/portfolio/Header';
import Footer from './components/portfolio/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WorkPage from './pages/WorkPage';
import ResearchPage from './pages/ResearchPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import BlogArticlePage from './pages/BlogArticlePage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import DesignPage from './pages/DesignPage';
import { useScrollReveal } from './lib/useScrollReveal';
import SEO from './components/SEO';

const AdminStudioPage = lazy(() => import('./pages/AdminStudioPage'));

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));
      let frame = 0;
      let raf = 0;
      const scrollToSection = () => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        if (frame++ < 90) raf = requestAnimationFrame(scrollToSection);
      };
      raf = requestAnimationFrame(scrollToSection);
      return () => cancelAnimationFrame(raf);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  return null;
}

function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <div className="brand-container brand-section text-center">
      <SEO
        title="Page not found"
        description="This page could not be found."
        path={pathname}
        noindex
      />
      <p className="type-label text-forest-deep">404 · Page not found</p>
      <h1 className="type-h1 mt-4 text-graphite">
        This page doesn't <span className="accent-italic">exist</span>.
      </h1>
      <p className="type-body-lg mx-auto mt-5 max-w-xl text-graphite-soft">
        The link may be out of date, or the page may have moved. Start again from the homepage.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        Back to home
      </Link>
    </div>
  );
}

function Layout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const reduceMotion = useReducedMotion();
  useScrollReveal();

  return (
    <div className="min-h-screen bg-paper text-graphite transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-pill focus:bg-forest focus:px-5 focus:py-2.5 focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      {!isAdminRoute && <Header />}
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Suspense
          fallback={
            <div className="min-h-screen bg-paper" aria-hidden="true" />
          }
        >
          {/* Fast route fade (~200ms). Keyed by pathname only, so hash-only
              jumps (e.g. /work#photography) don't remount the page. */}
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<WorkPage />} />
            <Route path="/research" element={<ResearchPage />} />
            {/* Retired standalone pages: keep old links working. */}
            <Route path="/photography" element={<Navigate to="/work/#photography" replace />} />
            <Route path="/cv" element={<Navigate to="/about/#cv" replace />} />
            <Route path="/design" element={<DesignPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogArticlePage />} />
            <Route path="/admin" element={<AdminStudioPage />} />
            <Route path="/admin/*" element={<AdminStudioPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Layout />
    </Router>
  );
}

export default App;
