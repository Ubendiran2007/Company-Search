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

const ROUTE_TITLES = {
  '/': 'CompanySearch — Indian Company Directory',
  '/search': 'Search Companies | CompanySearch',
  '/analytics': 'Analytics Dashboard | CompanySearch',
  '/saved': 'Saved Companies | CompanySearch',
  '/about': 'About | CompanySearch',
};

const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      ROUTE_TITLES[pathname] || 'Page Not Found | CompanySearch';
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
