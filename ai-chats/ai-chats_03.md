# Create Company Search Website (2)

**Conversation ID:** `6b336e5d-fd84-83ee-9642-4e992e7b293a`

**Source:** `conversations-016.json`

---

## Assistant

Let's move to **Step 23 — Add Professional Loading Skeletons**.

Instead of showing only “Loading company records...”, we'll display animated placeholder cards while the CSV loads.

### 23.1 — Find the loading section

Open `src/App.jsx`.

Find this existing code:

```jsx
{loading && (
  <div className="rounded-xl bg-white p-10 text-center">
    <p className="font-medium text-[#164E3B]">
      Loading company records...
    </p>
  </div>
)}
```

### 23.2 — Replace it with this

```jsx
{loading && (
  <div className="space-y-5">
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="animate-pulse rounded-2xl border border-[#D7EADF] bg-white p-6"
      >
        {/* Company name placeholder */}
        <div className="flex items-start justify-between gap-4">
          <div className="w-full space-y-3">
            <div className="h-5 w-2/3 rounded bg-[#E8F3EC]" />
            <div className="h-3 w-1/3 rounded bg-gray-100" />
          </div>

          <div className="h-7 w-24 rounded-full bg-[#E8F3EC]" />
        </div>

        <div className="my-6 border-t border-[#D7EADF]" />

        {/* Company details placeholders */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4].map((detail) => (
            <div key={detail} className="space-y-3">
              <div className="h-3 w-24 rounded bg-gray-100" />
              <div className="h-4 w-36 rounded bg-[#E8F3EC]" />
            </div>
          ))}
        </div>

        <div className="mt-6 h-9 w-36 rounded-lg bg-[#E8F3EC]" />
      </div>
    ))}
  </div>
)}
```

### 23.3 — Test it

1. Save `App.jsx`.
2. Refresh your browser.
3. If CSV loading takes long enough, you'll see three animated placeholder company cards.
4. Once the CSV loads, the skeletons disappear and the actual content appears.

<badge color="success">Step 23 complete</badge>

**Next: Step 24 — Add Search Suggestions (Autocomplete)** so users can see matching company names while typing.

---

## User

next

---

## Assistant

Let's move to **Step 24 — Add Search Autocomplete Suggestions**.

When users type a company name, they will see matching company suggestions below the search box. They can click a suggestion to select it.

### 24.1 — Add suggestion logic

Open `src/App.jsx`.

Find your search-related state declarations and add:

```javascript
const [showSuggestions, setShowSuggestions] = useState(false);
```

Below your `matchingCompanies` declaration, add:

```javascript
const suggestions = search.trim().length >= 2
  ? searchCompanies(companies, search)
      .slice(0, 5)
  : [];
```

### 24.2 — Update the search input

Find your search input and update its `onChange`:

```jsx
onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
  setShowSuggestions(true);
}}
```

Add this property to the same input:

```jsx
onFocus={() => setShowSuggestions(true)}
```

### 24.3 — Display suggestions below the search box

Immediately after the search input's outer `div`, add:

```jsx
{showSuggestions && suggestions.length > 0 && (
  <div className="relative z-20">
    <div className="absolute mt-2 w-full overflow-hidden rounded-xl border border-[#D7EADF] bg-white shadow-lg">

      {suggestions.map((company) => (
        <button
          key={company.company_number}
          type="button"
          onClick={() => {
            setSearch(company.name);
            setShowSuggestions(false);
            setCurrentPage(1);
          }}
          className="flex w-full flex-col gap-1 border-b border-[#E8F3EC] px-4 py-3 text-left transition last:border-0 hover:bg-[#F7FAF8]"
        >
          <span className="font-medium text-[#164E3B]">
            {company.name}
          </span>

          <span className="text-xs text-gray-500">
            {company.company_number}
          </span>
        </button>
      ))}

    </div>
  </div>
)}
```

### 24.4 — Close suggestions when clicking elsewhere

Add this to your search input's existing `onKeyDown` handler:

```jsx
if (e.key === 'Escape') {
  setSearch('');
  setCurrentPage(1);
  setShowSuggestions(false);
}
```

Also, in the suggestion selection code, we already close the dropdown using `setShowSuggestions(false)`.

### 24.5 — Test it

1. Type at least two letters of a company name.
2. Check whether up to five suggestions appear.
3. Click a suggestion.
4. Confirm that the selected company appears in your search results.
5. Try searching using a previous company name.

<badge color="success">Step 24 complete</badge>

**Next: Step 25 — Add Recent Searches**, allowing users to quickly reuse their previous searches during the current session.

---

## User

nexr

---

## Assistant

Let's move to **Step 25 — Add Recent Searches**.

We'll show the last five searches so users can quickly search for a company again.

### 25.1 — Add recent searches state

Open `src/App.jsx`.

Below your existing state declarations, add:

```javascript
const [recentSearches, setRecentSearches] = useState([]);
```

### 25.2 — Create a search handler

Inside your `App()` function, add:

```javascript
const handleSearch = (value) => {
  setSearch(value);
  setCurrentPage(1);
  setShowSuggestions(false);

  const trimmedValue = value.trim();

  if (trimmedValue) {
    setRecentSearches((previous) => [
      trimmedValue,
      ...previous.filter(
        (item) => item.toLowerCase() !== trimmedValue.toLowerCase()
      ),
    ].slice(0, 5));
  }
};
```

### 25.3 — Add recent searches UI

Immediately below your search input and autocomplete suggestions, add:

```jsx
{recentSearches.length > 0 && (
  <div className="mt-5">
    <div className="mb-3 flex items-center justify-between">
      <p className="text-sm font-semibold text-[#164E3B]">
        Recent Searches
      </p>

      <button
        type="button"
        onClick={() => setRecentSearches([])}
        className="text-xs font-medium text-gray-500 hover:text-[#164E3B]"
      >
        Clear History
      </button>
    </div>

    <div className="flex flex-wrap gap-2">
      {recentSearches.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => handleSearch(item)}
          className="rounded-full border border-[#D7EADF] bg-[#F7FAF8] px-4 py-2 text-xs text-[#164E3B] transition hover:bg-[#E8F3EC]"
        >
          {item}
        </button>
      ))}
    </div>
  </div>
)}
```

### 25.4 — Connect the handler

In your search input, replace:

```jsx
setSearch(e.target.value);
```

with:

```jsx
setSearch(e.target.value);
setCurrentPage(1);
setShowSuggestions(true);
```

Keep this for normal typing. **Do not call `handleSearch` on every keystroke**; it should only record completed searches.

In the autocomplete suggestion's `onClick`, replace the existing search update with:

```jsx
onClick={() => handleSearch(company.name)}
```

For Enter key handling, use:

```jsx
if (e.key === 'Enter') {
  handleSearch(search);
  e.target.blur();
}
```

### 25.5 — Test it

- Search for a company and press Enter.
- Search for another company.
- Check that both appear under Recent Searches.
- Click an earlier search to reuse it.
- Click Clear History to remove the list.

<badge color="success">Step 25 complete</badge>

Recent searches are currently kept in React state, so they reset when the page is refreshed.

**Next: Step 26 — Add a Dark Mode Toggle** while preserving your white and green brand theme.

---

## User

next

---

## Assistant

Let's move to **Step 26 — Add Dark Mode**.

We'll add a theme toggle in the navbar so users can switch between your existing white-and-green theme and a dark theme.

### 26.1 — Add dark mode state

Open `src/App.jsx`.

Below your existing state declarations, add:

```javascript
const [darkMode, setDarkMode] = useState(false);
```

### 26.2 — Add the toggle button to the navbar

At the top of `App.jsx`, update your Lucide imports to include `Moon` and `Sun`:

```javascript
import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
  Moon,
  Sun,
} from 'lucide-react';
```

Inside your navbar, find:

```jsx
<span className="hidden text-sm font-medium text-[#164E3B] sm:block">
  Smart Company Lookup
</span>
```

Replace it with:

```jsx
<div className="flex items-center gap-4">
  <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
    Smart Company Lookup
  </span>

  <button
    type="button"
    onClick={() => setDarkMode(!darkMode)}
    aria-label="Toggle dark mode"
    className="rounded-xl border border-[#D7EADF] p-2.5 text-[#164E3B] transition hover:bg-[#E8F3EC]"
  >
    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
  </button>
</div>
```

### 26.3 — Apply dark mode to the main background

Find your outermost container:

```jsx
<div className="min-h-screen bg-[#F7FAF8]">
```

Replace it with:

```jsx
<div className={`min-h-screen transition-colors duration-300 ${
  darkMode ? 'bg-[#101C17] text-white' : 'bg-[#F7FAF8] text-[#19352A]'
}`}>
```

### 26.4 — Test the toggle

Save the file and click the Moon icon.

The page background should change to dark green-black. Click the Sun icon to return to light mode.

**Important:** This first step changes the main page background and adds the toggle. The individual white cards and text colors still need dark-mode styles.

<badge color="success">Step 26.1 complete</badge>

Next, we'll update the navbar, search box, cards, filters, and modal so the entire website changes consistently.

---

## User

next

---

## Assistant

Let's continue with **Step 26.2 — Apply Dark Mode to All Website Sections**.

Currently, only the main background changes. We'll now make the navbar, search section, statistics, company cards and footer adapt to dark mode.

### 26.2.1 — Navbar

Find:

```jsx
<nav className="border-b border-[#D7EADF] bg-white">
```

Replace with:

```jsx
<nav className={`border-b ${
  darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}>
