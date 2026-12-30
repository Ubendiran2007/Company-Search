import { SearchX } from 'lucide-react';

const EmptyState = ({
  title = 'No Companies Found',
  description = "We couldn't find any companies matching your current search query or selected filters. Try broadening your search, checking for spelling, or resetting active filters.",
  actionLabel = 'Clear All Filters',
  onClearFilters,
  darkMode,
}) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl border p-10 text-center shadow-sm sm:p-12 ${cardClass}`}
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6A84F]/15 text-[#D6A84F]">
        <SearchX size={28} aria-hidden="true" />
      </div>

      <h4 className={`text-xl font-bold ${headingClass}`}>{title}</h4>

      <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${mutedTextClass}`}>
        {description}
      </p>

      {onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-6 rounded-xl bg-[#164E3B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#103D2E]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
