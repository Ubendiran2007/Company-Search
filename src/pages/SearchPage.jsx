import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';

import useRecentSearches from '../hooks/useRecentSearches';
import useCompanySearch from '../hooks/useCompanySearch';
import useFilters from '../hooks/useFilters';
import usePagination from '../hooks/usePagination';

import SearchBar from '../components/search/SearchBar';
import RecentSearches from '../components/search/RecentSearches';
import SearchFilters from '../components/search/SearchFilters';
import CompanyStatistics from '../components/company/CompanyStatistics';
import CompanyList from '../components/company/CompanyList';
import CompanyDetailsModal from '../components/company/CompanyDetailsModal';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';

const SearchPage = ({
  companies,
  loading,
  error,
  onRetry,
  isSaved,
  onToggleSave,
  darkMode,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

  const { recentSearches, addRecentSearch, clearRecentSearches } =
    useRecentSearches(urlQuery);

  const {
    search,
    setSearch,
    showSuggestions,
    setShowSuggestions,
    matchingCompanies,
    suggestions,
    clearSearch,
  } = useCompanySearch(companies, urlQuery);

  const {
    state,
    setState,
    status,
    setStatus,
    sortBy,
    setSortBy,
    states,
    statuses,
    sortedCompanies,
    clearFilterValues,
  } = useFilters(companies, matchingCompanies);

  const {
    currentPage,
    totalPages,
    currentItems,
    resetPage,
    goToPreviousPage,
    goToNextPage,
  } = usePagination(sortedCompanies, 10);

  const [selectedCompany, setSelectedCompany] = useState(null);

  // Sync search state whenever the URL ?q= parameter changes externally
  // (e.g., navigation from HomePage, sample chips, or browser Back/Forward)
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearch(urlQuery);
    setShowSuggestions(false);
    resetPage();
  }

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  const starterQueries = useMemo(() => {
    if (!companies || companies.length === 0) return [];
    const renamed = companies.find((company) => company.old_name);
    return [
      ...new Set(
        [
          companies[0]?.name?.split(' ')[0],
          renamed?.old_name?.split(' ')[0],
          companies[1]?.company_number,
        ].filter(Boolean)
      ),
    ];
  }, [companies]);

  const handleSearchChange = (value) => {
    setSearch(value);
    resetPage();
    setShowSuggestions(true);
  };

  const handleSearchSubmit = (value) => {
    const trimmed = value.trim();
    setSearch(value);
    resetPage();
    setShowSuggestions(false);
    addRecentSearch(value);
    setPrevUrlQuery(trimmed);
    setSearchParams(trimmed ? { q: trimmed } : {}, { replace: true });
  };

  const handleClearSearch = () => {
    clearSearch();
    resetPage();
    setPrevUrlQuery('');
    if (searchParams.has('q')) {
      setSearchParams({}, { replace: true });
    }
  };

  const handleStateChange = (value) => {
    setState(value);
    resetPage();
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    resetPage();
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    resetPage();
  };

  const handleClearAllFilters = () => {
    clearSearch();
    clearFilterValues();
    resetPage();
    setPrevUrlQuery('');
    if (searchParams.has('q')) {
      setSearchParams({}, { replace: true });
    }
  };

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Page header */}
      <section className="animate-fade-up mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#D6A84F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
            }`}
          >
            <Sparkles size={13} />
            Smart Directory Lookup
          </span>

          <h1 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${headingClass}`}>
            Search Companies
          </h1>
          <p className={`mt-2 max-w-2xl text-sm sm:text-base ${mutedTextClass}`}>
            Search registered companies and LLPs by current name, previous name,
            CIN, or LLPIN with combined filters, sorting, and exports.
          </p>
        </div>
      </section>

      {/* SEARCH & FILTER WORKSPACE */}
      <section
        className={`animate-fade-up animate-delay-100 relative z-20 rounded-3xl border p-5 shadow-sm sm:p-8 ${cardClass}`}
      >
        <div className="mb-5">
          <h2 className={`text-lg font-bold ${headingClass}`}>
            Search Company Details
          </h2>

          <p className={`mt-1 text-sm ${mutedTextClass}`}>
            Start typing for instant autocomplete suggestions or combine with
            state and status filters below.
          </p>
        </div>

        <SearchBar
          search={search}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
          onClear={handleClearSearch}
          onFocus={() => setShowSuggestions(true)}
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          darkMode={darkMode}
        />

        <RecentSearches
          searches={recentSearches}
          onSelect={handleSearchSubmit}
          onClear={clearRecentSearches}
          darkMode={darkMode}
        />

        <SearchFilters
          search={search}
          state={state}
          onStateChange={handleStateChange}
          status={status}
          onStatusChange={handleStatusChange}
          states={states}
          statuses={statuses}
          hasActiveFilters={hasActiveFilters}
          onClearSearch={handleClearSearch}
          onClearState={() => handleStateChange('')}
          onClearStatus={() => handleStatusChange('')}
          onClearAll={handleClearAllFilters}
          darkMode={darkMode}
        />
      </section>

      <CompanyStatistics
        totalCompanies={companies.length}
        loading={loading}
        darkMode={darkMode}
      />

      {/* RESULTS AREA */}
      <section className="mt-10">
        {loading && <LoadingSkeleton darkMode={darkMode} />}

        {error && (
          <ErrorState
            title="Unable to load company records"
            message={error}
            onRetry={onRetry}
            darkMode={darkMode}
          />
        )}

        {!loading && !error && !hasActiveFilters && (
          <div className={`rounded-2xl border p-10 text-center shadow-sm ${cardClass}`}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F3EC] text-[#164E3B]">
              <Search size={26} />
            </div>

            <h3 className={`text-xl font-bold ${headingClass}`}>
              Ready to Explore
            </h3>

            <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${mutedTextClass}`}>
              Enter a company name, previous name, CIN/LLPIN, or choose a state
              or status filter above to view matching records.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {statuses.includes('Active') && (
                <button
                  type="button"
                  onClick={() => handleStatusChange('Active')}
                  className="rounded-full bg-[#164E3B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#103D2E]"
                >
                  Browse Active Companies
                </button>
              )}

              {starterQueries.map((query) => (
                <button
                  key={query}
                  type="button"
                  onClick={() => handleSearchSubmit(query)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                    darkMode
                      ? 'border-[#365744] bg-[#101C17] text-[#A7D7B5] hover:bg-[#22392D]'
                      : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B] hover:bg-[#E8F3EC]'
                  }`}
                >
                  Search &ldquo;{query}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}

        {!loading && !error && hasActiveFilters && (
          <CompanyList
            allFilteredCompanies={sortedCompanies}
            currentCompanies={currentItems}
            sortBy={sortBy}
            onSortChange={handleSortChange}
            currentPage={currentPage}
            totalPages={totalPages}
            onPreviousPage={goToPreviousPage}
            onNextPage={goToNextPage}
            onViewDetails={setSelectedCompany}
            isSaved={isSaved}
            onToggleSave={onToggleSave}
            onClearFilters={handleClearAllFilters}
            darkMode={darkMode}
          />
        )}
      </section>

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

export default SearchPage;