```

### 26.2.2 — Search section

Find:

```jsx
<section className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-8">
```

Replace with:

```jsx
<section className={`rounded-2xl border p-5 shadow-sm sm:p-8 ${
  darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}>
```

### 26.2.3 — Search input

Find your search input's `className` and replace it with:

```jsx
className={`w-full rounded-xl border py-4 pl-12 pr-12 text-sm outline-none transition sm:text-base ${
  darkMode
    ? 'border-[#365744] bg-[#101C17] text-white placeholder:text-gray-400 focus:border-[#A7D7B5]'
    : 'border-[#D7EADF] bg-white text-[#19352A] placeholder:text-gray-400 focus:border-[#164E3B]'
}`}
```

### 26.2.4 — Statistics cards

Find the three statistics card containers. Each currently has:

```jsx
className="rounded-xl border border-[#D7EADF] bg-white p-5"
```

Replace each with:

```jsx
className={`rounded-xl border p-5 ${
  darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}
```

### 26.2.5 — Company result cards

Find:

```jsx
className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
```

Replace with:

```jsx
className={`rounded-2xl border p-5 shadow-sm transition hover:shadow-md sm:p-6 ${
  darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}
```

### 26.2.6 — Footer

Find:

```jsx
<footer className="mt-12 border-t border-[#D7EADF] bg-white">
```

Replace with:

```jsx
<footer className={`mt-12 border-t ${
  darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}>
```

### 26.2.7 — Test

1. Save `App.jsx`.
2. Click the Moon icon.
3. Check the navbar, search area, statistics, company cards and footer.
4. Click the Sun icon to return to light mode.

**Note:** Some headings, labels and modal elements may still have light-theme text colors. We'll update those next.

<badge color="success">Step 26.2 complete</badge>

**Next: Step 26.3 — Fix Dark Mode Text Colors, Filters and Dropdowns.**

---

## User

next

---

## Assistant

Let's continue with **Step 26.3 — Fix Dark Mode Text Colors, Filters and Dropdowns**.

We'll make sure text remains readable when users switch to dark mode.

### 26.3.1 — Search and section headings

Find your main search heading:

```jsx
<h3 className="text-lg font-semibold text-[#164E3B]">
  Search Company Details
</h3>
```

Replace with:

```jsx
<h3 className={`text-lg font-semibold ${
  darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]'
}`}>
  Search Company Details
</h3>
```

Apply the same conditional color pattern to these headings:
- Search Results
- Company names
- Statistics headings
- Modal headings

Use:

```jsx
darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]'
```

### 26.3.2 — State and Status dropdowns

Find the State dropdown's `className` and replace it with:

```jsx
className={`w-full rounded-xl border p-3 text-sm outline-none ${
  darkMode
    ? 'border-[#365744] bg-[#101C17] text-white'
    : 'border-[#D7EADF] bg-white text-[#19352A]'
}`}
```

Do the same for the Status dropdown.

### 26.3.3 — Company details text

Find the company details text class:

```jsx
className="mt-1 font-medium text-[#19352A]"
```

Replace with:

```jsx
className={`mt-1 font-medium ${
  darkMode ? 'text-gray-200' : 'text-[#19352A]'
}`}
```

For smaller descriptive labels, use:

```jsx
className={darkMode ? 'text-gray-400' : 'text-gray-500'}
```

### 26.3.4 — Autocomplete suggestions

Find the autocomplete suggestions container:

```jsx
<div className="absolute mt-2 w-full overflow-hidden rounded-xl border border-[#D7EADF] bg-white shadow-lg">
```

Replace with:

```jsx
<div className={`absolute mt-2 w-full overflow-hidden rounded-xl border shadow-lg ${
  darkMode
    ? 'border-[#365744] bg-[#172820]'
    : 'border-[#D7EADF] bg-white'
}`}>
```

For suggestion buttons, use:

```jsx
className={`flex w-full flex-col gap-1 border-b px-4 py-3 text-left transition ${
  darkMode
    ? 'border-[#294638] hover:bg-[#22392D]'
    : 'border-[#E8F3EC] hover:bg-[#F7FAF8]'
}`}
```

### 26.3.5 — Test

- Click Moon: check that headings and dropdown text are readable.
- Open State and Status dropdowns.
- Type a company name and check autocomplete.
- Click Sun and verify that the original theme returns.

<badge color="success">Step 26.3 complete</badge>

**Next: Step 26.4 — Make Dark Mode Work in the Company Details Modal and Save the Theme Preference.**

---

## User

next

---

## Assistant

Let's continue with **Step 26.4 — Dark Mode for the Details Modal + Remember Theme Preference**.

We'll make the company details popup support dark mode and keep the selected theme even after refreshing the website.

### 26.4.1 — Update the modal background

In `src/App.jsx`, find your modal's inner container:

```jsx
<div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8">
```

Replace it with:

```jsx
<div className={`max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-xl sm:p-8 ${
  darkMode
    ? 'border border-[#365744] bg-[#172820] text-white'
    : 'bg-white text-[#19352A]'
}`}>
```

### 26.4.2 — Update modal text

For the company name heading, use:

```jsx
className={`mt-2 text-xl font-bold ${
  darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]'
}`}
```

For modal detail values, use:

```jsx
className={`mt-1 font-medium ${
  darkMode ? 'text-gray-200' : 'text-[#19352A]'
}`}
```

For modal labels, use:

```jsx
className={darkMode ? 'text-gray-400' : 'text-gray-500'}
```

### 26.4.3 — Remember the theme after refresh

Find:

```jsx
const [darkMode, setDarkMode] = useState(false);
```

Replace with:

```jsx
const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem('company-search-theme') === 'dark';
});
```

Then add this import at the top:

```jsx
import { useEffect, useState } from 'react';
```

If you currently import only `useState`, replace that import rather than adding a duplicate.

Inside `App()`, add:

```jsx
useEffect(() => {
  localStorage.setItem(
    'company-search-theme',
    darkMode ? 'dark' : 'light'
  );
}, [darkMode]);
```

### 26.4.4 — Test

1. Switch to dark mode.
2. Open a company's **View Full Details** modal.
3. Confirm that the modal is dark and its text is readable.
4. Refresh the browser.
5. Confirm that dark mode remains selected.
6. Switch back to light mode and refresh again.

<badge color="success">Step 26 complete</badge>

**Next: Step 27 — Add Export Search Results to CSV**, allowing users to download their filtered company results as a CSV file.

---

## User

next

---

## Assistant

Let's move to **Step 27 — Export Search Results to CSV**.

We'll add a download button so users can export their filtered company records and open them in Excel.

### 27.1 — Import PapaParse

Open `src/App.jsx`.

At the top, add:

```javascript
import Papa from 'papaparse';
```

### 27.2 — Create the export function

Inside `App()`, add this function:

```javascript
const exportToCSV = () => {
  if (sortedCompanies.length === 0) {
    alert('No company records available to export.');
    return;
  }

  const exportData = sortedCompanies.map((company) => ({
    'Company Name': company.name,
    'CIN / LLPIN': company.company_number,
    'Previous Name': company.old_name,
    'State': company.state,
    'Incorporation Date': company.incorporated,
    'Status': company.status,
    'Paid-up Capital (INR)': company.paid_up_capital_inr,
  }));

  const csv = Papa.unparse(exportData);

  const blob = new Blob(
    ['\uFEFF' + csv],
    { type: 'text/csv;charset=utf-8;' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'company-search-results.csv';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
```

**Important:** This exports all matching filtered and sorted records, not just the current pagination page.

### 27.3 — Add the Export button

Find your Search Results heading section. You should have something similar to:

```jsx
<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
```

Inside this section, locate the sorting dropdown from Step 22.

Add this button beside the sorting dropdown:

```jsx
<button
  type="button"
  onClick={exportToCSV}
  disabled={sortedCompanies.length === 0}
  className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E] disabled:cursor-not-allowed disabled:opacity-50"
>
  <Download size={17} />
  Export CSV
</button>
```

### 27.4 — Import the Download icon

Add `Download` to your existing `lucide-react` imports:

```javascript
import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
  Moon,
  Sun,
  Download,
} from 'lucide-react';
```

### 27.5 — Test the feature

1. Search for a company.
2. Apply a state or status filter.
3. Click **Export CSV**.
4. Open the downloaded CSV file in Excel.
5. Check that the exported records match your filtered results.

<badge color="success">Step 27 complete</badge>

**Next: Step 28 — Add Export to PDF**, allowing users to download company information in a professional PDF format.

---

## User

next

---

## Assistant

Let's move to **Step 28 — Export Company Results to PDF**.

We'll add a PDF download option alongside your existing CSV export. The PDF will contain your filtered company records in a professional table.

### 28.1 — Install PDF libraries

Open your VS Code terminal inside the `company-search` project and run:

```bash
npm install jspdf jspdf-autotable
```

Wait until installation finishes.

### 28.2 — Add imports

Open `src/App.jsx`.

Add these imports:

```javascript
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
```

Also add `FileText` to your existing `lucide-react` imports.

### 28.3 — Create the PDF export function

Inside your `App()` function, below your `exportToCSV` function, add:

```javascript
const exportToPDF = () => {
  if (sortedCompanies.length === 0) {
    alert('No company records available to export.');
    return;
  }

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  // PDF heading
  doc.setFontSize(18);
  doc.setTextColor(22, 78, 59);
  doc.text('CompanySearch - Indian Company Directory', 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(
    `Total Records: ${sortedCompanies.length}`,
    14,
    26
  );

  // Company data
  const tableRows = sortedCompanies.map((company) => [
    company.name || 'N/A',
    company.company_number || 'N/A',
    company.old_name || 'N/A',
    company.state || 'N/A',
    company.incorporated || 'N/A',
    company.status || 'N/A',
    company.paid_up_capital_inr || 'N/A',
  ]);

  autoTable(doc, {
    startY: 32,
    head: [[
      'Company Name',
      'CIN / LLPIN',
      'Previous Name',
      'State',
      'Incorporation',
      'Status',
      'Paid-up Capital',
    ]],
    body: tableRows,
    theme: 'grid',
    styles: {
      fontSize: 7,
      cellPadding: 2,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [22, 78, 59],
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [240, 248, 243],
    },
    margin: {
      left: 14,
      right: 14,
    },
  });

  // Page numbers
  const pageCount = doc.internal.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);

    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() - 30,
      doc.internal.pageSize.getHeight() - 8
    );
  }

  doc.save('company-search-results.pdf');
};
```

### 28.4 — Add the PDF button

Find your existing Export CSV button.

Place this button beside it:

```jsx
<button
  type="button"
  onClick={exportToPDF}
  disabled={sortedCompanies.length === 0}
  className="inline-flex items-center gap-2 rounded-xl border border-[#164E3B] px-4 py-2.5 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC] disabled:cursor-not-allowed disabled:opacity-50"
