import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import SearchSuggestions from './SearchSuggestions';

const SearchBar = ({
  search,
  onSearchChange,
  onSearchSubmit,
  onClear,
  onFocus,
  suggestions,
  showSuggestions,
  darkMode,
}) => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [dismissed, setDismissed] = useState(false);
  const containerRef = useRef(null);

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white placeholder:text-gray-400 focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-[#F7FAF8]/60 text-[#19352A] placeholder:text-[#718078] focus:border-[#164E3B] focus:bg-white';
  const kbdClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-gray-300'
    : 'border-[#D7EADF] bg-[#F7FAF8] text-[#4B6358]';

  const isDropdownVisible =
    showSuggestions && !dismissed && suggestions.length > 0;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setDismissed(true);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (name) => {
    setActiveIndex(-1);
    setDismissed(true);
    onSearchSubmit(name);
  };

  const handleInputChange = (value) => {
    setDismissed(false);
    setActiveIndex(-1);
    onSearchChange(value);
  };

  const handleInputFocus = () => {
    setDismissed(false);
    onFocus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' && isDropdownVisible) {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
      return;
    }

    if (e.key === 'ArrowUp' && isDropdownVisible) {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
      return;
    }

    if (e.key === 'Escape') {
      if (isDropdownVisible) {
        setDismissed(true);
        setActiveIndex(-1);
      } else {
        setActiveIndex(-1);
        onClear();
      }
      return;
    }

    if (e.key === 'Enter') {
      if (isDropdownVisible && activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        handleSelectSuggestion(suggestions[activeIndex].name);
      } else {
        setActiveIndex(-1);
        setDismissed(true);
        onSearchSubmit(search);
      }
      e.target.blur();
    }
  };

  return (
    <div ref={containerRef}>
      <div className="relative w-full">
        <Search
          size={20}
          aria-hidden="true"
          className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${headingClass}`}
        />

        <input
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isDropdownVisible}
          aria-controls="search-suggestions-list"
          aria-activedescendant={
            isDropdownVisible && activeIndex >= 0
              ? `search-suggestion-${activeIndex}`
              : undefined
          }
          aria-label="Search companies by name, previous name, CIN or LLPIN"
          aria-describedby="search-input-help"
          value={search}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder="Search by company name, previous name, CIN or LLPIN..."
          className={`w-full rounded-2xl border py-4 pl-12 pr-12 text-sm shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-[#A7D7B5]/70 sm:text-base ${inputClass}`}
        />

        {search && (
          <button
            type="button"
            onClick={() => {
              setActiveIndex(-1);
              setDismissed(false);
              onClear();
            }}
            aria-label="Clear search"
            className={`absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 transition ${
              darkMode
                ? 'text-gray-400 hover:bg-[#22392D] hover:text-white'
                : 'text-[#5A7065] hover:bg-[#E8F3EC] hover:text-[#164E3B]'
            }`}
          >
            <X size={18} />
          </button>
        )}
      </div>

      <SearchSuggestions
        suggestions={suggestions}
        visible={isDropdownVisible}
        activeIndex={activeIndex}
        onSelect={handleSelectSuggestion}
        darkMode={darkMode}
      />

      <div
        className={`mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs ${mutedTextClass}`}
      >
        <p id="search-input-help">
          Search supports:{' '}
          <span className={`font-medium ${headingClass}`}>
            Company name · Previous name · CIN · LLPIN
          </span>
        </p>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="inline-flex items-center gap-1">
            <kbd className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${kbdClass}`}>
              ↑↓
            </kbd>
            navigate
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${kbdClass}`}>
              Enter
            </kbd>
            select
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${kbdClass}`}>
              Esc
            </kbd>
            clear
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
