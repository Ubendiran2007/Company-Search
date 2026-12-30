import { useMemo } from 'react';
import { BarChart3, Database, MapPin, ShieldCheck } from 'lucide-react';
import MetricCard from '../components/analytics/MetricCard';
import ErrorState from '../components/common/ErrorState';
import HeroSection from '../components/home/HeroSection';
import FeatureHighlights from '../components/home/FeatureHighlights';
import QuickNavigationGrid from '../components/home/QuickNavigationGrid';
import { computeAnalytics, formatCompactINR } from '../utils/analytics';

const HomePage = ({
  companies,
  loading,
  error,
  onRetry,
  savedCount,
  darkMode,
}) => {
  const analytics = useMemo(() => computeAnalytics(companies), [companies]);

  const sampleQueries = useMemo(() => {
    if (!companies || companies.length === 0) return [];

    const firstCompany = companies[0];
    const renamedCompany = companies.find((company) => company.old_name);
    const secondCompany = companies[1];

    return [
      ...new Set(
        [
          firstCompany?.name?.split(' ')[0],
          renamedCompany?.old_name?.split(' ')[0],
          secondCompany?.company_number,
        ].filter(Boolean)
      ),
    ];
  }, [companies]);

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <HeroSection
        companies={companies}
        totalCompanies={analytics.totalCompanies}
        sampleQueries={sampleQueries}
        loading={loading}
        darkMode={darkMode}
      />

      {/* LIVE DATASET STATISTICS */}
      <section className="animate-fade-up animate-delay-100 mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className={`text-xl font-bold sm:text-2xl ${headingClass}`}>
              Live Directory Snapshot
            </h2>
            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              Metrics calculated directly from the loaded company dataset.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5">
            <ErrorState
              title="Dataset temporarily unavailable"
              message={error}
              onRetry={onRetry}
              darkMode={darkMode}
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="transition-transform duration-300 hover:-translate-y-0.5">
            <MetricCard
              icon={Database}
              value={
                loading ? '...' : analytics.totalCompanies.toLocaleString('en-IN')
              }
              label="Company Records"
              sublabel="Indexed from CSV dataset"
              darkMode={darkMode}
            />
          </div>

          <div className="transition-transform duration-300 hover:-translate-y-0.5">
            <MetricCard
              icon={ShieldCheck}
              value={loading ? '...' : `${analytics.activeRate.toFixed(1)}%`}
              label="Active Entities"
              sublabel={loading ? '' : `${analytics.activeCount} currently active`}
              darkMode={darkMode}
            />
          </div>

          <div className="transition-transform duration-300 hover:-translate-y-0.5">
            <MetricCard
              icon={MapPin}
              value={loading ? '...' : analytics.stateCount}
              label="States Covered"
              sublabel="Across Indian jurisdictions"
              darkMode={darkMode}
            />
          </div>

          <div className="transition-transform duration-300 hover:-translate-y-0.5">
            <MetricCard
              icon={BarChart3}
              value={loading ? '...' : formatCompactINR(analytics.totalCapital)}
              label="Total Paid-up Capital"
              sublabel="Combined registered capital"
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      <FeatureHighlights darkMode={darkMode} />

      <QuickNavigationGrid savedCount={savedCount} darkMode={darkMode} />
    </div>
  );
};

export default HomePage;
