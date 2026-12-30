import { Database, Search, ShieldCheck } from 'lucide-react';

const CompanyStatistics = ({ totalCompanies, loading, darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const stats = [
    {
      icon: Database,
      value: loading ? '...' : totalCompanies.toLocaleString('en-IN'),
      label: 'Company Records',
    },
    {
      icon: Search,
      value: 'Smart Search',
      label: 'Fuzzy Name Matching',
    },
    {
      icon: ShieldCheck,
      value: 'Quick Lookup',
      label: 'CIN and LLPIN Search',
    },
  ];

  return (
    <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ icon: Icon, value, label }) => (
        <div
          key={label}
          className={`flex items-center gap-4 rounded-2xl border p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${cardClass}`}
        >
          <div className="shrink-0 rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B]">
            <Icon size={22} />
          </div>

          <div>
            <p className={`text-lg font-bold sm:text-xl ${headingClass}`}>
              {value}
            </p>
            <p className={`text-xs sm:text-sm ${mutedTextClass}`}>{label}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CompanyStatistics;
