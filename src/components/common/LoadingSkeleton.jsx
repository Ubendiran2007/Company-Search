const LoadingSkeleton = ({ variant = 'cards', count = 3, darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const primaryBar = darkMode ? 'skeleton-dark' : 'skeleton-light';
  const secondaryBar = darkMode ? 'skeleton-dark-muted' : 'skeleton-light-muted';
  const dividerClass = darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]';

  if (variant === 'analytics') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading analytics dashboard"
        className="space-y-8"
      >
        <span className="sr-only">Loading analytics dashboard…</span>

        {/* KPI row skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className={`rounded-2xl border p-5 shadow-sm ${cardClass}`}
            >
              <div className={`mb-3 h-10 w-10 rounded-xl ${primaryBar}`} />
              <div className={`h-7 w-24 rounded-lg ${primaryBar}`} />
              <div className={`mt-2 h-4 w-32 rounded ${secondaryBar}`} />
              <div className={`mt-1.5 h-3 w-20 rounded ${secondaryBar}`} />
            </div>
          ))}
        </div>

        {/* Chart pair skeleton */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Donut skeleton */}
          <div className={`rounded-2xl border p-6 shadow-sm ${cardClass}`}>
            <div className={`h-5 w-52 rounded-lg ${primaryBar}`} />
            <div className={`mt-2 h-3.5 w-64 rounded ${secondaryBar}`} />
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
              <div className={`h-40 w-40 shrink-0 rounded-full sm:h-44 sm:w-44 ${primaryBar}`} />
              <div className="w-full space-y-3">
                {[1, 2, 3].map((row) => (
                  <div key={row} className={`h-10 w-full rounded-xl ${secondaryBar}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Bar chart skeleton */}
          <div className={`rounded-2xl border p-6 shadow-sm ${cardClass}`}>
            <div className={`h-5 w-52 rounded-lg ${primaryBar}`} />
            <div className={`mt-2 h-3.5 w-60 rounded ${secondaryBar}`} />
            <div className="mt-6 space-y-4">
              {['w-full', 'w-4/5', 'w-3/5', 'w-2/3', 'w-1/2'].map((width, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <div className={`h-3.5 w-20 rounded ${secondaryBar}`} />
                    <div className={`h-3.5 w-14 rounded ${secondaryBar}`} />
                  </div>
                  <div className={`h-3 rounded-full ${width} ${primaryBar}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* States & table skeletons */}
        <div className={`rounded-2xl border p-6 shadow-sm ${cardClass}`}>
          <div className={`h-5 w-60 rounded-lg ${primaryBar}`} />
          <div className="mt-5 space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className={`h-10 w-full rounded-xl ${secondaryBar}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading companies"
      className="space-y-4"
    >
      <span className="sr-only">Loading company records…</span>

      {Array.from({ length: count }, (_, index) => index + 1).map((item) => (
        <div
          key={item}
          className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${cardClass}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex w-full items-start gap-3.5">
              <div
                className={`hidden h-10 w-10 shrink-0 rounded-xl sm:block ${primaryBar}`}
              />
              <div className="w-full space-y-2.5">
                <div className={`h-5 w-2/3 rounded-lg ${primaryBar}`} />
                <div className={`h-3.5 w-1/3 rounded-lg ${secondaryBar}`} />
              </div>
            </div>

            <div className={`h-7 w-24 shrink-0 rounded-full ${primaryBar}`} />
          </div>

          <div className={`my-5 border-t ${dividerClass}`} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((detail) => (
              <div key={detail} className="space-y-2">
                <div className={`h-3 w-20 rounded ${secondaryBar}`} />
                <div className={`h-4 w-32 rounded ${primaryBar}`} />
              </div>
            ))}
          </div>

          <div className={`mt-5 flex gap-2.5 border-t pt-4 ${dividerClass}`}>
            <div className={`h-10 w-40 rounded-xl ${primaryBar}`} />
            <div className={`h-10 w-24 rounded-xl ${secondaryBar}`} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