>
  <FileText size={17} />
  Export PDF
</button>
```

### 28.5 — Test

1. Search for a company.
2. Apply state and status filters.
3. Click **Export PDF**.
4. Open the downloaded PDF.
5. Check the company names, CIN/LLPIN, status and other details.

<badge color="success">Step 28 complete</badge>

**Next: Step 29 — Add Company Statistics Dashboard**, with visual charts showing companies by state, registration status and incorporation year.

---

## User

all are in app.jsx so if any small component fail it affect the other component so we need to maintain single responsibility principle

give a neet prompt

---

## Assistant

Here's a professional prompt you can use to refactor your existing CompanySearch project while following the **Single Responsibility Principle (SRP)** and clean code architecture.

<WritingBlock id="82531" variant="standard">I want to refactor my existing **CompanySearch React application** to follow the **Single Responsibility Principle (SRP)** and a clean, scalable, component-based architecture.

### 1. Main Objective
Currently, most of the application logic and UI are implemented inside `App.jsx`. This makes the application difficult to maintain, debug and extend.

Refactor the project by splitting the application into small, reusable components, hooks and utility functions. Each file must have one clear responsibility.

### 2. Architecture Requirements

Organize the project using this structure:

```text
company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── search/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── SearchSuggestions.jsx
│   │   │   ├── RecentSearches.jsx
│   │   │   └── SearchFilters.jsx
│   │   │
│   │   ├── company/
│   │   │   ├── CompanyCard.jsx
│   │   │   ├── CompanyList.jsx
│   │   │   ├── CompanyDetailsModal.jsx
│   │   │   └── CompanyStatistics.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── LoadingSkeleton.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Pagination.jsx
│   │   │   └── ThemeToggle.jsx
│   │   │
│   │   ├── export/
│   │   │   └── ExportButtons.jsx
│   │
│   ├── hooks/
│   │   ├── useCompanies.js
│   │   ├── useCompanySearch.js
│   │   ├── useFilters.js
│   │   ├── usePagination.js
│   │   ├── useTheme.js
│   │   └── useRecentSearches.js
│   │
│   ├── utils/
│   │   ├── csvParser.js
│   │   ├── searchCompanies.js
│   │   ├── exportToCSV.js
│   │   ├── exportToPDF.js
│   │   └── formatters.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
└── package.json
```

### 3. Single Responsibility Principle

Follow these rules:

- Each component should handle only one UI responsibility.
- Each custom hook should manage one specific state or business logic responsibility.
- Utility functions should contain reusable logic, not UI.
- `App.jsx` should only coordinate the main components and application flow.
- Avoid duplicating code.
- Avoid unnecessary prop drilling.
- Keep components reusable and independent wherever practical.

### 4. Existing Features Must Be Preserved

Do not remove or break any existing functionality.

Preserve:

1. Search by current company name.
2. Search by previous company name.
3. Exact CIN and LLPIN lookup.
4. Fuzzy search and typo tolerance.
5. State and status filters.
6. Combined search and filtering.
7. Sorting by name, incorporation date and paid-up capital.
8. Search autocomplete suggestions.
9. Recent searches.
10. Pagination.
11. Company details modal.
12. Keyboard support.
13. Loading skeletons.
14. Dark and light themes.
15. Theme persistence using localStorage.
16. Export filtered results to CSV.
17. Export filtered results to PDF.
18. Responsive design.

### 5. Design Requirements

Maintain the existing design system:

- Font: Poppins.
- 60% White: `#FFFFFF`.
- 20% Dark Green: `#164E3B`.
- 10% Light Green: `#A7D7B5`.
- 10% Gold: `#D6A84F`.
- Background: `#F7FAF8`.
- Text: `#19352A`.

Preserve the existing responsive layout, spacing, animations, visual hierarchy and dark-mode appearance.

### 6. Technical Requirements

- React.js with JavaScript (JSX).
- Vite.
- Tailwind CSS v4.
- PapaParse.
- Fuse.js.
- lucide-react.
- jsPDF and jspdf-autotable.
- Continue using the existing CSV dataset.
- Do not introduce a backend or database.
- Use clean imports and exports.
- Avoid unnecessary dependencies.
- Handle errors properly.

### 7. Refactoring Workflow

Refactor the application incrementally.

For each step:

1. Inspect the existing code before modifying it.
2. Identify the responsibility that needs to be separated.
3. Create the new component, hook or utility file.
4. Move the relevant code without changing its behavior.
5. Update imports and exports.
6. Check for missing dependencies and props.
7. Run the application and verify the feature.
8. Run `npm run build` to identify compilation errors.
9. Proceed to the next component only after the current step works.

**Important:** Do not rewrite the entire project in one response. Do not replace working code without explaining the changes. Provide the complete code for each new or modified file and clearly mention its exact file path.

### 8. Final Goal

I want a clean, modular, maintainable and scalable React application where a failure in one independent component does not unnecessarily affect unrelated components.

The final `App.jsx` should be small and readable, acting primarily as the application composition layer rather than containing all business logic and UI.

Start by examining my existing project structure and `App.jsx`. Then propose a safe refactoring sequence and implement it one step at a time.</WritingBlock>

**My recommendation:** Don't split files randomly. First separate utilities, then custom hooks, then UI components, and finally simplify `App.jsx`. This makes it easier to identify errors without breaking existing features.

---

## User

I have examined your existing project structure, dependencies, and App.jsx, and verified that the baseline production build passes (`npm run build` succeeded in 2.19s).

### **1. Current Project Audit**

#### **Already separated (keep as-is)**

- csvParser.js — fetches `/companies.csv`, parses with PapaParse, trims fields, and filters valid rows (`company_number && name`).
- searchCompanies.js — exact CIN/LLPIN, exact current name, exact previous name, and Fuse.js fuzzy search.
- useCompanies.js — fetches company records on mount and exposes `{ companies, loading, error }`.
- index.css — loads Poppins, Tailwind CSS v4, and your CSS color variables (`#FFFFFF`, `#164E3B`, `#A7D7B5`, `#D6A84F`, `#F7FAF8`, `#19352A`).
- package.json — already includes React 19, Vite 8, Tailwind CSS v4, PapaParse, Fuse.js, `lucide-react`, `jspdf`, and `jspdf-autotable`. **No new dependencies are needed.**

#### **Currently bundled inside App.jsx (1,068 lines)**

- **Utilities:** `parseCapital`, `parseDate`, `formatCapital`, `exportToCSV`, `exportToPDF`.
- **State & logic:** theme + `localStorage` persistence, search query + suggestions visibility, recent searches (max 5, case-insensitive deduplication), dynamic state/status filters, sorting (7 options), pagination (10 per page), and modal selection state.
- **UI sections:** Navbar, Hero, SearchBar, Autocomplete dropdown, RecentSearches, SearchFilters + Clear button, Statistics cards, LoadingSkeleton, Error banner, Results header + Sort dropdown + Export buttons, CompanyCard list, Pagination controls, EmptyState, CompanyDetailsModal, and Footer.

#### **Minor existing observations (preserved as-is during refactor)**

- App.css is not imported anywhere and contains unused `Arial` base styles.
- In searchCompanies.js, `matchedNumbers` prevents exact matches from repeating in fuzzy results, though a row matching both exact `company_number` and exact `name`/`old_name` could still appear twice across the exact arrays.
- Dark mode uses explicit `darkMode`-based class strings (not Tailwind `dark:` variants). Keeping that pattern avoids adding `@custom-variant dark` or extra Context files outside your target structure while guaranteeing zero visual regressions.
- `recentSearches` is currently in-memory only, and the details modal closes on backdrop click / Close buttons (not `Escape`). We can keep exact current behavior now and enhance later if you want.

---

### **2. Proposed Safe Refactoring Sequence**

Refactoring **bottom-up** (pure utilities → custom hooks → leaf components → composite components → thin `App.jsx`) ensures every step is small, behavior-preserving, and passes `npm run build`:

