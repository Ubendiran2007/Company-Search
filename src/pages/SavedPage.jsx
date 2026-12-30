import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpDown,
  Bookmark,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import useCompanySearch from '../hooks/useCompanySearch';
import useFilters from '../hooks/useFilters';
import CompanyCard from '../components/company/CompanyCard';
import CompanyDetailsModal from '../components/company/CompanyDetailsModal';
import ExportButtons from '../components/export/ExportButtons';
import EmptyState from '../components/common/EmptyState';

const SavedPage = ({
  savedCompanies,
  isSaved,
  onToggleSave,
  onClearSaved,
  darkMode,
}) => {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const { search, setSearch, matchingCompanies, clearSearch } =
    useCompanySearch(savedCompanies);

  const { sortBy, setSortBy, sortedCompanies, clearFilterValues } = useFilters(
    savedCompanies,
    matchingCompanies
  );

  const hasControlsActive = search.trim() !== '' || sortBy !== 'relevance';

  const handleResetControls = () => {
    clearSearch();
    clearFilterValues();
    setSortBy('relevance');
  };

  const handleConfirmClearAll = () => {
    onClearSaved();
    setConfirmClear(false);
    handleResetControls();
  };

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white placeholder:text-gray-400 focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-[#F7FAF8] text-[#19352A] placeholder:text-[#718078] focus:border-[#164E3B] focus:bg-white';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* PAGE HEADER */}
      <header className="animate-fade-up mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#D6A84F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
            }`}
          >
            <Bookmark size={13} aria-hidden="true" />
            Personal Shortlist
          </span>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className={`text-3xl font-extrabold sm:text-4xl ${headingClass}`}>
              Saved Companies
            </h1>

            <span
              aria-live="polite"
              className={`rounded-full px-3.5 py-1 text-sm font-bold tabular-nums ${
                darkMode
                  ? 'bg-[#22392D] text-[#A7D7B5]'
                  : 'bg-[#E8F3EC] text-[#164E3B]'
              }`}
            >
              {savedCompanies.length}
            </span>
          </div>

          <p className={`mt-2 max-w-2xl text-sm sm:text-base ${mutedTextClass}`}>
            Review, search, sort, and export the Indian companies you have
            bookmarked. Changes stay synced across every page and persist in
            your browser.
          </p>
        </div>

        {savedCompanies.length > 0 && (
          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <ExportButtons companies={sortedCompanies} darkMode={darkMode} />

            {confirmClear ? (
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmClearAll}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                    darkMode
                      ? 'border-[#365744] text-gray-300 hover:bg-[#22392D]'
                      : 'border-[#D7EADF] text-[#4B6358] hover:bg-[#E8F3EC]'
                  }`}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                aria-label="Clear all saved companies"
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  darkMode
                    ? 'border-red-500/40 text-red-400 hover:bg-red-500/10'
                    : 'border-red-200 text-red-600 hover:bg-red-50'
                }`}
              >
                <Trash2 size={16} aria-hidden="true" />
                Clear All
              </button>
            )}
          </div>
        )}
      </header>

      {savedCompanies.length > 0 ? (
        <>
          {/* SEARCH & SORT TOOLBAR */}
          <section
            aria-label="Search and sort saved companies"
            className={`animate-fade-up animate-delay-100 mb-6 rounded-2xl border p-4 shadow-sm sm:p-5 ${cardClass}`}
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search
                  size={18}
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${headingClass}`}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && search) {
                      clearSearch();
                    }
                  }}
                  aria-label="Search within saved companies"
                  placeholder="Filter saved companies by name, previous name, CIN or LLPIN..."
                  className={`w-full rounded-xl border py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 ${inputClass}`}
                />

                {search && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear saved search"
                    className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition ${
                      darkMode
                        ? 'text-gray-400 hover:bg-[#22392D] hover:text-white'
                        : 'text-[#5A7065] hover:bg-[#E8F3EC] hover:text-[#164E3B]'
                    }`}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="flex w-full flex-wrap items-center gap-2.5 md:w-auto">
                <div className="relative flex w-full items-center sm:w-auto">
                  <ArrowUpDown
                    size={14}
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3 ${headingClass}`}
                  />

                  <label htmlFor="sort-saved-companies" className="sr-only">
                    Sort saved companies
                  </label>

                  <select
                    id="sort-saved-companies"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm font-medium outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 sm:w-auto ${inputClass}`}
                  >
                    <option value="relevance">Recently Saved</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="date-newest">Newest Incorporated</option>
                    <option value="date-oldest">Oldest Incorporated</option>
                    <option value="capital-high">Highest Capital</option>
                    <option value="capital-low">Lowest Capital</option>
                  </select>
                </div>

                {hasControlsActive && (
                  <button
                    type="button"
                    onClick={handleResetControls}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                      darkMode
                        ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                        : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
                    }`}
                  >
                    <X size={14} />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <p className={`mt-3 text-xs ${mutedTextClass}`} aria-live="polite">
              Showing{' '}
              <strong className={headingClass}>{sortedCompanies.length}</strong>{' '}
              of{' '}
              <strong className={headingClass}>{savedCompanies.length}</strong>{' '}
              saved {savedCompanies.length === 1 ? 'company' : 'companies'}
              {search.trim() ? ` matching “${search.trim()}”` : ''}
            </p>
          </section>

          {/* SAVED COMPANY CARDS */}
          <section
            aria-label="Bookmarked company list"
            className="animate-fade-up animate-delay-200"
          >
            <h2 className="sr-only">Bookmarked Companies</h2>
            {sortedCompanies.length > 0 ? (
              <div className="space-y-4">
                {sortedCompanies.map((company) => (
                  <CompanyCard
                    key={company.company_number}
                    company={company}
                    onViewDetails={setSelectedCompany}
                    isSaved={isSaved(company.company_number)}
                    onToggleSave={onToggleSave}
                    headingLevel="h3"
                    darkMode={darkMode}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                darkMode={darkMode}
                onClearFilters={handleResetControls}
              />
            )}
          </section>
        </>
      ) : (
        /* EMPTY STATE */
        <section
          className={`animate-fade-up animate-delay-100 rounded-3xl border px-6 py-14 text-center shadow-sm sm:px-10 sm:py-16 ${cardClass}`}
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D6A84F]/15 text-[#D6A84F]">
            <Bookmark size={30} aria-hidden="true" />
          </div>

          <h2 className={`text-2xl font-bold ${headingClass}`}>
            No Saved Companies Yet
          </h2>

          <p className={`mx-auto mt-3 max-w-md text-sm leading-6 ${mutedTextClass}`}>
            Your bookmark shortlist is currently empty. Save companies you want
            to compare, revisit, or export later.
          </p>

          <div
            className={`mx-auto mt-6 inline-flex max-w-lg items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm ${
              darkMode
                ? 'border-[#294638] bg-[#101C17] text-[#A7D7B5]'
                : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B]'
            }`}
          >
            <Sparkles size={15} className="shrink-0 text-[#D6A84F]" />
            <span>
              Tip: Click the <strong>Save</strong> button on any company card or
              inside its details modal on Search or Analytics.
            </span>
          </div>

          <div className="mt-7">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#103D2E] hover:shadow-md"
            >
              <Search size={17} aria-hidden="true" />
              Browse Company Search
            </Link>
          </div>
        </section>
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

export default SavedPage;
