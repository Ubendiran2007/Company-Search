import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  darkMode,
}) => {
  if (totalPages <= 1) return null;

  const containerClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const buttonClass = darkMode
    ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
    : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]';

  return (
    <nav
      aria-label="Pagination"
      className={`mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border px-3 py-3 shadow-sm sm:justify-between sm:gap-4 sm:px-6 sm:py-3.5 ${containerClass}`}
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={onPrevious}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl border px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-4 ${buttonClass}`}
      >
        <ChevronLeft size={16} />
        Previous
      </button>

      <div className="flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
        <span className={mutedTextClass}>Page</span>
        <span className="rounded-lg bg-[#164E3B] px-2.5 py-1 text-xs font-bold text-white tabular-nums sm:px-3">
          {currentPage}
        </span>
        <span className={mutedTextClass}>of</span>
        <span className={`font-semibold tabular-nums ${headingClass}`}>
          {totalPages}
        </span>
      </div>

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={onNext}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl border px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-4 ${buttonClass}`}
      >
        Next
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};

export default Pagination;