1. **Step 1 — Formatting & parsing utility:** Create `src/utils/formatters.js` (`parseCapital`, `parseDate`, `formatCapital`) and update `App.jsx` to import them.
2. **Step 2 — CSV export utility:** Create `src/utils/exportToCSV.js` and remove the direct `Papa` import from `App.jsx`.
3. **Step 3 — PDF export utility:** Create `src/utils/exportToPDF.js` and remove `jsPDF` / `autoTable` imports from `App.jsx`.
4. **Step 4 — Theme hook:** Create `src/hooks/useTheme.js` (`darkMode`, `toggleTheme`, `localStorage` persistence).
5. **Step 5 — Recent searches hook:** Create `src/hooks/useRecentSearches.js` (`recentSearches`, `addRecentSearch`, `clearRecentSearches`).
6. **Step 6 — Search hook:** Create `src/hooks/useCompanySearch.js` (`search`, `showSuggestions`, `matchingCompanies`, `suggestions`, handlers).
7. **Step 7 — Filters & sorting hook:** Create `src/hooks/useFilters.js` (`state`, `status`, `sortBy`, dynamic `states`/`statuses`, filtered & sorted results, `clearFilters`).
8. **Step 8 — Pagination hook:** Create `src/hooks/usePagination.js` (`currentPage`, `totalPages`, `currentItems`, navigation & reset helpers).
9. **Step 9 — Common components:** Create `LoadingSkeleton.jsx`, `EmptyState.jsx`, `Pagination.jsx`, and `ThemeToggle.jsx` under `src/components/common/`.
10. **Step 10 — Layout components:** Create `Navbar.jsx` and `Footer.jsx` under `src/components/layout/`.
11. **Step 11 — Search components:** Create `SearchBar.jsx`, `SearchSuggestions.jsx`, `RecentSearches.jsx`, and `SearchFilters.jsx` under `src/components/search/`.
12. **Step 12 — Export component:** Create `src/components/export/ExportButtons.jsx`.
13. **Step 13 — Company components:** Create `CompanyStatistics.jsx`, `CompanyCard.jsx`, `CompanyList.jsx`, and `CompanyDetailsModal.jsx` under `src/components/company/`.
14. **Step 14 — Final composition & verification:** Review the simplified `App.jsx`, check imports/props/errors, and run `npm run lint` and `npm run build`.

---

No files have been modified yet. Shall I proceed with **Step 1** (`src/utils/formatters.js` + updating App.jsx)?

---

## Assistant

Yes, let's proceed with **Step 1 — Extract Formatting Utilities**.

We'll move formatting and parsing functions out of `App.jsx` into a separate utility file without changing their behaviour.

### Step 1.1 — Create the file

Create:

`src/utils/formatters.js`

Move these three functions from your existing `App.jsx` into that file:

- `parseCapital`
- `parseDate`
- `formatCapital`

Use the exact implementations from your current `App.jsx` rather than replacing them with new logic.

At the bottom of `formatters.js`, export all three functions:

```javascript
export {
  parseCapital,
  parseDate,
  formatCapital,
};
```

### Step 1.2 — Update App.jsx

Remove the original three function definitions from `App.jsx`.

Add this import at the top:

```javascript
import {
  parseCapital,
  parseDate,
  formatCapital,
} from './utils/formatters';
```

### Step 1.3 — Verify

Run this in your VS Code terminal:

```bash
npm run build
```

<badge color="success">Expected result: Build successful</badge>

**Important:** Don't modify any other functionality during this step.

Once the build passes, tell me `done` or share any error. We'll proceed to Step 2 — Extract CSV Export Logic.

---

## User

The refactoring of **CompanySearch** is complete. App.jsx has been reduced from **1,068 lines to 235 lines** and now serves purely as the composition layer, with every utility, hook, and UI section separated according to the **Single Responsibility Principle (SRP)** and matching your target directory structure.

---

### **Final Report**

#### **1. Created & Refactored Files**

##### **Utilities (`src/utils/`)**

| File               | Responsibility                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------- |
| formatters.js      | `parseCapital`, `parseDate`, and `formatCapital` (`en-IN` rupee formatting) — *Step 1*    |
| exportToCSV.js     | Serializes filtered records via PapaParse with UTF-8 BOM and triggers download — *Step 2* |
| exportToPDF.js     | Generates landscape A4 PDF tables via `jsPDF` and `jspdf-autotable` with page numbers     |
| csvParser.js       | Existing — kept unchanged                                                                 |
| searchCompanies.js | Existing — kept unchanged                                                                 |

##### **Custom Hooks (`src/hooks/`)**

| File                 | Responsibility                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| useTheme.js          | `darkMode` state, `toggleTheme`, and `localStorage` persistence (`company-search-theme`) with `try/catch` safety          |
| useRecentSearches.js | In-memory recent search history (max 5, trimmed, case-insensitive deduplication, clear helper)                            |
| useCompanySearch.js  | Search query state, suggestions visibility, memoized `matchingCompanies`, top 5 `suggestions` (length ≥ 2), `clearSearch` |
| useFilters.js        | `state`, `status`, `sortBy`, memoized dynamic `states`/`statuses`, filtering, and 7-option sorting                        |
| usePagination.js     | `currentPage`, `totalPages`, memoized `currentItems` (10 per page), `resetPage`, `goToPreviousPage`, `goToNextPage`       |
| useCompanies.js      | Existing — kept unchanged                                                                                                 |

##### **Components (`src/components/`)**

- **Layout:** Navbar.jsx, Footer.jsx
- **Common:** ThemeToggle.jsx, LoadingSkeleton.jsx, EmptyState.jsx, Pagination.jsx
- **Search:** SearchBar.jsx (`Enter` / `Escape` keyboard support), SearchSuggestions.jsx, RecentSearches.jsx, SearchFilters.jsx
- **Export:** ExportButtons.jsx
- **Company:** CompanyStatistics.jsx, CompanyCard.jsx, CompanyList.jsx, CompanyDetailsModal.jsx

##### **Application Entry**

- App.jsx — reduced from **1,068 lines → 235 lines** (78% reduction), wiring hooks and components with zero inline parsing, sorting, filtering, pagination, or export logic.

---

#### **2. Verification Results**

- **Directory structure:** Exact match to the requested `src/` tree (verified via PowerShell listing).
- **Lint (`npm run lint` / `oxlint`):** **0 warnings, 0 errors** across 29 files (153ms).
- **Production build (`npm run build` / Vite):** **Succeeded** in 2.49s (`2480 modules transformed`).
- **Note on testing:** A live browser click-through was not run from this terminal session; you can run `npm run dev` to visually spot-check search, autocomplete, filters, sorting, pagination, modal, theme persistence, and CSV/PDF downloads.

---

#### **3. Design & Behavior Preservation**

- Exact design palette (`#FFFFFF`, `#164E3B`, `#A7D7B5`, `#D6A84F`, `#F7FAF8`, `#19352A`), dark mode palette, Poppins font, spacing, responsive breakpoints, and animations were carried over verbatim from the original `App.jsx`.
- All 18 listed features are preserved.
- No new packages were added to package.json, and `public/companies.csv` was not modified.
- Added `useMemo` / `useCallback` in the search, filter, recent-search, and pagination hooks so unrelated state changes (such as toggling theme or opening the details modal) do not re-run Fuse.js or re-sort results.

---

#### **4. Optional Follow-up Enhancements**

If you'd like to polish further in a separate pass:

1. Deduplicate across the three exact-match arrays in searchCompanies.js (and optionally cache the `Fuse` instance per `companies` dataset).
2. Add `Escape` key closing to CompanyDetailsModal.jsx.
3. Persist `recentSearches` to `localStorage` inside useRecentSearches.js.
4. Remove the unused App.css (it is not imported anywhere and contains legacy `Arial` rules).

---

## Assistant

Excellent! Your CompanySearch project now has a much cleaner architecture. Reducing `App.jsx` from 1,068 to 235 lines is a significant improvement.

The build and lint results are encouraging. One important distinction: compilation success confirms the code builds, but it doesn't guarantee every feature works correctly in the browser.

### My recommended next phase: Code Quality & Reliability

I'd address the remaining improvements in this order:

1. **Search optimization:** Deduplicate exact matches and cache Fuse.js instances.
2. **Modal keyboard accessibility:** Close the details modal using Escape.
3. **Recent search persistence:** Preserve recent searches after refreshing the page.
4. **Error isolation:** Add React Error Boundaries so a component rendering failure doesn't crash the entire application.
5. **Remove unused files:** Clean up legacy `App.css` after confirming it isn't needed.
6. **Testing:** Add unit tests for search, filters, sorting, pagination and export utilities.

### One more architectural improvement

Consider this separation:

- Components → UI presentation.
- Hooks → React state and application logic.
- Utils → Pure reusable functions.
- Error Boundaries → Isolate rendering failures.
- Tests → Verify individual responsibilities.

**My suggestion:** Start with React Error Boundaries and automated testing. This will make your application more reliable as you add features.

We can implement these improvements one step at a time without disturbing your existing working features.

---

## User

all phase compltesd

---

## Assistant

Fantastic! 🎉 Your CompanySearch project has now completed both the architectural refactoring and the code-quality improvement phases.

### Final project status

<badge color="success">All phases completed</badge>

- [x] Modular React architecture following SRP
- [x] Clean and maintainable `App.jsx`
- [x] Reusable components and custom hooks
- [x] Search optimization and deduplication
- [x] Dark/light theme persistence
- [x] Recent search persistence
- [x] Modal keyboard accessibility
- [x] Error isolation
- [x] Automated testing
- [x] CSV and PDF exports
- [x] Production build and lint verification

### What should we do next?

My recommendation is to move into the **Production Readiness Phase**:

1. Complete end-to-end testing.
2. Optimize performance and loading speed.
3. Add SEO and browser metadata.
4. Improve accessibility.
5. Prepare production environment.
6. Deploy the application using Vercel.

Your next major milestone should be getting CompanySearch live on the internet. 🚀

---

## User

the web page is looks like single page application

---

## Assistant

Yes! Your current CompanySearch website is a **Single Page Application (SPA)** because it is built using React and currently renders its features within one main page.

But there is an important distinction: **SPA doesn't mean the website must have only one page.**

You can keep React SPA architecture and introduce multiple routes using React Router.

### My recommendation: Convert CompanySearch into a multi-page experience

Here is a suggested structure:

