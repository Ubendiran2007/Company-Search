import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  CalendarRange,
  CheckCircle2,
  Database,
  IndianRupee,
  MapPin,
  Search,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { computeAnalytics, formatCompactINR } from '../utils/analytics';
import MetricCard from '../components/analytics/MetricCard';
import StatusDonutChart from '../components/analytics/StatusDonutChart';
import BarChartCard from '../components/analytics/BarChartCard';
import TopCapitalTable from '../components/analytics/TopCapitalTable';
import CompanyDetailsModal from '../components/company/CompanyDetailsModal';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';

const AnalyticsPage = ({
  companies,
  loading,
  error,
  onRetry,
  isSaved,
  onToggleSave,
  darkMode,
}) => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  const analytics = useMemo(() => computeAnalytics(companies), [companies]);

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const dateSpanLabel =
    analytics.earliestYear && analytics.latestYear
      ? `${analytics.earliestYear}–${analytics.latestYear}`
      : 'All years';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* DASHBOARD HEADER */}
      <section className="animate-fade-up mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#D6A84F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
            }`}
          >
            <BarChart3 size={13} />
            Live Dataset Insights
          </span>

          <h1 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${headingClass}`}>
            Analytics Dashboard
          </h1>
          <p className={`mt-2 max-w-2xl text-sm sm:text-base ${mutedTextClass}`}>
            Explore status breakdowns, incorporation trends, state-wise density,
            and top paid-up capital across registered Indian companies.
          </p>
        </div>

        {!loading && !error && analytics.totalCompanies > 0 && (
          <div
            className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border px-4 py-3 text-xs font-medium shadow-sm ${cardClass}`}
          >
            <span className={`inline-flex items-center gap-1.5 ${headingClass}`}>
              <Database size={14} />
              {analytics.totalCompanies.toLocaleString('en-IN')} records
            </span>
            <span aria-hidden="true" className={`hidden sm:inline ${mutedTextClass}`}>
              ·
            </span>
            <span className={`inline-flex items-center gap-1.5 ${mutedTextClass}`}>
              <CalendarRange size={14} />
              {dateSpanLabel}
            </span>
            <span aria-hidden="true" className={`hidden sm:inline ${mutedTextClass}`}>
              ·
            </span>
            <span className={`inline-flex items-center gap-1.5 ${mutedTextClass}`}>
              <MapPin size={14} />
              {analytics.stateCount} states
            </span>
          </div>
        )}
      </section>

      {loading && <LoadingSkeleton variant="analytics" darkMode={darkMode} />}

      {error && (
        <ErrorState
          title="Unable to load analytics data"
          message={error}
          onRetry={onRetry}
          actionTo="/"
          actionLabel="Back to Home"
          darkMode={darkMode}
        />
      )}

      {!loading && !error && analytics.totalCompanies === 0 && (
        <div className={`rounded-2xl border p-12 text-center shadow-sm ${cardClass}`}>
          <BarChart3 size={40} className="mx-auto mb-4 text-[#78A98A]" />
          <h2 className={`text-xl font-bold ${headingClass}`}>
            No Analytics Data Available
          </h2>
          <p className={`mx-auto mt-2 max-w-md text-sm ${mutedTextClass}`}>
            The company dataset is currently empty. Add records to{' '}
            <code>public/companies.csv</code> to generate live visualizations.
          </p>
          <Link
            to="/search"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#103D2E]"
          >
            <Search size={16} />
            Go to Company Search
          </Link>
        </div>
      )}

      {!loading && !error && analytics.totalCompanies > 0 && (
        <div className="space-y-8">
          {/* 5 KPI CARDS */}
          <section
            aria-label="Key performance indicators"
            className="animate-fade-up animate-delay-100 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            <MetricCard
              icon={Building2}
              value={analytics.totalCompanies.toLocaleString('en-IN')}
              label="Total Companies"
              sublabel={`${analytics.withPreviousNameCount} renamed entities`}
              darkMode={darkMode}
            />
            <MetricCard
              icon={CheckCircle2}
              value={analytics.activeCount.toLocaleString('en-IN')}
              label="Active Companies"
              sublabel={`${analytics.activeRate.toFixed(1)}% of total`}
              darkMode={darkMode}
            />
            <MetricCard
              icon={XCircle}
              value={analytics.inactiveCount.toLocaleString('en-IN')}
              label="Inactive Companies"
              sublabel={`${analytics.inactiveRate.toFixed(1)}% strike off / closed`}
              accent="gold"
              darkMode={darkMode}
            />
            <MetricCard
              icon={MapPin}
              value={analytics.stateCount}
              label="States Covered"
              sublabel="Registered jurisdictions"
              darkMode={darkMode}
            />
            <MetricCard
              icon={IndianRupee}
              value={formatCompactINR(analytics.totalCapital)}
              label="Total Paid-up Capital"
              sublabel={`Avg: ${formatCompactINR(analytics.averageCapital)}`}
              darkMode={darkMode}
            />
          </section>

          {/* STATUS & INCORPORATION TRENDS */}
          <section className="animate-fade-up animate-delay-200 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <StatusDonutChart
              data={analytics.statusBreakdown}
              total={analytics.totalCompanies}
              darkMode={darkMode}
            />

            <BarChartCard
              title="Incorporation Trends by Decade"
              subtitle="Companies grouped by incorporation decade"
              icon={TrendingUp}
              items={analytics.incorporationByDecade}
              barColor="bg-[#D6A84F]"
              darkMode={darkMode}
            />
          </section>

          {/* STATE-WISE DISTRIBUTION */}
          <section className="animate-fade-up animate-delay-300">
            <BarChartCard
              title="State-wise Distribution — Top 8 States"
              subtitle="States with the highest number of registered companies"
              icon={MapPin}
              items={analytics.topStates}
              barColor="bg-[#164E3B]"
              showRank
              darkMode={darkMode}
            />
          </section>

          {/* PAID-UP CAPITAL TABLE */}
          <section className="animate-fade-up animate-delay-300">
            <TopCapitalTable
              companies={analytics.topCompaniesByCapital}
              onViewDetails={setSelectedCompany}
              darkMode={darkMode}
            />
          </section>
        </div>
      )}

      <CompanyDetailsModal
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
        isSaved={
          selectedCompany ? isSaved(selectedCompany.company_number) : false
        }
        onToggleSave={onToggleSave}
        darkMode={darkMode}
      />
    </div>
  );
};

export default AnalyticsPage;
