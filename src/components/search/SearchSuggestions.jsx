import { Building2, CornerDownLeft, MapPin } from 'lucide-react';

const SearchSuggestions = ({
  suggestions,
  visible,
  activeIndex = -1,
  onSelect,
  darkMode,
}) => {
  if (!visible || suggestions.length === 0) return null;

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const headerClass = darkMode
    ? 'border-[#294638] bg-[#101C17]/80 text-gray-400'
    : 'border-[#E8F3EC] bg-[#F7FAF8] text-[#5A7065]';

  return (
    <div className="relative z-20">
      <div
        id="search-suggestions-list"
        role="listbox"
        aria-label="Company search suggestions"
        className={`absolute mt-2 max-h-60 w-full overflow-y-auto overflow-x-hidden rounded-2xl border shadow-xl sm:max-h-64 ${
          darkMode
            ? 'border-[#365744] bg-[#172820]'
            : 'border-[#D7EADF] bg-white'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b px-4 py-2 text-[11px] font-semibold uppercase tracking-wider ${headerClass}`}
        >
          <span>Matching Suggestions</span>
          <span>{suggestions.length} shown</span>
        </div>

        {suggestions.map((company, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={company.company_number}
              id={`search-suggestion-${index}`}
              role="option"
              aria-selected={isActive}
              type="button"
              onClick={() => onSelect(company.name)}
              className={`flex w-full items-center justify-between gap-3 border-b px-4 py-3 text-left transition last:border-0 ${
                darkMode
                  ? `border-[#294638] ${isActive ? 'bg-[#22392D]' : 'hover:bg-[#22392D]'}`
                  : `border-[#E8F3EC] ${isActive ? 'bg-[#E8F3EC]' : 'hover:bg-[#F7FAF8]'}`
              }`}
            >
              <div className="flex min-w-0 items-start gap-3">
                <div
                  className={`mt-0.5 shrink-0 rounded-lg p-1.5 ${
                    darkMode
                      ? 'bg-[#101C17] text-[#A7D7B5]'
                      : 'bg-[#E8F3EC] text-[#164E3B]'
                  }`}
                >
                  <Building2 size={15} />
                </div>

                <div className="min-w-0">
                  <p className={`truncate text-sm font-semibold ${headingClass}`}>
                    {company.name}
                  </p>

                  <div
                    className={`mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs ${mutedTextClass}`}
                  >
                    <span className="font-mono">{company.company_number}</span>
                    {company.state && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} />
                        {company.state}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {company.status && (
                  <span
                    className={`hidden rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-block ${
                      darkMode
                        ? 'bg-[#101C17] text-[#A7D7B5]'
                        : 'bg-[#E8F3EC] text-[#164E3B]'
                    }`}
                  >
                    {company.status}
                  </span>
                )}
                <CornerDownLeft
                  size={14}
                  className={`transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-30'
                  } ${headingClass}`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SearchSuggestions;
