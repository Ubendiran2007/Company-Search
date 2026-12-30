# CompanySearch — Indian Company Directory

A client-side multi-page React Single Page Application (SPA) for searching, filtering, analyzing, bookmarking, and exporting Indian company and LLP records directly in the browser—built with a clean **Single Responsibility Principle (SRP)** architecture and zero backend required.

---

## Features

- **Smart Company Search:** Search by current company name, previous company name, or exact CIN/LLPIN with weighted **Fuse.js** fuzzy matching, autocomplete suggestions, keyboard navigation (`↑`/`↓`, `Enter`, `Esc`), and recent searches.
- **Combined Filtering & Sorting:** Filter by Indian state and company status with active removable filter chips and seven sorting options (relevance, name A–Z/Z–A, incorporation date newest/oldest, paid-up capital high/low).
- **Analytics Dashboard:** Live KPI cards (total, active, inactive, states, total paid-up capital), interactive SVG status distribution donut chart, incorporation trends by decade, top 8 states horizontal bar chart, and top 5 companies by paid-up capital table.
- **Saved Companies:** Bookmark companies from Search or Analytics into a persistent `localStorage` shortlist with duplicate prevention, cross-tab synchronization, in-list search/sorting, and two-step clear confirmation.
- **On-Demand Exports:** Export filtered search results or bookmarked shortlists to UTF-8 CSV (**PapaParse**) or landscape A4 PDF reports (**jsPDF** + **jspdf-autotable**, lazy-loaded on click).
- **Responsive & Accessible UI:** Designed for desktop, tablet, and mobile viewports with dark/light theme persistence, skip navigation link, modal focus trapping and restoration, ARIA live announcements, and `prefers-reduced-motion` support.
- **Fault Isolation:** Route-level `ErrorBoundary`, retryable CSV error states, and shimmer loading skeletons for both cards and analytics views.

---

## Technology Stack

Verified from `package.json`:

| Package | Version | Purpose |
| --- | --- | --- |
| React (`react`, `react-dom`) | `^19.3.1` | Component UI and hooks (JSX) |
| Vite (`vite`) | `^8.4.5` | Dev server and production bundling with code splitting |
| React Router DOM (`react-router-dom`) | `^7.18.8` | Client-side multi-page SPA routing |
| Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`) | `^4.3.5` | Utility-first styling system |
| PapaParse (`papaparse`) | `^5.7.2` | CSV dataset parsing and CSV export |
| Fuse.js (`fuse.js`) | `^7.5.0` | Weighted fuzzy search with typo tolerance |
| lucide-react (`lucide-react`) | `^1.96.0` | SVG icons |
| jsPDF (`jspdf`) | `^4.2.1` | Lazy-loaded PDF report generation |
| jspdf-autotable (`jspdf-autotable`) | `^5.0.9` | Structured tables in exported PDFs |
| Oxlint (`oxlint`) | `^1.98.0` | Fast static linting |

---

## Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Landing page, hero quick-search CTA, live stats, features, quick navigation |
| `/search` | Company Search | Full search, autocomplete, recent searches, filters, sorting, pagination, exports (`?q=` supported) |
| `/analytics` | Analytics Dashboard | Live KPI cards, SVG charts, and top 5 paid-up capital table |
| `/saved` | Saved Companies | Bookmarked shortlist with search, sorting, exports, and empty state |
| `/about` | About | Project overview, features, 5-step workflow, dataset schema, tech stack |
| `*` | Not Found | Custom 404 page with navigation back to Home and Search |

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Lint
```bash
npm run lint
```

### Production Build & Local Preview
```bash
npm run build
npm run preview
```

---

## Deployment Notes (SPA Routing Fallback)

Because CompanySearch uses client-side routing (`BrowserRouter`), static hosts must rewrite unknown paths (such as `/search`, `/analytics`, `/saved`, `/about`) to `/index.html`:

- **Netlify / Cloudflare Pages:** Already configured via [`public/_redirects`](public/_redirects) (`/* /index.html 200`).
- **Vercel:** Add a `vercel.json` rewrite rule routing `"/(.*)"` to `"/index.html"`.
- **Nginx:** Use `try_files $uri $uri/ /index.html;`.
- **Output Directory:** `dist/`

If you deploy to a confirmed production domain, consider adding a `<link rel="canonical" ...>` tag and `og:url` inside `index.html`.

---

## Project Structure

```text
company-search/
├── public/
│   ├── _redirects
│   ├── companies.csv
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── analytics/    # MetricCard, BarChartCard, StatusDonutChart, TopCapitalTable
│   │   ├── common/       # EmptyState, ErrorBoundary, ErrorState, LoadingSkeleton, PageLoader, Pagination, ThemeToggle
│   │   ├── company/      # CompanyCard, CompanyDetailsModal, CompanyList, CompanyStatistics
│   │   ├── export/       # ExportButtons
│   │   ├── home/         # HeroSection, FeatureHighlights, QuickNavigationGrid
│   │   ├── layout/       # Navbar, Footer
│   │   └── search/       # SearchBar, SearchSuggestions, RecentSearches, SearchFilters
│   ├── hooks/            # useCompanies, useCompanySearch, useFilters, usePagination, useRecentSearches, useSavedCompanies, useTheme
│   ├── pages/            # HomePage, SearchPage, AnalyticsPage, SavedPage, AboutPage, NotFoundPage
│   ├── utils/            # analytics, csvParser, exportToCSV, exportToPDF, formatters, searchCompanies
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Screenshots

Screenshots are not yet included in this repository. Recommended captures to add under `docs/screenshots/`:
- Home Page (Light & Dark themes)
- Company Search with active filters and autocomplete
- Analytics Dashboard
- Saved Companies shortlist

---

## Known Limitations

- Data is read statically from `public/companies.csv` (600 sample records); there is no live MCA API or backend database.
- Saved companies and theme preferences are stored in browser `localStorage` and are local to the user's device/browser.
- Recent search history is kept in memory for the current session.
- Automated unit/E2E browser tests are not configured in this repository.
