import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';

const ErrorState = ({
  title = 'Unable to load company records',
  message = 'Something went wrong while loading the dataset. Please try again.',
  onRetry,
  retryLabel = 'Try Again',
  actionTo,
  actionLabel,
  darkMode,
}) => {
  const cardClass = darkMode
    ? 'border-red-500/30 bg-[#172820]'
    : 'border-red-200 bg-white';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-300' : 'text-[#5A7065]';

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`rounded-2xl border p-8 text-center shadow-sm sm:p-10 ${cardClass}`}
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6A84F]/15 text-[#D6A84F]">
        <AlertTriangle size={28} aria-hidden="true" />
      </div>

      <h3 className={`text-xl font-bold ${headingClass}`}>{title}</h3>

      <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${mutedTextClass}`}>
        {message}
      </p>

      {(onRetry || (actionTo && actionLabel)) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#103D2E]"
            >
              <RotateCcw size={16} aria-hidden="true" />
              {retryLabel}
            </button>
          )}

          {actionTo && actionLabel && (
            <Link
              to={actionTo}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                darkMode
                  ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                  : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
              }`}
            >
              {actionLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default ErrorState;