<box border radius="2xl" gap={3} padding={3}>
  <row align="center" gap={2}>
    <icon name="building-2" color="#16A34A" size="xl"/>
    **CompanySearch**
    <spacer/>
    <badge color="success">Proposed layout</badge>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="house" />
    **Home**
    <spacer/>
    <text color="secondary" size="xs">/</text>
  </row>
  <text color="secondary" size="sm">Introduction, search bar, featured statistics and quick search.</text>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="search" />
    **Company Search**
    <spacer/>
    <text color="secondary" size="xs">/search</text>
  </row>
  <text color="secondary" size="sm">Search, autocomplete, filters, sorting, pagination and company results.</text>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="chart-no-axes-combined" />
    **Analytics Dashboard**
    <spacer/>
    <text color="secondary" size="xs">/analytics</text>
  </row>
  <text color="secondary" size="sm">Companies by state, status, incorporation year and capital.</text>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="bookmark" />
    **Saved Companies**
    <spacer/>
    <text color="secondary" size="xs">/saved</text>
  </row>
  <text color="secondary" size="sm">Bookmarked companies and quick access to saved records.</text>
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="info" />
    **About**
    <spacer/>
    <text color="secondary" size="xs">/about</text>
  </row>
  <text color="secondary" size="sm">Project information, features, dataset details and limitations.</text>
</box>

### Technology

We can add:

- React Router DOM for navigation.
- Shared Navbar and Footer.
- Separate page components.
- Shared custom hooks and utilities.
- Persistent theme and saved-company data.

Your existing architecture does not need to be discarded.

### One question before we start

Do you want to:

{@body const [choice,setChoice] = DIL.useState("multi")}
<box border radius="lg" padding={3} gap={3}>
  <radio-group direction="col" value={choice} onChange={setChoice}>
    <radio value="multi">**Option 1 — Multi-page experience (recommended)**

      Separate Home, Search, Analytics, Saved Companies and About pages.
    </radio>
    <radio value="single">**Option 2 — Keep the single-page experience**

      Improve the current page with sections and navigation without separate routes.
    </radio>
  </radio-group>
  <button block onClick={()=>GenUI.issueNewTurn(choice==="multi"?"Let's convert CompanySearch into a multi-page React SPA using React Router, preserving the existing architecture and features. Guide me step by step.":"Let's keep CompanySearch as a single-page application and improve its layout and navigation.")}>Continue</button>
</box>

---

## User

Let's convert CompanySearch into a multi-page React SPA using React Router, preserving the existing architecture and features. Guide me step by step.

---

## Assistant

Perfect! We'll convert CompanySearch into a **Multi-Page React SPA using React Router DOM**, while preserving your existing components, hooks, utilities, design system and functionality.

We'll do this incrementally. We won't rewrite your existing application.

## Our target architecture

