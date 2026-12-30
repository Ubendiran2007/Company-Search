import { ArrowUpDown } from 'lucide-react';
import CompanyCard from './CompanyCard';
import ExportButtons from '../export/ExportButtons';
import Pagination from '../common/Pagination';
import EmptyState from '../common/EmptyState';

const CompanyList = ({
  allFilteredCompanies,
  currentCompanies,
  sortBy,
  onSortChange,
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
  onViewDetails,
  isSaved,
  onToggleSave,
  onClearFilters,
  darkMode,
}) => {
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const toolbarClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-[#F7FAF8] text-[#19352A] focus:border-[#164E3B] focus:bg-white';

  const totalMatches = allFilteredCompanies.length;
  const pageSize = 10;
  const startItem = totalMatches > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endItem = Math.min(currentPage * pageSize, totalMatches);

  return (
    <>
      <div
        className={`mb-6 flex flex-col gap-4 rounded-2xl border p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between ${toolbarClass}`}
      >
        <div>
          <h3 className={`text-lg font-bold sm:text-xl ${headingClass}`}>
            Search Results
          </h3>

          <p
            role="status"
            aria-live="polite"
            className={`mt-1 text-xs sm:text-sm ${mutedTextClass}`}
          >
            {totalMatches > 0 ? (
              <>
                Showing{' '}
                <strong className={headingClass}>
                  {startItem}–{endItem}
                </strong>{' '}
                of{' '}
                <strong className={headingClass}>
                  {totalMatches.toLocaleString('en-IN')}
                </strong>{' '}
                matching {totalMatches === 1 ? 'company' : 'companies'}
              </>
            ) : (
              '0 matching companies found'
            )}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative flex w-full items-center sm:w-auto">
            <ArrowUpDown
              size={14}
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 ${headingClass}`}
            />

            <label htmlFor="sort-companies" className="sr-only">
              Sort companies
            </label>

            <select
              id="sort-companies"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm font-medium outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 sm:w-auto ${inputClass}`}
            >
              <option value="relevance">Most Relevant</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="date-newest">Newest Companies</option>
              <option value="date-oldest">Oldest Companies</option>
              <option value="capital-high">Highest Capital</option>
              <option value="capital-low">Lowest Capital</option>
            </select>
          </div>

          <ExportButtons companies={allFilteredCompanies} darkMode={darkMode} />
        </div>
      </div>

      {totalMatches > 0 ? (
        <div className="space-y-4">
          {currentCompanies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
              onViewDetails={onViewDetails}
              isSaved={isSaved ? isSaved(company.company_number) : false}
              onToggleSave={onToggleSave}
              darkMode={darkMode}
            />
          ))}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevious={onPreviousPage}
            onNext={onNextPage}
            darkMode={darkMode}
          />
        </div>
      ) : (
        <EmptyState darkMode={darkMode} onClearFilters={onClearFilters} />
      )}
    </>
  );
};

export default CompanyList;
