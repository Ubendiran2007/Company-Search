import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Bookmark, Info, Search } from 'lucide-react';

const QuickNavigationGrid = ({ savedCount, darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820] hover:border-[#A7D7B5]/60'
    : 'border-[#D7EADF] bg-white hover:border-[#164E3B]/40';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-300' : 'text-[#4B6358]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const quickLinks = [
    {
      to: '/search',
      icon: Search,
      title: 'Company Search',
      description: 'Filter, sort, inspect, bookmark, and export company records.',
      accent: 'bg-[#164E3B] text-white',
    },
    {
      to: '/analytics',
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Explore status breakdowns, top states, and capital insights.',
      accent: 'bg-[#164E3B] text-white',
    },
    {
      to: '/saved',
      icon: Bookmark,
      title: 'Saved Companies',
      badge: savedCount,
      description: 'Access your bookmarked shortlist and export anytime.',
      accent: 'bg-[#D6A84F] text-[#164E3B]',
    },
    {
      to: '/about',
      icon: Info,
      title: 'About Platform',
      description: 'Review the dataset schema, architecture, and tech stack.',
      accent: 'bg-[#164E3B] text-white',
    },
  ];

  return (
    <section className="animate-fade-up animate-delay-300 mt-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={`text-2xl font-bold sm:text-3xl ${headingClass}`}>
            Quick Navigation
          </h2>
          <p className={`mt-1.5 text-sm sm:text-base ${mutedTextClass}`}>
            Jump straight into any section of CompanySearch.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {quickLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex items-center justify-between gap-4 rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 ${cardClass}`}
            >
              <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                <div
                  className={`shrink-0 rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-105 sm:p-3 ${item.accent}`}
                >
                  <Icon size={20} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className={`font-bold ${headingClass}`}>{item.title}</h3>
                    {typeof item.badge === 'number' && (
                      <span
                        className={`rounded-full bg-[#D6A84F]/20 px-2.5 py-0.5 text-xs font-semibold ${
                          darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className={`mt-1 text-sm leading-6 ${bodyTextClass}`}>
                    {item.description}
                  </p>
                </div>
              </div>

              <ArrowRight
                size={19}
                className={`shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${headingClass}`}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default QuickNavigationGrid;
