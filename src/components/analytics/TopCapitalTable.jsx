import { Eye, IndianRupee } from 'lucide-react';
import { formatCapital } from '../../utils/formatters';

const getStatusPillClass = (status, darkMode) => {
  const normalized = (status || '').toLowerCase();

  if (normalized === 'active') {
    return darkMode
      ? 'bg-[#22392D] text-[#A7D7B5]'
      : 'bg-[#E8F3EC] text-[#164E3B]';
  }

  if (normalized.includes('strike') || normalized.includes('inactive')) {
    return darkMode
      ? 'bg-[#D6A84F]/20 text-[#D6A84F]'
      : 'bg-[#D6A84F]/15 text-[#8A6114]';
  }

  return darkMode
    ? 'bg-[#101C17] text-gray-300'
    : 'bg-[#F7FAF8] text-[#4B6358]';
};

const TopCapitalTable = ({ companies, onViewDetails, darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const dividerClass = darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]';

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm transition-shadow duration-200 hover:shadow-md ${cardClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`text-lg font-bold ${headingClass}`}>
            Paid-up Capital Analysis — Top 5 Companies
          </h3>

          <p className={`mt-1 text-sm ${mutedTextClass}`}>
            Highest capitalized entities in the dataset with formatted INR values
          </p>
        </div>

        <div
          className={`shrink-0 rounded-xl p-2.5 ${
            darkMode
              ? 'bg-[#22392D] text-[#A7D7B5]'
              : 'bg-[#E8F3EC] text-[#164E3B]'
          }`}
        >
          <IndianRupee size={18} aria-hidden="true" />
        </div>
      </div>

      {companies.length === 0 ? (
        <p className={`mt-8 text-center text-sm ${mutedTextClass}`}>
          No capitalized company records available.
        </p>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">
              Top 5 companies ranked by paid-up capital
            </caption>
            <thead>
              <tr
                className={`border-b text-xs uppercase tracking-wider ${dividerClass} ${mutedTextClass}`}
              >
                <th scope="col" className="py-3 pr-3 font-semibold">Rank</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Company</th>
                <th scope="col" className="py-3 pr-4 font-semibold">State</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Paid-up Capital</th>
                <th scope="col" className="py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {companies.map((company, index) => (
                <tr
                  key={company.company_number}
                  className={`border-b transition last:border-0 ${dividerClass} ${
                    darkMode ? 'hover:bg-[#22392D]/40' : 'hover:bg-[#F7FAF8]'
                  }`}
                >
                  <td className="py-3.5 pr-3">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                        index === 0
                          ? darkMode
                            ? 'bg-[#D6A84F]/20 text-[#D6A84F]'
                            : 'bg-[#D6A84F]/20 text-[#9A6F1C]'
                          : darkMode
                            ? 'bg-[#101C17] text-[#A7D7B5]'
                            : 'bg-[#E8F3EC] text-[#164E3B]'
                      }`}
                    >
                      #{index + 1}
                    </span>
                  </td>

                  <td className="py-3.5 pr-4">
                    <p className={`font-semibold ${bodyTextClass}`}>
                      {company.name}
                    </p>
                    <p className={`font-mono text-xs ${mutedTextClass}`}>
                      {company.company_number}
                    </p>
                  </td>

                  <td className={`py-3.5 pr-4 ${bodyTextClass}`}>
                    {company.state || 'N/A'}
                  </td>

                  <td className="py-3.5 pr-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusPillClass(
                        company.status,
                        darkMode
                      )}`}
                    >
                      {company.status || 'N/A'}
                    </span>
                  </td>

                  <td
                    className={`py-3.5 pr-4 font-bold tabular-nums ${headingClass}`}
                  >
                    {formatCapital(company.paid_up_capital_inr)}
                  </td>

                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onViewDetails(company)}
                      aria-label={`View full details for ${company.name}`}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                        darkMode
                          ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                          : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
                      }`}
                    >
                      <Eye size={14} aria-hidden="true" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TopCapitalTable;
