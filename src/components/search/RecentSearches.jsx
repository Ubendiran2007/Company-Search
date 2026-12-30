import { Clock, Trash2 } from 'lucide-react';

const RecentSearches = ({ searches, onSelect, onClear, darkMode }) => {
  if (searches.length === 0) return null;

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  return (
    <div
      className={`mt-5 rounded-xl border p-4 ${
        darkMode
          ? 'border-[#294638] bg-[#101C17]/60'
          : 'border-[#E8F3EC] bg-[#F7FAF8]'
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <p
          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${headingClass}`}
        >
          <Clock size={14} />
          Recent Searches
          <span
            className={`ml-1 rounded-full px-2 py-0.5 text-[11px] ${
              darkMode
                ? 'bg-[#22392D] text-[#A7D7B5]'
                : 'bg-[#E8F3EC] text-[#164E3B]'
            }`}
          >
            {searches.length}
          </span>
        </p>

        <button
          type="button"
          onClick={onClear}
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition ${mutedTextClass} ${
            darkMode ? 'hover:bg-[#22392D] hover:text-white' : 'hover:bg-[#E8F3EC] hover:text-[#164E3B]'
          }`}
        >
          <Trash2 size={12} />
          Clear History
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {searches.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
              darkMode
                ? 'border-[#365744] bg-[#172820] text-[#A7D7B5] hover:border-[#A7D7B5] hover:bg-[#22392D]'
                : 'border-[#D7EADF] bg-white text-[#164E3B] hover:border-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            <Clock size={11} className="opacity-60" />
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