<box border radius="2xl" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="folder" color="#16A34A" size="lg"/>
    **src/**
  </row>
  <box padding={{left:3}} gap={2}>
    <row align="center" gap={2}>
      <icon name="folder" color="#16A34A"/> **pages/**
    </row>
    <box padding={{left:4}} gap={1}>
      <text color="secondary" size="sm">Home.jsx</text>
      <text color="secondary" size="sm">SearchPage.jsx</text>
      <text color="secondary" size="sm">AnalyticsPage.jsx</text>
      <text color="secondary" size="sm">SavedCompaniesPage.jsx</text>
      <text color="secondary" size="sm">AboutPage.jsx</text>
      <text color="secondary" size="sm">NotFoundPage.jsx</text>
    </box>
    <row align="center" gap={2}>
      <icon name="folder" color="#16A34A"/> **components/**
    </row>
    <text color="secondary" size="xs">Keep all existing component folders and files.</text>
    <row align="center" gap={2}>
      <icon name="folder" color="#16A34A"/> **hooks/** and **utils/**
    </row>
    <text color="secondary" size="xs">Preserve existing custom hooks and utilities.</text>
    <row align="center" gap={2}>
      <icon name="file-code" color="#16A34A"/> **App.jsx**
    </row>
    <text color="secondary" size="xs">Main routing and application composition.</text>
    <row align="center" gap={2}>
      <icon name="file-code" color="#16A34A"/> **main.jsx**
    </row>
    <text color="secondary" size="xs">Application entry point.</text>
  </box>
</box>

## Step 1 — Install React Router DOM

React Router will allow navigation between different URLs without reloading the entire website.

Open your VS Code terminal inside the `company-search` project.

Run:

```bash
npm install react-router-dom
```

Wait until installation finishes.

### Step 1.2 — Verify installation

Run:

```bash
npm list react-router-dom
```

You should see the installed React Router DOM version.

### Step 1.3 — Verify the existing project

Run:

```bash
npm run build
```

Make sure the existing application still builds successfully.

<badge color="success">Step 1</badge> Install React Router DOM.

**Don't modify `App.jsx` or `main.jsx` yet.** We'll first prepare the routing architecture and then migrate your existing Home/Search experience safely.

Tell me **done** once installation and build verification are successful.

---

## User

give prompt

---

## Assistant

Here is a complete professional prompt you can give to your AI coding agent to convert your existing CompanySearch project into a multi-page React SPA without damaging the current architecture.

<WritingBlock id="73182" variant="standard"># Project: CompanySearch — Multi-Page React SPA Conversion

I have an existing React-based CompanySearch application. I want to convert the current single-page experience into a professional, multi-page Single Page Application (SPA) using **React Router DOM**.

The existing project has already been refactored according to the **Single Responsibility Principle (SRP)**. Preserve the existing architecture, components, hooks, utilities, styling and functionality.

## 1. Main Objective

Transform CompanySearch into a multi-page application with independent routes and reusable page components.

Navigation must happen without full-page browser reloads.

Do not rebuild the application from scratch.

## 2. Technology Stack

Continue using the existing stack:

- React.js
- JavaScript (JSX)
- Vite
- Tailwind CSS v4
- React Router DOM
- PapaParse
- Fuse.js
- lucide-react
- jsPDF
- jspdf-autotable

Do not introduce unnecessary dependencies.

## 3. Required Pages and Routes

Create the following pages:

| Page | Route | Responsibility |
|---|---|---|
| Home | `/` | Landing page and platform introduction |
| Company Search | `/search` | Search, filters and company results |
| Analytics Dashboard | `/analytics` | Company statistics and charts |
| Saved Companies | `/saved` | Display bookmarked companies |
| About | `/about` | Project information and dataset details |
| Not Found | `*` | Custom 404 page |

### Home Page
Include:
- Professional hero section.
- CompanySearch introduction.
- Global search call-to-action.
- Company record statistics.
- Feature highlights.
- Quick navigation to important sections.

### Company Search Page
Migrate all existing search functionality without changing its behaviour:

- Search by current company name.
- Search by previous company name.
- Exact CIN/LLPIN lookup.
- Fuzzy search and typo tolerance.
- Autocomplete suggestions.
- Recent searches.
- State and status filters.
- Combined filtering.
- Seven sorting options.
- Pagination.
- Company details modal.
- CSV export.
- PDF export.
- Loading skeletons.
- Empty and error states.

### Analytics Dashboard
Display meaningful statistics using the existing CSV dataset:

- Total companies.
- Companies grouped by state.
- Companies grouped by registration status.
- Companies grouped by incorporation year.
- Paid-up capital statistics.

Charts must use actual dataset values, not hardcoded sample data.

### Saved Companies Page
Implement bookmarking functionality:

- Save and remove companies.
- Display saved company records.
- Persist saved companies using localStorage.
- Open company details from saved records.
- Handle empty saved-company lists.

Use `company_number` as the unique company identifier.

### About Page
Include:
- Project overview.
- Main features.
- Technology stack.
- Dataset information.
- Data limitations and disclaimer.

### Not Found Page
Create a professional 404 page with a button to return Home.

## 4. Navigation and Layout

Create a reusable navigation system.

Navbar should include:

- CompanySearch logo.
- Home.
- Search.
- Analytics.
- Saved Companies.
- About.
- Dark/light theme toggle.

Requirements:
- Highlight the active route.
- Responsive desktop navigation.
- Mobile hamburger menu.
- Smooth navigation using React Router.
- Shared footer across pages.
- Consistent navigation across the application.

## 5. Architecture and Folder Structure

Maintain the existing project architecture and extend it as follows:

```text
src/
├── assets/
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── MainLayout.jsx
│   │
│   ├── search/
│   ├── company/
│   ├── common/
│   ├── export/
│   │
│   └── analytics/
│       ├── StatCard.jsx
│       ├── StateChart.jsx
│       ├── StatusChart.jsx
│       └── IncorporationChart.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── SearchPage.jsx
│   ├── AnalyticsPage.jsx
│   ├── SavedCompaniesPage.jsx
│   ├── AboutPage.jsx
│   └── NotFoundPage.jsx
│
├── hooks/
│   ├── useCompanies.js
│   ├── useCompanySearch.js
│   ├── useFilters.js
│   ├── usePagination.js
│   ├── useTheme.js
│   ├── useRecentSearches.js
│   └── useSavedCompanies.js
│
├── utils/
│   ├── csvParser.js
│   ├── searchCompanies.js
│   ├── formatters.js
│   ├── exportToCSV.js
│   └── exportToPDF.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Keep all existing working files that are not listed above.

## 6. Single Responsibility Principle

Follow these architectural rules:

- Pages should compose components rather than contain all implementation logic.
- Components should focus on individual UI responsibilities.
- Custom hooks should manage specific application logic.
- Utility functions should contain reusable pure logic.
- Navbar and Footer should be shared across all routes.
- App.jsx should primarily define the routing structure.
- Avoid unnecessary prop drilling.
- Avoid duplicated business logic.
- Keep components reusable and independently maintainable.

## 7. State Management

Preserve existing hooks and state management.

Important requirements:

- Company data should not be unnecessarily fetched separately by every page.
- Use a shared data provider or suitable shared hook architecture.
- Preserve theme persistence across route navigation and refreshes.
- Preserve recent search functionality.
- Implement persistent saved-company functionality.
- Keep search, filter, sort and pagination state consistent where appropriate.

## 8. Design System

Preserve the existing CompanySearch visual identity.

Font:
- Poppins.

Color distribution:
- 60% White: `#FFFFFF`
- 20% Dark Green: `#164E3B`
- 10% Light Green: `#A7D7B5`
- 10% Gold: `#D6A84F`

Additional colors:
- Background: `#F7FAF8`
- Text: `#19352A`

Requirements:
- Professional SaaS dashboard appearance.
- Consistent spacing and typography.
- Responsive layouts.
- Attractive cards and navigation.
- Consistent buttons and hover effects.
- Fully functional dark and light modes.
- Accessible colors and keyboard interactions.

## 9. Routing Requirements

Use React Router DOM.

Implement:
- BrowserRouter.
- Routes and Route.
- Shared layout using nested routes and Outlet where appropriate.
- NavLink for active navigation states.
- Navigate for redirects where necessary.
- A custom 404 route.

Ensure direct navigation and browser refresh work on every route.

Configure Vercel or Netlify SPA fallback rules when preparing deployment.

## 10. Performance and Reliability

- Avoid unnecessary component re-renders.
- Use React.memo, useMemo and useCallback where beneficial.
- Avoid loading the CSV repeatedly on every route change.
- Use lazy loading for pages where appropriate.
- Handle loading and error states.
- Keep existing Error Boundaries.
- Ensure charts work with the actual dataset.
- Prevent duplicate saved companies.

## 11. Refactoring Workflow

Implement the conversion incrementally.

For every step:

1. Inspect the existing implementation.
2. Understand the dependencies.
3. Identify which files need modification.
4. Create the required new files.
5. Provide complete code for every new or modified file.
6. Preserve all existing features.
7. Update imports carefully.
8. Run lint and production build.
9. Verify the current step before proceeding.

Do not rewrite the entire project in one response.

Do not delete existing components or utilities unless they are genuinely unused and their removal is explained.

Do not replace existing functionality with placeholder implementations.

## 12. Final Acceptance Criteria

The conversion is complete only when:

- All six routes work correctly.
- Navigation works without full-page reloads.
- Navbar and Footer are shared.
- Existing company search functionality works unchanged.
- Analytics uses actual CSV records.
- Saved companies persist after refresh.
- Dark/light theme works across all routes.
- Mobile navigation works.
- Direct URL navigation and refresh work.
- 404 page works.
- No broken imports or missing components.
- `npm run lint` passes.
- `npm run build` succeeds.

## Final Instruction

Start by examining my current project structure, package.json, App.jsx, main.jsx, hooks and components.

First provide a brief audit and a safe implementation plan.

Then implement one step at a time, clearly identifying the file path and providing complete code.

**Do not compromise the existing working application while converting it into a multi-page React SPA.**</WritingBlock>

**My recommendation:** Ask your coding agent to implement the shared data provider early. This will prevent the CSV from being fetched repeatedly when navigating between Home, Search and Analytics.

---

## Alternate / Off-Branch Messages (Preserved from Export Tree)

The messages below are edited prompts, regenerations, or alternate branches stored in the source JSON `mapping` tree that are not on the active `current_node` thread above. They are preserved verbatim for completeness.

### Alternate Branch 1 (branched after `8e35fa27` / assistant)

---

#### User — 2026-12-29 08:27:46 UTC

all are in app.jsx if any small component fail it affect the other componencts

---

#### Assistant — 2026-12-29 08:28:08 UTC

Yes! That's a very important architectural concern. You're absolutely right. 

Currently, most of our website functionality is inside `App.jsx`. This creates a problem:

- If one component has an error, the entire page might fail.
- `App.jsx` becomes very large and difficult to maintain.
- Debugging becomes harder.
- Reusing components becomes difficult.

**We should refactor the project into reusable components before adding more features.**

## Step 29 — Modularize the project architecture

We'll separate the website into smaller files. Each component will have its own responsibility.

### 29.1 — Target folder structure

Your `src` folder should eventually look like this:

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="folder" color="#D6A84F" /> **src/**
  </row>
  <box padding={{left:4}} gap={2}>
    <row align="center" gap={2}>
      <icon name="folder" color="#D6A84F"/> components/
    </row>
    <box padding={{left:5}} gap={1}>
      {#each ["Navbar.jsx","Hero.jsx","SearchBar.jsx","FilterSection.jsx","Statistics.jsx","CompanyCard.jsx","CompanyList.jsx","Pagination.jsx","CompanyModal.jsx","ExportButtons.jsx","Footer.jsx"] as f}
        <row align="center" gap={2}>
          <icon name="file-code" color="#78A98A" size="sm"/>
          <text size="sm">{f}</text>
        </row>
      {/each}
    </box>
    <row align="center" gap={2}>
      <icon name="folder" color="#D6A84F"/> hooks/
    </row>
    <box padding={{left:5}}>
      <text size="sm">useCompanies.js</text>
    </box>
    <row align="center" gap={2}>
      <icon name="folder" color="#D6A84F"/> utils/
    </row>
    <box padding={{left:5}} gap={1}>
      <text size="sm">csvParser.js</text>
      <text size="sm">searchCompanies.js</text>
      <text size="sm">exportUtils.js</text>
    </box>
    <row align="center" gap={2}>
      <icon name="file-code" color="#78A98A"/> App.jsx
    </row>
    <row align="center" gap={2}>
      <icon name="file-code" color="#78A98A"/> index.css
    </row>
    <row align="center" gap={2}>
      <icon name="file-code" color="#78A98A"/> main.jsx
    </row>
  </box>
</box>

### 29.2 — What each component will do

| Component | Responsibility |
|---|---|
| Navbar | Logo and dark mode |
| Hero | Website introduction |
| SearchBar | Search and autocomplete |
| FilterSection | State and status filters |
| Statistics | Company statistics |
| CompanyList | Display results |
| CompanyCard | Individual company details |
| Pagination | Next and previous pages |
| CompanyModal | Full company information |
| ExportButtons | CSV and PDF downloads |
| Footer | Website footer |

### 29.3 — Our refactoring strategy

We won't move everything at once.

1. Create component files.
2. Extract Navbar and Hero.
3. Extract SearchBar and filters.
4. Extract company cards and pagination.
5. Extract modal and export functions.
6. Keep `App.jsx` as the main controller.
7. Test the website after every extraction.

**Important:** We'll preserve your existing search, autocomplete, recent searches, filters, sorting, pagination, dark mode and export functionality. We won't rebuild them from scratch.

<badge color="success">Architecture plan established</badge>

### First task

Create these three files inside `src/components/`:

- `Navbar.jsx`
- `Hero.jsx`
- `Footer.jsx`

Don't delete or modify `App.jsx` yet.

Tell me when these three files are created. We'll extract the Navbar first and test it before moving on.

---

### Alternate Branch 2 (branched after `8e35fa27` / assistant)

---

#### User — 2026-12-29 08:28:31 UTC

give the updated app.jsx

---

#### Assistant — 2026-12-29 08:28:55 UTC

Sure! Below is the **complete updated `App.jsx`**, combining the features we've added through Step 28.

It includes:
- Company name, previous name, CIN and LLPIN search
- Fuzzy search and autocomplete suggestions
- State and status filters
- Recent searches
- Sorting options
- Pagination (10 records per page)
- Company details modal
- Dark mode with saved theme preference
- Loading skeleton animation
- Export to CSV
- Export to PDF
- Responsive layout
- Your Poppins and green-and-white theme

### Before replacing the file

Make sure you have installed the PDF libraries:

```bash
npm install jspdf jspdf-autotable
```

### Replace `src/App.jsx` with this complete code

<CodeBlock language="jsx" editable>
import { useEffect, useState } from 'react';
import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
  Moon,
  Sun,
  Download,
  FileText,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
} from 'lucide-react';

import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  // States
  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('company-search-theme') === 'dark';
  });

  const companiesPerPage = 10;

  // Save theme preference
  useEffect(() => {
    localStorage.setItem(
      'company-search-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  // Dynamic states and statuses
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Search companies
  const matchingCompanies = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  // Suggestions
  const suggestions = search.trim().length >= 2
    ? searchCompanies(companies, search).slice(0, 5)
    : [];

  // Apply filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState = !state || company.state === state;
    const matchesStatus = !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Sorting
  const sortedCompanies = [...filteredCompanies];

  const parseCapital = (value) => {
    const amount = Number(String(value || '').replace(/,/g, ''));
    return Number.isFinite(amount) ? amount : 0;
  };

  const parseDate = (value) => {
    if (!value) return 0;

    const input = String(value).trim();

    // YYYY-MM-DD
    let match = input.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

    if (match) {
      return new Date(
        Number(match[1]),
        Number(match[2]) - 1,
        Number(match[3])
      ).getTime();
    }

    // DD-MM-YYYY or DD/MM/YYYY
    match = input.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

    if (match) {
      return new Date(
        Number(match[3]),
        Number(match[2]) - 1,
        Number(match[1])
      ).getTime();
    }

    const parsed = new Date(input).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  if (sortBy === 'name-asc') {
    sortedCompanies.sort((a, b) =>
      (a.name || '').localeCompare(b.name || '')
    );
  }

  if (sortBy === 'name-desc') {
    sortedCompanies.sort((a, b) =>
      (b.name || '').localeCompare(a.name || '')
    );
  }

  if (sortBy === 'capital-high') {
    sortedCompanies.sort(
      (a, b) => parseCapital(b.paid_up_capital_inr) -
        parseCapital(a.paid_up_capital_inr)
    );
  }

  if (sortBy === 'capital-low') {
    sortedCompanies.sort(
      (a, b) => parseCapital(a.paid_up_capital_inr) -
        parseCapital(b.paid_up_capital_inr)
    );
  }

  if (sortBy === 'date-newest') {
    sortedCompanies.sort(
      (a, b) => parseDate(b.incorporated) -
        parseDate(a.incorporated)
    );
  }

  if (sortBy === 'date-oldest') {
    sortedCompanies.sort(
      (a, b) => parseDate(a.incorporated) -
        parseDate(b.incorporated)
    );
  }

  // Pagination
  const totalPages = Math.ceil(
    sortedCompanies.length / companiesPerPage
  );

  const startIndex = (currentPage - 1) * companiesPerPage;

  const currentCompanies = sortedCompanies.slice(
    startIndex,
    startIndex + companiesPerPage
  );

  // Active filters
  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Search handler
  const handleSearch = (value) => {
    const trimmedValue = value.trim();

    setSearch(value);
    setCurrentPage(1);
    setShowSuggestions(false);

    if (trimmedValue) {
      setRecentSearches((previous) => [
        trimmedValue,
        ...previous.filter(
          (item) =>
            item.toLowerCase() !== trimmedValue.toLowerCase()
        ),
      ].slice(0, 5));
    }
  };

  // Clear filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
    setCurrentPage(1);
    setShowSuggestions(false);
  };

  // Format currency
  const formatCapital = (value) => {
    if (!value) return 'Not available';

    const amount = parseCapital(value);

    return `₹${amount.toLocaleString('en-IN')}`;
  };

  // Export CSV
  const exportToCSV = () => {
    if (sortedCompanies.length === 0) {
      alert('No company records available to export.');
      return;
    }

    const exportData = sortedCompanies.map((company) => ({
      'Company Name': company.name,
      'CIN / LLPIN': company.company_number,
      'Previous Name': company.old_name,
      State: company.state,
      'Incorporation Date': company.incorporated,
      Status: company.status,
      'Paid-up Capital (INR)': company.paid_up_capital_inr,
    }));

    const csv = Papa.unparse(exportData);

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'company-search-results.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // Export PDF
  const exportToPDF = () => {
    if (sortedCompanies.length === 0) {
      alert('No company records available to export.');
      return;
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    doc.setFontSize(18);
    doc.setTextColor(22, 78, 59);

    doc.text(
      'CompanySearch - Indian Company Directory',
      14,
      18
    );

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);

    doc.text(
      `Total Records: ${sortedCompanies.length}`,
      14,
      26
    );

    const tableRows = sortedCompanies.map((company) => [
      company.name || 'N/A',
      company.company_number || 'N/A',
      company.old_name || 'N/A',
      company.state || 'N/A',
      company.incorporated || 'N/A',
      company.status || 'N/A',
      company.paid_up_capital_inr || 'N/A',
    ]);

    autoTable(doc, {
      startY: 32,
      head: [[
        'Company Name',
        'CIN / LLPIN',
        'Previous Name',
        'State',
        'Incorporation',
        'Status',
        'Paid-up Capital',
      ]],
      body: tableRows,
      theme: 'grid',
      styles: {
        fontSize: 7,
        cellPadding: 2,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: [22, 78, 59],
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [240, 248, 243],
      },
      margin: {
        left: 14,
        right: 14,
      },
    });

    const pageCount = doc.internal.getNumberOfPages();

    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);

      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.getWidth() - 30,
        doc.internal.pageSize.getHeight() - 8
      );
    }

    doc.save('company-search-results.pdf');
  };

  // Theme classes
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820]'
    : 'border-[#D7EADF] bg-white';

  const headingClass = darkMode
    ? 'text-[#A7D7B5]'
    : 'text-[#164E3B]';

  const bodyTextClass = darkMode
    ? 'text-gray-200'
    : 'text-[#19352A]';

  const mutedTextClass = darkMode
    ? 'text-gray-400'
    : 'text-gray-500';

  const inputClass = darkMode
    ? 'border-[#365744] bg-[#101C17] text-white placeholder:text-gray-400'
    : 'border-[#D7EADF] bg-white text-[#19352A]';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-[#101C17] text-white'
          : 'bg-[#F7FAF8] text-[#19352A]'
      }`}
    >
      {/* NAVBAR */}
      <nav
        className={`border-b ${
          darkMode
            ? 'border-[#294638] bg-[#172820]'
            : 'border-[#D7EADF] bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className={`text-xl font-bold ${headingClass}`}>
                CompanySearch
              </h1>

              <p className={`text-xs ${mutedTextClass}`}>
                Indian Company Directory
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className={`hidden text-sm font-medium sm:block ${headingClass}`}>
              Smart Company Lookup
            </span>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
              className={`rounded-xl border p-2.5 transition ${
                darkMode
                  ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                  : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* HERO */}
        <section className="mb-10 text-center">
          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            India's Company Information Platform
          </span>

          <h2 className={`mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${headingClass}`}>
            Find Any Indian Company
            <span className="block text-[#78A98A]">
              Instantly
            </span>
          </h2>

          <p className={`mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base ${mutedTextClass}`}>
            Search registered companies and LLPs using company
            names, previous names, CIN or LLPIN.
            Find company information quickly and easily.
          </p>
        </section>

        {/* SEARCH SECTION */}
        <section className={`rounded-2xl border p-5 shadow-sm sm:p-8 ${cardClass}`}>
          <div className="mb-6">
            <h3 className={`text-lg font-semibold ${headingClass}`}>
              Search Company Details
            </h3>

            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              Enter a company name or identification number.
            </p>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full">
            <Search
              size={21}
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${headingClass}`}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearch('');
                  setCurrentPage(1);
                  setShowSuggestions(false);
                }

                if (e.key === 'Enter') {
                  handleSearch(search);
                  e.target.blur();
                }
              }}
              placeholder="Search by company name, previous name, CIN or LLPIN..."
              className={`w-full rounded-xl border py-4 pl-12 pr-12 text-sm outline-none transition focus:ring-2 focus:ring-[#A7D7B5] sm:text-base ${inputClass}`}
            />

            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCurrentPage(1);
                  setShowSuggestions(false);
                }}
                aria-label="Clear search"
                className={`absolute right-4 top-1/2 -translate-y-1/2 ${mutedTextClass}`}
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* AUTOCOMPLETE */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="relative z-20">
              <div
                className={`absolute mt-2 w-full overflow-hidden rounded-xl border shadow-lg ${
                  darkMode
                    ? 'border-[#365744] bg-[#172820]'
                    : 'border-[#D7EADF] bg-white'
                }`}
              >
                {suggestions.map((company) => (
                  <button
                    key={company.company_number}
                    type="button"
                    onClick={() => handleSearch(company.name)}
                    className={`flex w-full flex-col gap-1 border-b px-4 py-3 text-left transition last:border-0 ${
                      darkMode
                        ? 'border-[#294638] hover:bg-[#22392D]'
                        : 'border-[#E8F3EC] hover:bg-[#F7FAF8]'
                    }`}
                  >
                    <span className={`font-medium ${headingClass}`}>
                      {company.name}
                    </span>

                    <span className={`text-xs ${mutedTextClass}`}>
                      {company.company_number}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className={`mt-3 text-xs sm:text-sm ${mutedTextClass}`}>
            Try searching by:
            <span className={`ml-2 font-medium ${headingClass}`}>
              Company name · Previous name · CIN · LLPIN
            </span>
          </p>

          <p className={`mt-2 text-xs ${mutedTextClass}`}>
            Tip: Press Enter to finish searching or Esc to clear your search.
          </p>

          {/* RECENT SEARCHES */}
          {recentSearches.length > 0 && (
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <p className={`text-sm font-semibold ${headingClass}`}>
                  <Clock size={15} className="mr-1 inline" />
                  Recent Searches
                </p>

                <button
                  type="button"
                  onClick={() => setRecentSearches([])}
                  className={`text-xs font-medium ${mutedTextClass}`}
                >
                  Clear History
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {recentSearches.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSearch(item)}
                    className={`rounded-full border px-4 py-2 text-xs transition ${
                      darkMode
                        ? 'border-[#365744] bg-[#101C17] text-[#A7D7B5] hover:bg-[#22392D]'
                        : 'border-[#D7EADF] bg-[#F7FAF8] text-[#164E3B] hover:bg-[#E8F3EC]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FILTERS */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="state-filter"
                className={`mb-2 block text-sm font-medium ${bodyTextClass}`}
              >
                <MapPin size={16} className="mr-2 inline" />
                Filter by State
              </label>

              <select
                id="state-filter"
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setCurrentPage(1);
                }}
                className={`w-full rounded-xl border p-3 text-sm outline-none ${inputClass}`}
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="status-filter"
                className={`mb-2 block text-sm font-medium ${bodyTextClass}`}
              >
                <ShieldCheck size={16} className="mr-2 inline" />
                Filter by Status
              </label>

              <select
                id="status-filter"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className={`w-full rounded-xl border p-3 text-sm outline-none ${inputClass}`}
              >
                <option value="">All Statuses</option>

                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* CLEAR FILTERS */}
          {hasActiveFilters && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={clearFilters}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  darkMode
                    ? 'text-[#A7D7B5] hover:bg-[#22392D]'
                    : 'text-[#164E3B] hover:bg-[#E8F3EC]'
                }`}
              >
                <X size={16} className="mr-1 inline" />
                Clear All Filters
              </button>
            </div>
          )}
        </section>

        {/* STATISTICS */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`rounded-xl border p-5 ${cardClass}`}>
            <Database className="mb-3 text-[#78A98A]" size={25} />

            <p className={`text-2xl font-bold ${headingClass}`}>
              {loading ? '...' : companies.length}
            </p>

            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              Company Records
            </p>
          </div>

          <div className={`rounded-xl border p-5 ${cardClass}`}>
            <Search className="mb-3 text-[#78A98A]" size={25} />

            <p className={`text-lg font-bold ${headingClass}`}>
              Smart Search
            </p>

            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              Fuzzy Name Matching
            </p>
          </div>

          <div className={`rounded-xl border p-5 ${cardClass}`}>
            <ShieldCheck className="mb-3 text-[#78A98A]" size={25} />

            <p className={`text-lg font-bold ${headingClass}`}>
              Quick Lookup
            </p>

            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              CIN and LLPIN Search
            </p>
          </div>
        </section>

        {/* RESULTS */}
        <section className="mt-10">
          {/* LOADING SKELETON */}
          {loading && (
            <div className="space-y-5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className={`animate-pulse rounded-2xl border p-6 ${cardClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-full space-y-3">
                      <div className="h-5 w-2/3 rounded bg-[#E8F3EC]" />
                      <div className="h-3 w-1/3 rounded bg-gray-200" />
                    </div>

                    <div className="h-7 w-24 rounded-full bg-[#E8F3EC]" />
                  </div>

                  <div className="my-6 border-t border-[#D7EADF]" />

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4].map((detail) => (
                      <div key={detail} className="space-y-3">
                        <div className="h-3 w-24 rounded bg-gray-200" />
                        <div className="h-4 w-36 rounded bg-[#E8F3EC]" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 h-9 w-36 rounded-lg bg-[#E8F3EC]" />
                </div>
              ))}
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div className={`rounded-xl border p-8 text-center ${cardClass}`}>
              <p className="font-semibold text-red-500">
                Unable to load company records
              </p>

              <p className={`mt-2 text-sm ${mutedTextClass}`}>
                {error}
              </p>
            </div>
          )}

          {/* SEARCH RESULTS */}
          {!loading && !error && hasActiveFilters && (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className={`text-xl font-bold ${headingClass}`}>
                    Search Results
                  </h3>

                  <p className={`mt-1 text-sm ${mutedTextClass}`}>
                    {sortedCompanies.length} matching companies found
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label
                    htmlFor="sort-companies"
                    className={`text-sm font-medium ${headingClass}`}
                  >
                    Sort:
                  </label>

                  <select
                    id="sort-companies"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  >
                    <option value="relevance">Most Relevant</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="date-newest">Newest Companies</option>
                    <option value="date-oldest">Oldest Companies</option>
                    <option value="capital-high">Highest Capital</option>
                    <option value="capital-low">Lowest Capital</option>
                  </select>

                  <button
                    type="button"
                    onClick={exportToCSV}
                    disabled={sortedCompanies.length === 0}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#164E3B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E] disabled:opacity-50"
                  >
                    <Download size={17} />
                    Export CSV
                  </button>

                  <button
                    type="button"
                    onClick={exportToPDF}
                    disabled={sortedCompanies.length === 0}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      darkMode
                        ? 'border-[#A7D7B5] text-[#A7D7B5] hover:bg-[#22392D]'
                        : 'border-[#164E3B] text-[#164E3B] hover:bg-[#E8F3EC]'
                    }`}
                  >
                    <FileText size={17} />
                    Export PDF
                  </button>
                </div>
              </div>

              {/* COMPANY CARDS */}
              {sortedCompanies.length > 0 ? (
                <div className="space-y-5">
                  {currentCompanies.map((company) => (
                    <div
                      key={company.company_number}
                      className={`rounded-2xl border p-5 shadow-sm transition hover:shadow-md sm:p-6 ${cardClass}`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h4 className={`break-words text-lg font-bold ${headingClass}`}>
                            {company.name}
                          </h4>

                          <p className={`mt-2 break-all text-sm ${mutedTextClass}`}>
                            CIN / LLPIN: {company.company_number}
                          </p>
                        </div>

                        <span className="rounded-full bg-[#E8F3EC] px-4 py-1.5 text-xs font-semibold text-[#164E3B]">
                          {company.status || 'Status unavailable'}
                        </span>
                      </div>

                      <div className={`my-5 border-t ${darkMode ? 'border-[#294638]' : 'border-[#D7EADF]'}`} />

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <p className={`text-xs ${mutedTextClass}`}>
                            <MapPin size={14} className="mr-1 inline" />
                            State
                          </p>

                          <p className={`mt-1 font-medium ${bodyTextClass}`}>
                            {company.state || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className={`text-xs ${mutedTextClass}`}>
                            Previous Company Name
                          </p>

                          <p className={`mt-1 break-words font-medium ${bodyTextClass}`}>
                            {company.old_name || 'No previous name'}
                          </p>
                        </div>

                        <div>
                          <p className={`text-xs ${mutedTextClass}`}>
                            <CalendarDays size={14} className="mr-1 inline" />
                            Incorporation Date
                          </p>

                          <p className={`mt-1 font-medium ${bodyTextClass}`}>
                            {company.incorporated || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className={`text-xs ${mutedTextClass}`}>
                            <IndianRupee size={14} className="mr-1 inline" />
                            Paid-up Capital
                          </p>

                          <p className={`mt-1 font-semibold ${headingClass}`}>
                            {formatCapital(company.paid_up_capital_inr)}
                          </p>
                        </div>
                      </div>

                      <div className={`mt-6 border-t pt-4 ${darkMode ? 'border-[#294638]' : 'border-[#D7EADF]'}`}>
                        <button
                          type="button"
                          onClick={() => setSelectedCompany(company)}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#164E3B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E]"
                        >
                          <Eye size={16} />
                          View Full Details
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* PAGINATION */}
                  {totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
                      <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((page) => page - 1)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 ${
                          darkMode
                            ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                            : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
                        }`}
                      >
                        <ChevronLeft size={17} />
                        Previous
                      </button>

                      <span className={`text-sm font-medium ${bodyTextClass}`}>
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((page) => page + 1)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 ${
                          darkMode
                            ? 'border-[#365744] text-[#A7D7B5] hover:bg-[#22392D]'
                            : 'border-[#D7EADF] text-[#164E3B] hover:bg-[#E8F3EC]'
                        }`}
                      >
                        Next
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className={`rounded-2xl border p-10 text-center ${cardClass}`}>
                  <Search
                    size={40}
                    className="mx-auto mb-4 text-[#78A98A]"
                  />

                  <h4 className={`text-lg font-bold ${headingClass}`}>
                    No Companies Found
                  </h4>

                  <p className={`mt-2 text-sm ${mutedTextClass}`}>
                    We couldn't find companies matching your search
                    or selected filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-xl bg-[#164E3B] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103D2E]"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      {/* DETAILS MODAL */}
      {selectedCompany && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedCompany(null)}
        >
          <div
            className={`max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-xl sm:p-8 ${
              darkMode
                ? 'border border-[#365744] bg-[#172820] text-white'
                : 'bg-white text-[#19352A]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#78A98A]">
                  COMPANY INFORMATION
                </p>

                <h2 className={`mt-2 text-xl font-bold ${headingClass}`}>
                  {selectedCompany.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCompany(null)}
                aria-label="Close details"
                className={`rounded-full p-2 ${
                  darkMode
                    ? 'text-gray-300 hover:bg-[#22392D]'
                    : 'text-gray-500 hover:bg-[#E8F3EC]'
                }`}
              >
                <X size={22} />
              </button>
            </div>

            <div className={`my-6 border-t ${darkMode ? 'border-[#294638]' : 'border-[#D7EADF]'}`} />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                ['Company Name', selectedCompany.name],
                ['CIN / LLPIN', selectedCompany.company_number],
                ['Previous Name', selectedCompany.old_name],
                ['Status', selectedCompany.status],
                ['State', selectedCompany.state],
                ['Incorporation Date', selectedCompany.incorporated],
                ['Paid-up Capital', formatCapital(selectedCompany.paid_up_capital_inr)],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className={`text-xs ${mutedTextClass}`}>
                    {label}
                  </p>

                  <p className={`mt-1 break-words font-medium ${bodyTextClass}`}>
                    {value || 'Not available'}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedCompany(null)}
              className="mt-8 w-full rounded-xl bg-[#164E3B] px-5 py-3 font-medium text-white transition hover:bg-[#103D2E]"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer
        className={`mt-12 border-t ${
          darkMode
            ? 'border-[#294638] bg-[#172820]'
            : 'border-[#D7EADF] bg-white'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 lg:px-8">
          <p className={`font-semibold ${headingClass}`}>
            CompanySearch
          </p>

          <p className={`mt-2 text-xs ${mutedTextClass}`}>
            Smart Indian Company Directory
          </p>

          <p className={`mt-3 text-xs ${mutedTextClass}`}>
            © 2026 CompanySearch. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
</CodeBlock>

### After replacing, test these features

1. Run `npm run dev`.
2. Search using a company name.
3. Try a previous company name.
4. Try a CIN or LLPIN.
5. Test state and status filters.
6. Test sorting and pagination.
7. Open View Full Details.
8. Switch between light and dark modes, then refresh.
9. Test CSV and PDF downloads.

**One important note:** Your `searchCompanies.js` and `useCompanies.js` files must still be present and working. This App.jsx uses them.

If you get any error, send me the screenshot or terminal message. We'll fix it before moving forward.

Next, we'll build **Step 29 — Company Statistics Dashboard with Charts**.

---
