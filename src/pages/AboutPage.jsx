import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  Code2,
  Database,
  FileDown,
  Info,
  Layers,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { computeAnalytics } from '../utils/analytics';

const KEY_FEATURES = [
  {
    icon: Search,
    title: 'Smart Company Search',
    description:
      'Search by current name, previous name, or exact CIN/LLPIN with Fuse.js fuzzy matching, autocomplete suggestions, and recent search history.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Advanced Filters',
    description:
      'Combine state and status filters with seven sorting options, active filter chips, and one-click clear controls.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Visualize company status distribution, incorporation trends by decade, top 8 states, and top 5 companies by paid-up capital.',
  },
  {
    icon: Bookmark,
    title: 'Saved Companies',
    description:
      'Bookmark companies from Search or Analytics into a persistent local shortlist with instant search, sorting, and cross-tab sync.',
  },
  {
    icon: FileDown,
    title: 'CSV/PDF Export',
    description:
      'Export filtered search results or bookmarked shortlists to UTF-8 CSV spreadsheets or formatted landscape A4 PDF reports.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Interface',
    description:
      'Designed for desktop, tablet, and mobile viewports with dark/light theme persistence, keyboard shortcuts, and accessible semantics.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Search for a company',
    description:
      'Type a current name, previous name, CIN, or LLPIN with instant autocomplete and typo tolerance.',
  },
  {
    step: '02',
    title: 'Apply filters',
    description:
      'Narrow down results by registered state or company status, and sort by name, incorporation date, or capital.',
  },
  {
    step: '03',
    title: 'Explore company details',
    description:
      'Open any company profile modal to inspect full registration details and copy the CIN/LLPIN in one click.',
  },
  {
    step: '04',
    title: 'Save interesting companies',
    description:
      'Bookmark important entities to your personal shortlist stored safely in browser localStorage.',
  },
  {
    step: '05',
    title: 'Export company information',
    description:
      'Download filtered results or saved companies directly as CSV or PDF files for offline review.',
  },
];

const DATASET_FIELDS = [
  ['company_number', 'Unique CIN or LLPIN identifier for each entity.'],
  ['name', 'Current registered name of the company or LLP.'],
  ['old_name', 'Previous registered name, if the company was renamed.'],
  ['state', 'Registered Indian state jurisdiction.'],
  ['incorporated', 'Date of company incorporation.'],
  ['status', 'Current status such as Active, Strike Off, or Amalgamated.'],
  ['paid_up_capital_inr', 'Reported paid-up capital in Indian Rupees (INR).'],
];

const TECH_STACK = [
  { name: 'React.js', version: 'v19.3', role: 'Component UI & hooks (JSX)' },
  { name: 'Vite', version: 'v8.4', role: 'Dev server & lazy-split builds' },
  { name: 'React Router DOM', version: 'v7.18', role: 'Client-side SPA routing' },
  { name: 'Tailwind CSS', version: 'v4.3', role: 'Utility-first styling system' },
  { name: 'PapaParse', version: 'v5.7', role: 'CSV parsing & CSV export' },
  { name: 'Fuse.js', version: 'v7.5', role: 'Weighted fuzzy search engine' },
  { name: 'lucide-react', version: 'v1.96', role: 'Consistent SVG iconography' },
  { name: 'jsPDF', version: 'v4.2', role: 'On-demand PDF generation' },
  { name: 'jspdf-autotable', version: 'v5.0', role: 'Styled PDF table layouts' },
  { name: 'oxlint', version: 'v1.98', role: 'Fast static code linting' },
];

