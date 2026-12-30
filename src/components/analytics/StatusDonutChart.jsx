import { useState } from 'react';
import { PieChart } from 'lucide-react';

const StatusDonutChart = ({ data, total, darkMode }) => {
  const [activeLabel, setActiveLabel] = useState(null);

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  const segments = data.reduce((acc, item) => {
    const previousOffset =
      acc.length > 0
        ? acc[acc.length - 1].offset + acc[acc.length - 1].length
        : 0;
    const length = total > 0 ? (item.count / total) * circumference : 0;

    return [...acc, { ...item, length, offset: previousOffset }];
  }, []);

  const activeItem = data.find((item) => item.label === activeLabel) || null;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6 ${cardClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`text-lg font-bold ${headingClass}`}>
            Company Status Distribution
          </h3>

          <p className={`mt-1 text-sm ${mutedTextClass}`}>
            Hover or focus a segment to inspect exact share
          </p>
        </div>

        <div
          className={`shrink-0 rounded-xl p-2.5 ${
            darkMode
              ? 'bg-[#22392D] text-[#A7D7B5]'
              : 'bg-[#E8F3EC] text-[#164E3B]'
          }`}
        >
          <PieChart size={18} aria-hidden="true" />
        </div>
      </div>

      {data.length === 0 || total === 0 ? (
        <p className={`mt-10 text-center text-sm ${mutedTextClass}`}>
          No status records available to chart.
        </p>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
          <div className="relative h-40 w-40 shrink-0 sm:h-48 sm:w-48">
            <svg
              viewBox="0 0 180 180"
              role="img"
              aria-label={`Status distribution donut chart for ${total} companies`}
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke={darkMode ? '#101C17' : '#E8F3EC'}
                strokeWidth="24"
              />

              {segments.map((segment) => {
                const isSelected = activeLabel === segment.label;
                const isDimmed = activeLabel && !isSelected;

                return (
                  <circle
                    key={segment.label}
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth={isSelected ? '30' : '24'}
                    strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                    strokeDashoffset={-segment.offset}
                    opacity={isDimmed ? 0.35 : 1}
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setActiveLabel(segment.label)}
                    onMouseLeave={() => setActiveLabel(null)}
                  >
                    <title>
                      {segment.label}: {segment.count} (
                      {segment.percentage.toFixed(1)}%)
                    </title>
                  </circle>
                );
              })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <span className={`text-2xl font-extrabold tabular-nums ${headingClass}`}>
                {activeItem
                  ? activeItem.count.toLocaleString('en-IN')
                  : total.toLocaleString('en-IN')}
              </span>
              <span className={`mt-0.5 text-xs font-medium ${mutedTextClass}`}>
                {activeItem
                  ? `${activeItem.label} · ${activeItem.percentage.toFixed(1)}%`
                  : 'Total Entities'}
              </span>
            </div>
          </div>

          <ul className="w-full space-y-2.5" aria-label="Status legend">
            {data.map((item) => {
              const isSelected = activeLabel === item.label;

              return (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setActiveLabel(item.label)}
                    onMouseLeave={() => setActiveLabel(null)}
                    onFocus={() => setActiveLabel(item.label)}
                    onBlur={() => setActiveLabel(null)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? darkMode
                          ? 'border-[#A7D7B5]/50 bg-[#22392D]'
                          : 'border-[#164E3B]/30 bg-[#E8F3EC]/80'
                        : darkMode
                          ? 'border-[#294638] bg-[#101C17]/60 hover:bg-[#22392D]/60'
                          : 'border-[#E8F3EC] bg-[#F7FAF8] hover:bg-[#E8F3EC]/50'
                    }`}
                  >
                    <span className={`flex items-center gap-2.5 font-medium ${bodyTextClass}`}>
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </span>

                    <span className={`shrink-0 text-xs font-semibold tabular-nums ${mutedTextClass}`}>
                      {item.count.toLocaleString('en-IN')} ({item.percentage.toFixed(1)}%)
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default StatusDonutChart;
