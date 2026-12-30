import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import useCompanies from './hooks/useCompanies';
import useTheme from './hooks/useTheme';
import useSavedCompanies from './hooks/useSavedCompanies';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import PageLoader from './components/common/PageLoader';

import HomePage from './pages/HomePage';

const SearchPage = lazy(() => import('./pages/SearchPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const SavedPage = lazy(() => import('./pages/SavedPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const ROUTE_META = {
  '/': {
    title: 'CompanySearch — Indian Company Directory',
    description:
      'Search, filter, analyze, bookmark, and export Indian company and LLP records by name, previous name, CIN, or LLPIN.',
  },
  '/search': {
    title: 'Search Companies | CompanySearch',
    description:
      'Search Indian companies and LLPs with exact CIN/LLPIN lookup, Fuse.js fuzzy matching, state and status filters, sorting, and CSV/PDF exports.',
  },
  '/analytics': {
    title: 'Analytics Dashboard | CompanySearch',
    description:
      'Explore live Indian company statistics including status distribution, incorporation trends by decade, top states, and paid-up capital analysis.',
  },
  '/saved': {
    title: 'Saved Companies | CompanySearch',
    description:
      'Manage, search, sort, and export your bookmarked Indian company shortlist stored locally in your browser.',
  },
  '/about': {
    title: 'About | CompanySearch',
    description:
      'Learn about CompanySearch, its SRP React architecture, dataset schema, user workflow, and verified technology stack.',
  },
};

const NOT_FOUND_META = {
  title: 'Page Not Found | CompanySearch',
  description: 'The requested page could not be found on CompanySearch.',
};

const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_META[pathname] || NOT_FOUND_META;
    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  return null;
};

function App() {
  const { pathname } = useLocation();
  const { darkMode, toggleTheme } = useTheme();
  const { companies, loading, error, retry } = useCompanies();
  const {
    savedCompanies,
    savedCount,
    isSaved,
    toggleSaveCompany,
    clearSavedCompanies,
  } = useSavedCompanies();

  return (
    <div
      className={`flex min-h-screen flex-col overflow-x-clip transition-colors duration-300 ${
        darkMode
          ? 'bg-[#101C17] text-white'
          : 'bg-[#F7FAF8] text-[#19352A]'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#164E3B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <RouteEffects />

      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        savedCount={savedCount}
      />

      <main id="main-content" className="flex-1">
        <ErrorBoundary key={pathname} darkMode={darkMode}>
          <Suspense fallback={<PageLoader darkMode={darkMode} />}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    companies={companies}
                    loading={loading}
                    error={error}
                    onRetry={retry}
                    savedCount={savedCount}
                    darkMode={darkMode}
                  />
                }
              />
              <Route
                path="/search"
                element={
                  <SearchPage
                    companies={companies}
                    loading={loading}
                    error={error}
                    onRetry={retry}
                    isSaved={isSaved}
                    onToggleSave={toggleSaveCompany}
                    darkMode={darkMode}
                  />
                }
              />
              <Route
                path="/analytics"
                element={
                  <AnalyticsPage
                    companies={companies}
                    loading={loading}
                    error={error}
                    onRetry={retry}
                    isSaved={isSaved}
                    onToggleSave={toggleSaveCompany}
                    darkMode={darkMode}
                  />
                }
              />
              <Route
                path="/saved"
                element={
                  <SavedPage
                    savedCompanies={savedCompanies}
                    isSaved={isSaved}
                    onToggleSave={toggleSaveCompany}
                    onClearSaved={clearSavedCompanies}
                    darkMode={darkMode}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutPage
                    companies={companies}
                    loading={loading}
                    darkMode={darkMode}
                  />
                }
              />
              <Route path="*" element={<NotFoundPage darkMode={darkMode} />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
