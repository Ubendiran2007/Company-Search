import { MapPin, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import FilterSelect from './FilterSelect';

const SearchFilters = ({
  search = '',
  state,
  onStateChange,
  status,
  onStatusChange,
  states,
  statuses,
  hasActiveFilters,
  onClearSearch,
  onClearState,
  onClearStatus,
  onClearAll,
  darkMode,
}) => {
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const chipClass = darkMode
    ? 'border-[#365744] bg-[#22392D] text-[#A7D7B5]'
    : 'border-[#A7D7B5]/80 bg-[#E8F3EC] text-[#164E3B]';

  const activeChips = [
    search.trim() && {
      key: 'search',
      label: `Query: "${search.trim()}"`,
      onRemove: onClearSearch,
    },
    state && {
      key: 'state',
      label: `State: ${state}`,
      onRemove: onClearState,
    },
    status && {
      key: 'status',
      label: `Status: ${status}`,
      onRemove: onClearStatus,
    },
  ].filter(Boolean);

  return (
    <div
      className={`mt-6 border-t pt-6 ${
        darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]'
      }`}
    >
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal size={15} className={headingClass} />
        <h3 className={`text-xs font-semibold uppercase tracking-wider ${headingClass}`}>
          Filter Results
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FilterSelect
          id="state-filter"
          label="Filter by State"
          icon={MapPin}
          value={state}
          onChange={onStateChange}
          options={states}
          allLabel={`All States (${states.length})`}
          darkMode={darkMode}
        />

        <FilterSelect
          id="status-filter"
          label="Filter by Status"
          icon={ShieldCheck}
          value={status}
          onChange={onStatusChange}
          options={statuses}
          allLabel={`All Statuses (${statuses.length})`}
          darkMode={darkMode}
        />
      </div>

      {/* Active filter indicators */}
      {hasActiveFilters && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-medium ${mutedTextClass}`}>
              Active filters:
            </span>

            {activeChips.map((chip) => (
              <span
                key={chip.key}
                className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${chipClass}`}
              >
                <span className="truncate">{chip.label}</span>
                {chip.onRemove && (
                  <button
                    type="button"
                    onClick={chip.onRemove}
                    aria-label={`Remove ${chip.label}`}
                    className="shrink-0 rounded-full p-0.5 transition hover:bg-black/10"
                  >
                    <X size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onClearAll}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
              darkMode
                ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            <X size={14} />
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
