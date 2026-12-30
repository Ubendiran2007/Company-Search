import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Building2,
  CalendarDays,
  Check,
  Copy,
  Hash,
  History,
  IndianRupee,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import { formatCapital } from '../../utils/formatters';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CompanyDetailsModal = ({
  company,
  onClose,
  isSaved = false,
  onToggleSave,
  darkMode,
}) => {
  const [copiedId, setCopiedId] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const copied = Boolean(company && copiedId === company.company_number);

  useEffect(() => {
    if (!company) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog on open
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = [
          ...dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR),
        ];

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [company, onClose]);

  if (!company) return null;

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const tileClass = darkMode
    ? 'border-[#294638] bg-[#101C17]'
    : 'border-[#E8F3EC] bg-[#F7FAF8]';

  const details = [
    {
      label: 'CIN / LLPIN',
      value: company.company_number,
      icon: Hash,
      copyable: true,
    },
    { label: 'Status', value: company.status, icon: ShieldCheck },
    { label: 'State', value: company.state, icon: MapPin },
    {
      label: 'Incorporation Date',
      value: company.incorporated,
      icon: CalendarDays,
    },
    {
      label: 'Paid-up Capital',
      value: formatCapital(company.paid_up_capital_inr),
      icon: IndianRupee,
      highlight: true,
    },
    { label: 'Previous Name', value: company.old_name, icon: History },
  ];

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopiedId(company.company_number);
      setTimeout(() => {
        setCopiedId((current) =>
          current === company.company_number ? null : current
        );
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-modal-title"
        className={`animate-fade-up max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-5 shadow-2xl sm:max-h-[88vh] sm:rounded-3xl sm:p-8 ${
          darkMode
            ? 'border-[#365744] bg-[#172820] text-white'
            : 'border-[#D7EADF] bg-white text-[#19352A]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <div className="shrink-0 rounded-2xl bg-[#164E3B] p-3 text-white">
              <Building2 size={22} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#78A98A]">
                Company Profile
              </p>

              <h2
                id="company-modal-title"
                className={`mt-1 break-words text-xl font-bold sm:text-2xl ${headingClass}`}
              >
                {company.name}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close details for ${company.name}`}
            className={`shrink-0 rounded-full p-2 transition ${
              darkMode
                ? 'text-gray-300 hover:bg-[#22392D]'
                : 'text-gray-500 hover:bg-[#E8F3EC]'
            }`}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div
          className={`my-6 border-t ${
            darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]'
          }`}
        />

        {/* Info tiles */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {details.map(({ label, value, icon: Icon, copyable, highlight }) => (
            <div key={label} className={`rounded-xl border p-4 ${tileClass}`}>
              <p
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${mutedTextClass}`}
              >
                <Icon size={13} aria-hidden="true" className="text-[#78A98A]" />
                {label}
              </p>

              <div className="mt-1.5 flex min-w-0 flex-wrap items-center justify-between gap-2">
                <p
                  className={`min-w-0 break-all text-sm font-semibold ${
                    highlight ? headingClass : bodyTextClass
                  } ${copyable ? 'font-mono' : ''}`}
                >
                  {value || 'Not available'}
                </p>

                {copyable && value && (
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    aria-label={
                      copied
                        ? 'CIN or LLPIN copied to clipboard'
                        : `Copy CIN or LLPIN ${value}`
                    }
                    title={copied ? 'Copied!' : 'Copy CIN / LLPIN'}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                      darkMode
                        ? 'border-[#365744] text-gray-300 hover:bg-[#22392D] hover:text-[#A7D7B5]'
                        : 'border-[#D7EADF] bg-white text-[#4B6358] hover:bg-[#E8F3EC] hover:text-[#164E3B]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Live screen-reader feedback */}
        <p role="status" aria-live="polite" className="sr-only">
          {copied ? `${company.company_number} copied to clipboard.` : ''}
        </p>

        {/* Footer actions */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(company)}
              aria-pressed={isSaved}
              aria-label={
                isSaved
                  ? `Remove ${company.name} from saved companies`
                  : `Save ${company.name} to bookmarks`
              }
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition sm:flex-1 ${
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
                <BookmarkCheck size={18} aria-hidden="true" />
              ) : (
                <Bookmark size={18} aria-hidden="true" />
              )}
              {isSaved ? 'Saved in Bookmarks' : 'Save Company'}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl bg-[#164E3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103D2E]"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetailsModal;