const AboutPage = ({ companies, loading, darkMode }) => {
  const analytics = useMemo(() => computeAnalytics(companies), [companies]);

  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';
  const cardHoverClass = darkMode
    ? 'hover:border-[#A7D7B5]/50'
    : 'hover:border-[#164E3B]/35';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const bodyTextClass = darkMode ? 'text-gray-200' : 'text-[#19352A]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';
  const dividerClass = darkMode ? 'border-[#294638]' : 'border-[#E8F3EC]';

  const dateSpanLabel =
    analytics.earliestYear && analytics.latestYear
      ? `${analytics.earliestYear}–${analytics.latestYear}`
      : 'All years';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* HERO SECTION */}
      <header
        className={`animate-fade-up relative overflow-hidden rounded-3xl border px-6 py-10 shadow-sm sm:px-10 sm:py-14 ${cardClass}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            darkMode ? 'hero-grid-dark' : 'hero-grid-light'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#A7D7B5]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#D6A84F]/15 blur-3xl"
        />

        <div className="relative max-w-3xl">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#D6A84F]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
            }`}
          >
            <Info size={13} aria-hidden="true" />
            About CompanySearch
          </span>

          <h1
            className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${headingClass}`}
          >
            Smart Indian Company{' '}
            <span className="text-[#78A98A]">Directory &amp; Explorer</span>
          </h1>

          <p
            className={`mt-4 text-sm leading-7 sm:text-base sm:leading-8 ${mutedTextClass}`}
          >
            CompanySearch is a fast, client-side React Single Page Application
            built for searching, filtering, analyzing, bookmarking, and
            exporting Indian company records directly in the browser—with zero
            backend or database required.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#103D2E] hover:shadow-md"
            >
              Start Searching Companies
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link
              to="/analytics"
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? 'border-[#365744] bg-[#101C17]/70 text-[#A7D7B5] hover:bg-[#22392D]'
                  : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B] hover:bg-[#E8F3EC]'
              }`}
            >
              <BarChart3 size={16} aria-hidden="true" />
              View Analytics
            </Link>
          </div>
        </div>
      </header>

      {/* PROJECT OVERVIEW */}
      <section className="animate-fade-up animate-delay-100 mt-12">
        <div className="mb-6">
          <h2 className={`text-2xl font-bold sm:text-3xl ${headingClass}`}>
            Project Overview
          </h2>
          <p className={`mt-2 max-w-3xl text-sm leading-6 sm:text-base ${mutedTextClass}`}>
            Designed to simplify corporate record lookup, CompanySearch brings
            smart search, multi-criteria filtering and sorting, live dataset
            analytics, persistent bookmarks, and instant CSV/PDF exports into
            one cohesive, maintainable architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div
            className={`rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClass} ${cardHoverClass}`}
          >
            <div className="mb-4 inline-flex rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B]">
              <Database size={22} aria-hidden="true" />
            </div>
            <h3 className={`text-lg font-bold ${headingClass}`}>Live Dataset</h3>
            <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
              Loaded from <code>/companies.csv</code> with{' '}
              <strong className={bodyTextClass}>
                {loading
                  ? '...'
                  : analytics.totalCompanies.toLocaleString('en-IN')}
              </strong>{' '}
              records across{' '}
              <strong className={bodyTextClass}>
                {loading ? '...' : analytics.stateCount}
              </strong>{' '}
              states ({loading ? '...' : dateSpanLabel}).
            </p>
          </div>

          <div
            className={`rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClass} ${cardHoverClass}`}
          >
            <div className="mb-4 inline-flex rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B]">
              <Layers size={22} aria-hidden="true" />
            </div>
            <h3 className={`text-lg font-bold ${headingClass}`}>
              SRP Architecture
            </h3>
            <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
              Data parsing, fuzzy search, formatting, analytics, and exports
              live in dedicated utilities and hooks, keeping page components
              focused strictly on UI composition.
            </p>
          </div>

          <div
            className={`rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClass} ${cardHoverClass}`}
          >
            <div className="mb-4 inline-flex rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B]">
              <ShieldCheck size={22} aria-hidden="true" />
            </div>
            <h3 className={`text-lg font-bold ${headingClass}`}>
              Privacy First
            </h3>
            <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
              Every search, filter, chart calculation, bookmark, and export runs
              locally in your browser. Theme preferences and saved companies
              persist in <code>localStorage</code>.
            </p>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="animate-fade-up animate-delay-200 mt-14">
        <div className="mb-6">
          <h2 className={`text-2xl font-bold sm:text-3xl ${headingClass}`}>
            Key Features
          </h2>
          <p className={`mt-1.5 text-sm sm:text-base ${mutedTextClass}`}>
            Core capabilities available across the CompanySearch workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_FEATURES.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className={`group rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${cardClass} ${cardHoverClass}`}
            >
              <div className="mb-4 inline-flex rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B] transition-transform duration-200 group-hover:scale-105">
                <Icon size={21} aria-hidden="true" />
              </div>

              <h3 className={`text-base font-bold ${headingClass}`}>{title}</h3>

              <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className={`animate-fade-up animate-delay-200 mt-14 rounded-3xl border p-6 shadow-sm sm:p-8 ${cardClass}`}
      >
        <div className="mb-6">
          <span
            className={`inline-block rounded-full bg-[#D6A84F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
            }`}
          >
            User Journey
          </span>
          <h2 className={`mt-3 text-2xl font-bold sm:text-3xl ${headingClass}`}>
            How It Works
          </h2>
          <p className={`mt-1.5 text-sm sm:text-base ${mutedTextClass}`}>
            Go from initial lookup to an exported shortlist in five simple
            steps.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {WORKFLOW_STEPS.map(({ step, title, description }) => (
            <li
              key={step}
              className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? 'border-[#294638] bg-[#101C17]'
                  : 'border-[#E8F3EC] bg-[#F7FAF8]'
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold ${
                  darkMode
                    ? 'bg-[#D6A84F]/20 text-[#D6A84F]'
                    : 'bg-[#164E3B] text-white'
                }`}
              >
                {step}
              </span>

              <h3 className={`mt-3 text-sm font-bold ${headingClass}`}>
                {title}
              </h3>

              <p className={`mt-1.5 text-xs leading-5 ${mutedTextClass}`}>
                {description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* DATASET SCHEMA */}
      <section
        className={`animate-fade-up animate-delay-300 mt-14 rounded-2xl border p-6 shadow-sm sm:p-8 ${cardClass}`}
      >
        <h2 className={`text-xl font-bold sm:text-2xl ${headingClass}`}>
          Dataset Schema
        </h2>
        <p className={`mt-1 text-sm ${mutedTextClass}`}>
          Columns parsed from <code>public/companies.csv</code>
        </p>

        <div className="mt-5">
          {DATASET_FIELDS.map(([field, description]) => (
            <div
              key={field}
              className={`flex flex-col gap-1 border-b py-3.5 last:border-0 sm:flex-row sm:items-center sm:gap-6 ${dividerClass}`}
            >
              <code
                className={`min-w-0 break-all text-sm font-semibold sm:w-52 sm:shrink-0 sm:break-normal ${headingClass}`}
              >
                {field}
              </code>
              <span className={`text-sm ${bodyTextClass}`}>{description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section
        className={`animate-fade-up animate-delay-300 mt-8 rounded-2xl border p-6 shadow-sm sm:p-8 ${cardClass}`}
      >
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-[#E8F3EC] p-2.5 text-[#164E3B]">
            <Code2 size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className={`text-xl font-bold sm:text-2xl ${headingClass}`}>
              Technology Stack
            </h2>
            <p className={`text-xs sm:text-sm ${mutedTextClass}`}>
              Verified packages installed in <code>package.json</code>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className={`rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? 'border-[#365744] bg-[#101C17] hover:border-[#A7D7B5]/60'
                  : 'border-[#D7EADF] bg-[#F7FAF8] hover:border-[#164E3B]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className={`text-sm font-bold ${headingClass}`}>
                  {tech.name}
                </p>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    darkMode
                      ? 'bg-[#22392D] text-[#A7D7B5]'
                      : 'bg-[#E8F3EC] text-[#164E3B]'
                  }`}
                >
                  {tech.version}
                </span>
              </div>
              <p className={`mt-1.5 text-xs ${mutedTextClass}`}>{tech.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
