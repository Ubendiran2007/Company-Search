import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/search', label: 'Search' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/saved', label: 'Saved Companies' },
  { to: '/about', label: 'About' },
];

const BUILT_WITH = [
  'React 19',
  'Vite',
  'React Router',
  'Tailwind CSS v4',
  'PapaParse',
  'Fuse.js',
  'jsPDF',
];

const CURRENT_YEAR = new Date().getFullYear();

const Footer = ({ darkMode }) => {

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const dividerClass = darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]';
  const linkClass = darkMode
    ? 'text-gray-300 transition-colors duration-200 hover:text-[#A7D7B5]'
    : 'text-[#19352A] transition-colors duration-200 hover:text-[#164E3B]';

  return (
    <footer
      className={`mt-14 border-t ${
        darkMode
          ? 'border-[#294638] bg-[#172820]'
          : 'border-[#D7EADF] bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Branding */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="rounded-xl bg-[#164E3B] p-2">
                <Building2 className="text-white" size={20} aria-hidden="true" />
              </div>
              <span className={`text-base font-bold ${headingClass}`}>
                CompanySearch
              </span>
            </Link>

            <p className={`mt-3 max-w-xs text-sm leading-6 ${mutedTextClass}`}>
              A client-side Indian company directory for searching, filtering,
              analyzing, bookmarking, and exporting corporate records directly
              in your browser.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2
              className={`text-xs font-bold uppercase tracking-wider ${headingClass}`}
            >
              Quick Navigation
            </h2>

            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1 lg:grid-cols-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Actual tech stack */}
          <div>
            <h2
              className={`text-xs font-bold uppercase tracking-wider ${headingClass}`}
            >
              Built With
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {BUILT_WITH.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    darkMode
                      ? 'border-[#365744] bg-[#101C17] text-[#A7D7B5]'
                      : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B]'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row ${dividerClass} ${mutedTextClass}`}
        >
          <p>© {CURRENT_YEAR} CompanySearch. All rights reserved.</p>
          <p>Client-side Indian Company Directory · No backend required</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
