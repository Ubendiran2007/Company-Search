import {
  Bookmark,
  BookmarkCheck,
  Building2,
  CalendarDays,
  Eye,
  History,
  IndianRupee,
  MapPin,
} from 'lucide-react';
import { formatCapital } from '../../utils/formatters';

const getStatusBadgeClass = (status, darkMode) => {
  const normalized = (status || '').toLowerCase();

  if (normalized === 'active') {
    return darkMode
      ? 'bg-[#22392D] text-[#A7D7B5] border border-[#365744]'
      : 'bg-[#E8F3EC] text-[#164E3B] border border-[#A7D7B5]/60';
  }

  if (normalized.includes('strike') || normalized.includes('inactive')) {
    return darkMode
      ? 'bg-[#D6A84F]/20 text-[#D6A84F] border border-[#D6A84F]/40'
      : 'bg-[#D6A84F]/15 text-[#8A6114] border border-[#D6A84F]/40';
  }

  return darkMode
    ? 'bg-[#101C17] text-gray-300 border border-[#294638]'
    : 'bg-[#F7FAF8] text-[#4B6358] border border-[#D7EADF]';
};

const CompanyCard = ({
  company,
  onViewDetails,
  isSaved = false,
  onToggleSave,
  headingLevel = 'h4',
  darkMode,
}) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820] hover:border-[#A7D7B5]/50'
    : 'border-[#D7EADF] bg-white hover:border-[#164E3B]/35';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const dividerClass = darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]';

  const HeadingTag = headingLevel;

  return (
    <article
      className={`group rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${cardClass}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <div
            className={`mt-0.5 hidden shrink-0 rounded-xl p-2.5 sm:block ${
              darkMode
                ? 'bg-[#101C17] text-[#A7D7B5]'
                : 'bg-[#E8F3EC] text-[#164E3B]'
            }`}
          >
            <Building2 size={20} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <HeadingTag className={`break-words text-base font-bold sm:text-lg ${headingClass}`}>
              {company.name}
            </HeadingTag>

            <p className={`mt-1 break-all font-mono text-xs sm:text-sm ${mutedTextClass}`}>
              {company.company_number}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold ${getStatusBadgeClass(
            company.status,
            darkMode
          )}`}
        >
          {company.status || 'Status unavailable'}
        </span>
      </div>

      <div className={`my-5 border-t ${dividerClass}`} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className={`inline-flex items-center gap-1.5 text-xs ${mutedTextClass}`}>
            <MapPin size={13} className="text-[#78A98A]" />
            State
          </p>

          <p className={`mt-1 text-sm font-medium ${bodyTextClass}`}>
            {company.state || 'Not available'}
          </p>
        </div>

        <div>
          <p className={`inline-flex items-center gap-1.5 text-xs ${mutedTextClass}`}>
            <History size={13} className="text-[#78A98A]" />
            Previous Name
          </p>

          <p className={`mt-1 break-words text-sm font-medium ${bodyTextClass}`}>
            {company.old_name || 'No previous name'}
          </p>
        </div>

        <div>
          <p className={`inline-flex items-center gap-1.5 text-xs ${mutedTextClass}`}>
            <CalendarDays size={13} className="text-[#78A98A]" />
            Incorporation Date
          </p>

          <p className={`mt-1 text-sm font-medium ${bodyTextClass}`}>
            {company.incorporated || 'Not available'}
          </p>
        </div>

        <div>
          <p className={`inline-flex items-center gap-1.5 text-xs ${mutedTextClass}`}>
            <IndianRupee size={13} className="text-[#78A98A]" />
            Paid-up Capital
          </p>

          <p className={`mt-1 text-sm font-bold ${headingClass}`}>
            {formatCapital(company.paid_up_capital_inr)}
          </p>
        </div>
      </div>

      <div
        className={`mt-5 flex flex-wrap items-center gap-2.5 border-t pt-4 ${dividerClass}`}
      >
        <button
          type="button"
          onClick={() => onViewDetails(company)}
          aria-label={`View full details for ${company.name}`}
          className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#103D2E]"
        >
          <Eye size={16} aria-hidden="true" />
          View Full Details
        </button>

        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(company)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Remove ${company.name} from saved companies`
                : `Save ${company.name}`
            }
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              isSaved
                ? darkMode
                  ? 'border-[#D6A84F] bg-[#D6A84F]/15 text-[#D6A84F]'
                  : 'border-[#D6A84F] bg-[#D6A84F]/15 text-[#9A6F1C]'
                : darkMode
                  ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                  : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck size={16} aria-hidden="true" />
            ) : (
              <Bookmark size={16} aria-hidden="true" />
            )}
            {isSaved ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
    </article>
  );
};

export default CompanyCard;
