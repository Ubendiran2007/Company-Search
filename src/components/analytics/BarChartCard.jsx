import { useState } from 'react';

const BarChartCard = ({
  title,
  subtitle,
  icon: Icon,
  items,
  barColor = 'bg-[#164E3B]',
  showRank = false,
  darkMode,
}) => {
  const [hoveredLabel, setHoveredLabel] = useState(null);

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const trackClass = darkMode ? 'bg-[#101C17]' : 'bg-[#E8F3EC]';

  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md ${cardClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`text-lg font-bold ${headingClass}`}>{title}</h3>

          {subtitle && (
            <p className={`mt-1 text-sm ${mutedTextClass}`}>{subtitle}</p>
          )}
        </div>

        {Icon && (
          <div
            className={`shrink-0 rounded-xl p-2.5 ${
              darkMode
                ? 'bg-[#22392D] text-[#A7D7B5]'
                : 'bg-[#E8F3EC] text-[#164E3B]'
            }`}
          >
            <Icon size={18} aria-hidden="true" />
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <p className={`mt-10 text-center text-sm ${mutedTextClass}`}>
          No records available to display.
        </p>
      ) : (
        <ul className="mt-6 space-y-4" aria-label={title}>
          {items.map((item, index) => {
            const widthPercent = (item.count / maxCount) * 100;
            const isHovered = hoveredLabel === item.label;

            return (
              <li
                key={item.label}
                onMouseEnter={() => setHoveredLabel(item.label)}
                onMouseLeave={() => setHoveredLabel(null)}
                title={`${item.label}: ${item.count.toLocaleString('en-IN')} companies (${item.percentage.toFixed(1)}%)`}
                className="group"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                  <span className={`flex min-w-0 items-center gap-2 font-medium ${bodyTextClass}`}>
                    {showRank && (
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                          index === 0
                            ? 'bg-[#D6A84F]/20 text-[#9A6F1C]'
                            : darkMode
                              ? 'bg-[#101C17] text-[#A7D7B5]'
                              : 'bg-[#E8F3EC] text-[#164E3B]'
                        } ${index === 0 && darkMode ? 'text-[#D6A84F]' : ''}`}
                      >
                        {index + 1}
                      </span>
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>

                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums transition ${
                      isHovered
                        ? darkMode
                          ? 'bg-[#22392D] text-[#A7D7B5]'
                          : 'bg-[#E8F3EC] text-[#164E3B]'
                        : mutedTextClass
                    }`}
                  >
                    {item.count.toLocaleString('en-IN')} ({item.percentage.toFixed(1)}%)
                  </span>
                </div>

                <div
                  className={`h-3 w-full overflow-hidden rounded-full ${trackClass}`}
                >
                  <div
                    role="progressbar"
                    aria-label={`${item.label} share`}
                    aria-valuenow={Math.round(item.percentage)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className={`h-full rounded-full transition-all duration-500 ${barColor} ${
                      isHovered ? 'brightness-110' : ''
                    }`}
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default BarChartCard;
