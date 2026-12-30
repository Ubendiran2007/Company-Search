import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BarChart3, Search, Sparkles, X } from 'lucide-react';

const HeroSection = ({ totalCompanies, sampleQueries, loading, darkMode }) => {
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');

  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-300' : 'text-[#4B6358]';
  const surfaceClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white placeholder:text-gray-400'
    : 'border-[#D7EADF] bg-[#F7FAF8] text-[#19352A] placeholder:text-[#718078]';

  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const handleChipClick = (query) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section
      className={`animate-fade-up relative overflow-hidden rounded-3xl border px-5 py-12 shadow-sm sm:px-10 sm:py-16 lg:px-14 lg:py-20 ${surfaceClass}`}
    >
      {/* Subtle SaaS dot grid & radial accents */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          darkMode ? 'hero-grid-dark' : 'hero-grid-light'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7D7B5]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#D6A84F]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Status badge */}
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide sm:text-sm ${
            darkMode
              ? 'border-[#365744] bg-[#101C17]/80 text-[#A7D7B5]'
              : 'border-[#A7D7B5]/70 bg-[#E8F3EC] text-[#164E3B]'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-[#D6A84F]" />
          <Sparkles size={14} className="text-[#D6A84F]" />
          India&apos;s Company Intelligence Platform
        </span>

        {/* Headline */}
        <h1
          className={`mt-6 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl ${headingClass}`}
        >
          Discover Indian Companies{' '}
          <span className="block text-[#78A98A]">With Clarity &amp; Speed</span>
        </h1>

        {/* Supporting copy */}
        <p
          className={`mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${mutedTextClass}`}
        >
          Search{' '}
          <strong className={headingClass}>
            {loading ? 'hundreds of' : totalCompanies.toLocaleString('en-IN')}
          </strong>{' '}
          registered company and LLP records by current name, previous name,
          CIN, or LLPIN—backed by fuzzy matching, smart filters, visual
          analytics, bookmarks, and instant exports.
        </p>

        {/* Prominent search CTA */}
        <form
          onSubmit={handleQuickSearch}
          className={`mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border p-2.5 shadow-md transition-shadow duration-300 focus-within:shadow-lg sm:flex-row ${
            darkMode
              ? 'border-[#365744] bg-[#101C17]/95'
              : 'border-[#D7EADF] bg-white'
          }`}
        >
          <div className="relative flex-1">
            <Search
              size={19}
              aria-hidden="true"
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${headingClass}`}
            />

            <input
              type="text"
              value={quickQuery}
              onChange={(event) => setQuickQuery(event.target.value)}
              aria-label="Quick company search"
              placeholder="Search company name, previous name, CIN or LLPIN..."
              className={`w-full rounded-xl border py-3.5 pl-11 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5] ${inputClass}`}
            />

            {quickQuery && (
              <button
                type="button"
                onClick={() => setQuickQuery('')}
                aria-label="Clear quick search"
                className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 transition ${mutedTextClass} hover:opacity-80`}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#164E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#103D2E] hover:shadow-md"
          >
            Search Companies
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
        </form>

        {/* Secondary CTA + dynamic example chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
          {sampleQueries.length > 0 && (
            <>
              <span className={mutedTextClass}>Try:</span>
              {sampleQueries.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-[#365744] bg-[#101C17] text-[#A7D7B5] hover:border-[#A7D7B5] hover:bg-[#22392D]'
                      : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B] hover:border-[#164E3B] hover:bg-[#E8F3EC]'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/analytics"
            className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
              darkMode
                ? 'border-[#365744] bg-[#101C17]/70 text-[#A7D7B5] hover:border-[#A7D7B5] hover:bg-[#22392D]'
                : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B] hover:border-[#164E3B] hover:bg-[#E8F3EC]'
            }`}
          >
            <BarChart3 size={16} />
            Explore Analytics
          </Link>

          <Link
            to="/about"
            className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 ${
              darkMode
                ? 'text-gray-300 hover:text-[#A7D7B5]'
                : 'text-[#19352A] hover:text-[#164E3B]'
            }`}
          >
            How it works
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
