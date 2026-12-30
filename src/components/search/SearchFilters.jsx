import { MapPin, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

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
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-[#F7FAF8]/60 text-[#19352A] focus:border-[#164E3B] focus:bg-white';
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
        <div>
          <label
            htmlFor="state-filter"
            className={`mb-2 flex items-center gap-1.5 text-sm font-medium ${bodyTextClass}`}
          >
            <MapPin size={15} className="text-[#78A98A]" />
            Filter by State
          </label>

          <select
            id="state-filter"
            value={state}
            onChange={(e) => onStateChange(e.target.value)}
            className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 ${inputClass}`}
          >
            <option value="">All States ({states.length})</option>

            {states.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="status-filter"
            className={`mb-2 flex items-center gap-1.5 text-sm font-medium ${bodyTextClass}`}
          >
            <ShieldCheck size={15} className="text-[#78A98A]" />
            Filter by Status
          </label>

          <select
            id="status-filter"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5]/70 ${inputClass}`}
          >
            <option value="">All Statuses ({statuses.length})</option>

            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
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
