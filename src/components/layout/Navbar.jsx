import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  Building2,
  Home,
  Info,
  Menu,
  Search,
  X,
} from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  {
    to: '/saved',
    label: 'Saved Companies',
    icon: Bookmark,
    showBadge: true,
  },
  { to: '/about', label: 'About', icon: Info },
];

const Navbar = ({ darkMode, onToggleTheme, savedCount = 0 }) => {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const menuButtonRef = useRef(null);
  const menuOpen = openPath === pathname;

  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () =>
    setOpenPath((current) => (current === pathname ? null : pathname));

  // Close mobile menu on Escape key and restore focus to toggle
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  const getLinkClass = ({ isActive }) => {
    const base =
      'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200';

    if (isActive) {
      return `${base} bg-[#164E3B] text-white shadow-sm`;
    }

    return darkMode
      ? `${base} text-gray-200 hover:bg-[#22392D] hover:text-[#A7D7B5]`
      : `${base} text-[#19352A] hover:bg-[#E8F3EC] hover:text-[#164E3B]`;
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        darkMode
          ? 'border-[#294638] bg-[#172820]/95'
          : 'border-[#D7EADF] bg-white/95'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3 rounded-xl"
        >
          <div className="rounded-xl bg-[#164E3B] p-2 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Building2 className="text-white" size={23} aria-hidden="true" />
          </div>

          <div>
            <p className={`text-lg font-bold leading-tight ${headingClass}`}>
              CompanySearch
            </p>
            <p className={`text-[11px] font-medium ${mutedTextClass}`}>
              Indian Company Directory
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end, showBadge }) => (
            <NavLink key={to} to={to} end={end} className={getLinkClass}>
              <Icon size={16} aria-hidden="true" className="shrink-0" />
              <span>{label}</span>
              {showBadge && savedCount > 0 && (
                <span
                  aria-label={`${savedCount} saved companies`}
                  className="rounded-full bg-[#D6A84F] px-1.5 py-0.5 text-[11px] font-bold leading-none text-[#164E3B] tabular-nums"
                >
                  {savedCount}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`rounded-xl border p-2.5 transition-all duration-200 lg:hidden ${
              darkMode
                ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & tablet navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className={`animate-fade-up border-t px-4 py-3 shadow-md lg:hidden ${
            darkMode
              ? 'border-[#294638] bg-[#172820]'
              : 'border-[#D7EADF] bg-white'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, showBadge }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={closeMenu}
                className={getLinkClass}
              >
                <Icon size={17} aria-hidden="true" className="shrink-0" />
                <span>{label}</span>
                {showBadge && savedCount > 0 && (
                  <span
                    aria-label={`${savedCount} saved companies`}
                    className="ml-auto rounded-full bg-[#D6A84F] px-2 py-0.5 text-xs font-bold text-[#164E3B] tabular-nums"
                  >
                    {savedCount}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
