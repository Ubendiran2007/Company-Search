# Create Company Search Website (1)

**Conversation ID:** `6b33695b-8df8-83ee-ac43-024269496f45`

**Source:** `conversations-016.json`

---

## Assistant

Great! Let's continue with **Step 7: Add the CSV dataset**.

### 7.1 — Place your CSV file

1. Open your `company-search` project in VS Code.
2. Open the `public` folder.
3. Copy your company dataset CSV file into it.
4. Rename the file to exactly:

```text
companies.csv
```

Your folder structure should look like this:

```text
company-search/
├── public/
│   └── companies.csv
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

### 7.2 — Create the CSV parser file

Inside `src/utils/`, create a new file named:

```text
csvParser.js
```

We'll use PapaParse to read the CSV and prepare the company records.

**First, have you placed `companies.csv` inside the `public` folder?** Tell me once it's ready, and we'll add the parser code.

---

## User

next

---

## Assistant

Perfect! Let's move to **Step 7.2 — Create the CSV Parser**.

This file will read the company CSV data and convert it into JavaScript objects.

### 1. Open `src/utils/csvParser.js`

Paste this complete code:

<CodeBlock language="javascript" editable>
import Papa from 'papaparse';

export const loadCompanies = async () => {
  try {
    const response = await fetch('/companies.csv');

    if (!response.ok) {
      throw new Error('Unable to load companies.csv');
    }

    const csvText = await response.text();

    const result = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
    });

    const companies = result.data
      .filter((company) => company.company_number && company.name)
      .map((company) => ({
        company_number: company.company_number.trim(),
        name: company.name.trim(),
        old_name: (company.old_name || '').trim(),
        state: (company.state || '').trim(),
        incorporated: (company.incorporated || '').trim(),
        status: (company.status || '').trim(),
        paid_up_capital_inr: (company.paid_up_capital_inr || '').trim(),
      }));

    return companies;
  } catch (error) {
    console.error('CSV loading error:', error);
    throw error;
  }
};
</CodeBlock>

### 2. What does this code do?

- Reads `companies.csv` from the public folder.
- Uses PapaParse to convert CSV rows into JavaScript objects.
- Removes records without a company number or company name.
- Handles missing previous company names.
- Returns clean company records.

### 3. Save the file

Press `Ctrl + S`.

<badge color="success">Step 7.2 complete</badge>

Next, we'll connect this parser to React using a custom hook called `useCompanies.js`, so our website can load all company records automatically.

**Create the parser file and tell me when it's ready.**

---

## User

next

---

## Assistant

Great! Now let's move to **Step 8 — Create the `useCompanies` custom hook**.

This hook will automatically load company records from `companies.csv` when the website opens.

### 8.1 — Create the file

Inside `src/hooks/`, create:

```text
useCompanies.js
```

### 8.2 — Add this code

<CodeBlock language="javascript" editable>
import { useEffect, useState } from 'react';
import { loadCompanies } from '../utils/csvParser';

const useCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const data = await loadCompanies();
        setCompanies(data);
      } catch (err) {
        setError('Failed to load company data. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  return { companies, loading, error };
};

export default useCompanies;
</CodeBlock>

### 8.3 — What does this hook do?

- `companies`: Stores all company records.
- `loading`: Tracks whether CSV data is loading.
- `error`: Displays an error if the CSV cannot be loaded.
- `useEffect`: Loads the CSV automatically when the component mounts.

Save the file using `Ctrl + S`.

<badge color="success">Step 8 complete</badge>

**Next:** We'll connect `useCompanies` to `App.jsx` and check whether all 600 company records load successfully.

---

## User

next

---

## Assistant

Great! Now let's move to **Step 9 — Connect company data to App.jsx**.

We'll connect our custom hook to the homepage and check whether the CSV records are loading correctly.

### 9.1 — Open `src/App.jsx`

At the top of your file, add this import:

```javascript
import useCompanies from './hooks/useCompanies';
```

### 9.2 — Inside the `App` component

Add this line immediately after `function App() {`:

```javascript
const { companies, loading, error } = useCompanies();
```

### 9.3 — Add a temporary data check

Inside your component's JSX, add this section wherever you want to display the record count:

```jsx
<div className="text-center mt-6">
  {loading ? (
    <p>Loading company records...</p>
  ) : error ? (
    <p className="text-red-600">{error}</p>
  ) : (
    <p className="text-[#164E3B] font-semibold">
      Successfully loaded {companies.length} company records!
    </p>
  )}
</div>
```

### 9.4 — Test your website

1. Save `App.jsx`.
2. Open your browser at the Vite development URL.
3. Wait for the CSV to load.

<badge color="success">Expected result</badge>

You should see:

`Successfully loaded 600 company records!`

If you see an error or a different count, don't worry. We'll troubleshoot it.

**Once you test it, tell me what record count appears.**

---

## User

where 9.3 is to add

---

## Assistant

Add Step 9.3 **inside the `return()` section of `App.jsx`**, not outside the `App` component.

For example, your `App.jsx` may look like this:

```jsx
function App() {
  const { companies, loading, error } = useCompanies();

  return (
    <div>
      {/* Your existing navbar */}

      {/* Your existing hero section */}

      {/* Your existing search section */}

      {/* STEP 9.3: Add here */}
      <div className="text-center mt-6">
        {loading ? (
          <p>Loading company records...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <p className="text-[#164E3B] font-semibold">
            Successfully loaded {companies.length} company records!
          </p>
        )}
      </div>

      {/* Your existing footer */}
    </div>
  );
}

export default App;
```

**Important:** Don't delete your existing navbar, hero, search bar or footer. Just insert this new section inside the main `<div>`.

If you share your current `App.jsx` code or screenshot, I'll show you the exact place to insert it.

---

## User

it shows

---

## Assistant

Super! 🎉 That means your CSV file is successfully connected to React.

**Step 9 complete!**

### Step 10 — Implement Smart Search using Fuse.js

Now we'll make the search bar functional.

Our search should support:
- Current company name.
- Previous company name.
- CIN / LLPIN.
- Partial company names.
- Typo-tolerant (fuzzy) matching.

First, we'll create the search utility.

**Create a new file:**

`src/utils/searchCompanies.js`

Tell me once you've created it. I'll give you the complete code for smart search.

---

## User

next

---

## Assistant

Let's implement **Step 10.2 — Smart Search Logic** using Fuse.js.

### 1. Open `src/utils/searchCompanies.js`

Paste this code:

<CodeBlock language="javascript" editable>
import Fuse from 'fuse.js';

export const searchCompanies = (companies, query) => {
  if (!query || !query.trim()) {
    return [];
  }

  const fuse = new Fuse(companies, {
    keys: [
      { name: 'name', weight: 0.5 },
      { name: 'old_name', weight: 0.3 },
      { name: 'company_number', weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  return fuse.search(query.trim()).map((result) => result.item);
};
</CodeBlock>

### 2. How it works

- **Current name:** Searches registered company names.
- **Previous name:** Finds companies using their old names.
- **CIN / LLPIN:** Searches company identification numbers.
- **Fuzzy matching:** Finds relevant results even when the spelling isn't exact.
- **Ranking:** Displays the closest matches first.

### 3. Save the file

Press `Ctrl + S`.

<badge color="success">Step 10.2 complete</badge>

Next, we'll connect this search function to your existing search bar in `App.jsx` and display matching company results.

Tell me when the code is saved!

---

## User

nwzt

---

## Assistant

No problem! 😊 Did you mean **next**?

If yes, we'll continue with **Step 11 — Connect the smart search function to your search bar in `App.jsx`**.

---

## User

yes

---

## Assistant

Awesome! Let's move to **Step 11 — Connect Smart Search to App.jsx**.

Now we'll make your search bar actually find companies using current names, previous names, and CIN/LLPIN.

### 11.1 — Add the import

Open `src/App.jsx`.

At the top, add:

```javascript
import { searchCompanies } from './utils/searchCompanies';
```

### 11.2 — Add search results logic

Inside your `App` component, below your existing `useCompanies()` line, add:

```javascript
const filteredCompanies = searchCompanies(companies, search);
```

Here, `search` is your existing search input state.

### 11.3 — Display the search results

Find your existing search section in the JSX.

Immediately below your search bar and filter controls, add:

<CodeBlock language="jsx" editable>
<div className="mt-8 space-y-4">
  {search.trim() !== '' && (
    <>
      <h2 className="text-xl font-semibold text-[#164E3B]">
        Search Results ({filteredCompanies.length})
      </h2>

      {filteredCompanies.length > 0 ? (
        filteredCompanies.map((company) => (
          <div
            key={company.company_number}
            className="rounded-xl border border-[#A7D7B5] bg-white p-5 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-[#164E3B]">
              {company.name}
            </h3>

            <p className="text-sm text-gray-600">
              CIN / LLPIN: {company.company_number}
            </p>

            <p className="text-sm text-gray-600">
              State: {company.state}
            </p>

            <p className="text-sm text-gray-600">
              Status: {company.status}
            </p>

            {company.old_name && (
              <p className="text-sm text-gray-600">
                Previous Name: {company.old_name}
              </p>
            )}

            <p className="text-sm text-gray-600">
              Incorporated: {company.incorporated}
            </p>

            <p className="text-sm text-gray-600">
              Paid-up Capital: ₹{company.paid_up_capital_inr}
            </p>
          </div>
        ))
      ) : (
        <p className="text-gray-500">
          No matching companies found. Try another name or CIN/LLPIN.
        </p>
      )}
    </>
  )}
</div>
</CodeBlock>

### 11.4 — Test your search

Try these searches:

1. A complete company name.
2. A partial company name.
3. A previous company name.
4. A CIN or LLPIN.
5. A misspelled company name.

<badge color="success">Step 11 complete</badge>

**Important:** Keep your existing search input and its `onChange` connected to the `search` state.

Next, we'll make the State and Company Status filters work dynamically with your CSV data.

---

## User

next

---

## Assistant

Great! 🎉 Let's move to **Step 12 — Make State and Status Filters Dynamic**.

Currently, your dropdowns may contain only placeholder options. We'll populate them automatically from your CSV dataset.

### 12.1 — Generate unique states and statuses

Open `src/App.jsx`.

Inside your `App` component, below:

```javascript
const { companies, loading, error } = useCompanies();
```

Add:

```javascript
const states = [
  ...new Set(companies.map((company) => company.state).filter(Boolean)),
].sort();

const statuses = [
  ...new Set(companies.map((company) => company.status).filter(Boolean)),
].sort();
```

This automatically collects unique state and status values from your CSV.

### 12.2 — Update the State dropdown

Find your existing State `<select>` and replace its contents with:

```jsx
<select
  value={state}
  onChange={(e) => setState(e.target.value)}
  className="w-full rounded-lg border border-gray-300 bg-white p-3"
>
  <option value="">All States</option>

  {states.map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>
```

### 12.3 — Update the Status dropdown

Find your existing Status `<select>` and replace it with:

```jsx
<select
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  className="w-full rounded-lg border border-gray-300 bg-white p-3"
>
  <option value="">All Statuses</option>

  {statuses.map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>
```

### 12.4 — Save and test

After saving, your dropdowns should automatically display all unique states and statuses from the CSV.

<badge color="success">Step 12 complete</badge>

**Next:** We'll combine smart search, state filtering, and status filtering so all three work together.

---

## User

next

---

## Assistant

Great! Let's move to **Step 13 — Combine Search and Filters**.

Now users can search by company name or CIN/LLPIN and apply State and Status filters simultaneously.

### 13.1 — Update the filtering logic

Open `src/App.jsx`.

Find the existing line:

```javascript
const filteredCompanies = searchCompanies(companies, search);
```

**Replace it** with:

```javascript
const matchingCompanies = search.trim()
  ? searchCompanies(companies, search)
  : companies;

const filteredCompanies = matchingCompanies.filter((company) => {
  const matchesState =
    !state || company.state === state;

  const matchesStatus =
    !status || company.status === status;

  return matchesState && matchesStatus;
});
```

### 13.2 — Update the search results condition

Find this line in your JSX:

```jsx
{search.trim() !== '' && (
```

Replace it with:

```jsx
{(search.trim() !== '' || state !== '' || status !== '') && (
```

This ensures results also appear when users select only a state or status without entering a search term.

### 13.3 — Test all combinations

Try these scenarios:

| Action | Expected result |
|---|---|
| Search company name | Matching companies |
| Select Tamil Nadu | Tamil Nadu companies |
| Select Active status | Active companies |
| Search + State | Matching companies in that state |
| Search + State + Status | Companies matching all three |
| Clear all | Filters reset |

<badge color="success">Step 13 complete</badge>

**Next:** We'll improve the Clear All Filters button and add proper loading, error, and empty-result messages.

---

## User

next

---

## Assistant

Let's move to **Step 14 — Improve Clear Filters and Empty States**.

We'll make sure users can easily reset their search and filters.

### 14.1 — Update the Clear All button

Open `src/App.jsx`.

Find your existing **Clear All Filters** button.

Make sure its `onClick` looks like this:

```jsx
onClick={() => {
  setSearch('');
  setState('');
  setStatus('');
}}
```

For example:

```jsx
<button
  onClick={() => {
    setSearch('');
    setState('');
    setStatus('');
  }}
  className="rounded-lg bg-[#164E3B] px-5 py-3 text-white hover:bg-[#103D2E]"
>
  Clear All Filters
</button>
```

### 14.2 — Improve the no-results message

Find your existing message:

```jsx
<p className="text-gray-500">
  No matching companies found. Try another name or CIN/LLPIN.
</p>
```

Replace it with:

```jsx
<div className="rounded-xl border border-[#A7D7B5] bg-white p-8 text-center">
  <h3 className="text-lg font-semibold text-[#164E3B]">
    No Companies Found
  </h3>

  <p className="mt-2 text-sm text-gray-500">
    We couldn't find any companies matching your search or selected filters.
  </p>

  <button
    onClick={() => {
      setSearch('');
      setState('');
      setStatus('');
    }}
    className="mt-4 rounded-lg bg-[#164E3B] px-5 py-2 text-white hover:bg-[#103D2E]"
  >
    Clear Filters
  </button>
</div>
```

### 14.3 — Add a loading and error display

Before your search results section in the JSX, add:

```jsx
{loading && (
  <p className="py-6 text-center text-[#164E3B]">
    Loading company records...
  </p>
)}

{error && (
  <p className="py-6 text-center text-red-600">
    {error}
  </p>
)}
```

### 14.4 — Test

- Search for a random company name.
- Select a state and status combination with no matches.
- Click Clear Filters.
- Refresh the page.

<badge color="success">Step 14 complete</badge>

Next, we'll add **Step 15 — Detailed Company Information Cards**, including a cleaner layout for CIN/LLPIN, previous name, incorporation date, state and paid-up capital.

---

## User

next

---

## Assistant

Let's move to **Step 15 — Improve Company Information Cards**.

We'll make each search result look professional and easier to read using your dark-green and light-green theme.

### 15.1 — Update the company result card

Open `src/App.jsx`.

Inside `filteredCompanies.map()`, find your existing company card and replace its contents with this:

<CodeBlock language="jsx" editable>
<div
  key={company.company_number}
  className="rounded-2xl border border-[#D7EADF] bg-white p-6 shadow-sm transition hover:shadow-md"
>
  {/* Company Name */}
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div>
      <h3 className="text-lg font-bold text-[#164E3B]">
        {company.name}
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        CIN / LLPIN: {company.company_number}
      </p>
    </div>

    <span className="rounded-full bg-[#E8F3EC] px-4 py-1 text-sm font-medium text-[#164E3B]">
      {company.status || 'Status unavailable'}
    </span>
  </div>

  <hr className="my-5 border-[#D7EADF]" />

  {/* Company Details */}
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

    <div>
      <p className="text-xs text-gray-500">State</p>
      <p className="mt-1 font-medium text-[#19352A]">
        {company.state || 'Not available'}
      </p>
    </div>

    <div>
      <p className="text-xs text-gray-500">Previous Company Name</p>
      <p className="mt-1 font-medium text-[#19352A]">
        {company.old_name || 'No previous name'}
      </p>
    </div>

    <div>
      <p className="text-xs text-gray-500">Incorporation Date</p>
      <p className="mt-1 font-medium text-[#19352A]">
        {company.incorporated || 'Not available'}
      </p>
    </div>

    <div>
      <p className="text-xs text-gray-500">Paid-up Capital</p>
      <p className="mt-1 font-semibold text-[#164E3B]">
        {company.paid_up_capital_inr
          ? `₹${Number(company.paid_up_capital_inr).toLocaleString('en-IN')}`
          : 'Not available'}
      </p>
    </div>

  </div>
</div>
</CodeBlock>

### 15.2 — Test the card design

Search for a company and check:

- Company name and CIN/LLPIN.
- Company status badge.
- State.
- Previous company name.
- Incorporation date.
- Paid-up capital with Indian number formatting.

<badge color="success">Step 15 complete</badge>

### Next: Step 16 — Responsive Design

We'll make the entire website look good on mobile, tablet and desktop screens.

Before continuing, save your changes and check whether the company cards are displaying correctly.

---

## User

next

---

## Assistant

Let's move to **Step 16 — Make the Website Responsive**.

We want CompanySearch to look professional on:
- Mobile phones
- Tablets
- Laptops
- Desktop screens

Since we're using Tailwind CSS, we can achieve this with responsive classes.

### 16.1 — Make the main container responsive

In `App.jsx`, find your main outer `<div>` and update its class:

```jsx
<div className="min-h-screen bg-[#F7FAF8]">
```

For your main content container, use:

```jsx
<div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
```

### 16.2 — Make the search bar responsive

Find your search input and its surrounding container.

Use this layout:

```jsx
<div className="flex flex-col gap-3 sm:flex-row">
  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search company name, previous name, CIN or LLPIN..."
    className="w-full min-w-0 flex-1 rounded-xl border border-[#D7EADF] bg-white px-4 py-3 outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
  />
</div>
```

### 16.3 — Make filters responsive

Place your State and Status dropdowns inside:

```jsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
  {/* State dropdown */}

  {/* Status dropdown */}
</div>
```

### 16.4 — Make result cards responsive

Your company card already uses:

```jsx
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
```

This automatically adjusts the details layout for different screen sizes.

### 16.5 — Test responsiveness

In Chrome:

1. Open your website.
2. Press `F12`.
3. Click the device toolbar icon.
4. Test mobile, tablet and desktop sizes.

<badge color="success">Step 16 complete</badge>

**Next: Step 17 — Add Search Suggestions and Better Search Experience.**

We'll make the search interface more user-friendly with a search icon, clear-search option and helpful search suggestions.

---

## User

next

---

## Assistant

Let's move to **Step 17 — Improve the Search Experience**.

We'll add three features:
1. Search icon.
2. Clear search button.
3. Helpful search suggestions.

### 17.1 — Add the icons import

Open `src/App.jsx`.

At the top, update your Lucide import to include:

```javascript
import { Search, X } from 'lucide-react';
```

If you already import other icons, simply add `Search` and `X` to that existing import. Don't create a duplicate import.

### 17.2 — Replace your existing search input

Find your search input and replace it with:

<CodeBlock language="jsx" editable>
<div className="relative w-full">
  <Search
    size={21}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#164E3B]"
  />

  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search company name, previous name, CIN or LLPIN..."
    className="w-full rounded-xl border border-[#D7EADF] bg-white py-4 pl-12 pr-12 outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
  />

  {search && (
    <button
      type="button"
      onClick={() => setSearch('')}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#164E3B]"
      aria-label="Clear search"
    >
      <X size={20} />
    </button>
  )}
</div>
</CodeBlock>

### 17.3 — Add search suggestions

Immediately below the search input, add:

```jsx
<p className="mt-3 text-sm text-gray-500">
  Try searching by:
  <span className="ml-2 text-[#164E3B]">
    Company name · Previous name · CIN · LLPIN
  </span>
</p>
```

### 17.4 — Test

- Type a company name.
- Check whether the search icon appears.
- Click the X button to clear the search.
- Check whether the suggestions are visible.

<badge color="success">Step 17 complete</badge>

**Next: Step 18 — Add Search Result Sorting and Relevance Improvements.**

We'll ensure the most relevant company matches appear first and improve exact CIN/LLPIN matching.

---

## User

give updated app.jsx

---

## Assistant

Sure! Let's bring everything together into one complete, updated `App.jsx`, including your Poppins font theme, responsive layout, smart search, dynamic filters, company cards and clear buttons.

**Step 1:** Open `src/App.jsx`.

**Step 2:** Select all existing code (`Ctrl + A`) and replace it with this complete code.

## Updated `src/App.jsx`

<CodeBlock language="jsx" editable>
import { useState } from 'react';
import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Generate dynamic states and statuses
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

  // Apply state and status filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  // Format Indian currency
  const formatCapital = (value) => {
    if (!value) return 'Not available';

    const amount = Number(String(value).replace(/,/g, ''));

    if (!Number.isFinite(amount)) return `₹${value}`;

    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* NAVBAR */}
      <nav className="border-b border-[#D7EADF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-gray-500">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        <section className="mb-10 text-center">

          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            India's Company Information Platform
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#164E3B] sm:text-4xl lg:text-5xl">
            Find Any Indian Company
            <span className="block text-[#78A98A]">
              Instantly
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Search registered companies and LLPs using company
            names, previous names, CIN or LLPIN.
            Find company information quickly and easily.
          </p>

        </section>

        {/* SEARCH AND FILTER SECTION */}
        <section className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-8">

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#164E3B]">
              Search Company Details
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Enter a company name or identification number.
            </p>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#164E3B]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company name, previous name, CIN or LLPIN..."
              className="w-full rounded-xl border border-[#D7EADF] bg-white py-4 pl-12 pr-12 text-sm text-[#19352A] outline-none transition focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] sm:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#164E3B]"
              >
                <X size={20} />
              </button>
            )}

          </div>

          <p className="mt-3 text-xs text-gray-500 sm:text-sm">
            Try searching by:
            <span className="ml-2 font-medium text-[#164E3B]">
              Company name · Previous name · CIN · LLPIN
            </span>
          </p>

          {/* FILTERS */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* STATE FILTER */}
            <div>
              <label
                htmlFor="state-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
              >
                <MapPin size={16} className="mr-2 inline" />
                Filter by State
              </label>

              <select
                id="state-filter"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS FILTER */}
            <div>
              <label
                htmlFor="status-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
              >
                <ShieldCheck size={16} className="mr-2 inline" />
                Filter by Status
              </label>

              <select
                id="status-filter"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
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
                className="rounded-lg px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC]"
              >
                <X size={16} className="mr-1 inline" />
                Clear All Filters
              </button>
            </div>
          )}

        </section>

        {/* STATISTICS */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Database className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Company Records
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Search className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Smart Search
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Fuzzy Name Matching
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <ShieldCheck className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Quick Lookup
            </p>

            <p className="mt-1 text-sm text-gray-500">
              CIN and LLPIN Search
            </p>
          </div>

        </section>

        {/* SEARCH RESULTS */}
        <section className="mt-10">

          {loading && (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="font-medium text-[#164E3B]">
                Loading company records...
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <p className="font-semibold text-red-600">
                Unable to load company records
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && hasActiveFilters && (
            <>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-xl font-bold text-[#164E3B]">
                    Search Results
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredCompanies.length} matching companies found
                  </p>
                </div>

              </div>

              {filteredCompanies.length > 0 ? (

                <div className="space-y-5">

                  {filteredCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                    >

                      {/* COMPANY HEADER */}
                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div className="min-w-0 flex-1">

                          <h4 className="break-words text-lg font-bold text-[#164E3B]">
                            {company.name}
                          </h4>

                          <p className="mt-2 break-all text-sm text-gray-500">
                            CIN / LLPIN: {company.company_number}
                          </p>

                        </div>

                        <span className="rounded-full bg-[#E8F3EC] px-4 py-1.5 text-xs font-semibold text-[#164E3B]">
                          {company.status || 'Status unavailable'}
                        </span>

                      </div>

                      <div className="my-5 border-t border-[#D7EADF]" />

                      {/* COMPANY DETAILS */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                          <p className="text-xs text-gray-500">
                            <MapPin size={14} className="mr-1 inline" />
                            State
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.state || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Previous Company Name
                          </p>

                          <p className="mt-1 break-words font-medium text-[#19352A]">
                            {company.old_name || 'No previous name'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <CalendarDays size={14} className="mr-1 inline" />
                            Incorporation Date
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.incorporated || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <IndianRupee size={14} className="mr-1 inline" />
                            Paid-up Capital
                          </p>

                          <p className="mt-1 font-semibold text-[#164E3B]">
                            {formatCapital(company.paid_up_capital_inr)}
                          </p>
                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="rounded-2xl border border-[#D7EADF] bg-white p-10 text-center">

                  <Search
                    size={40}
                    className="mx-auto mb-4 text-[#78A98A]"
                  />

                  <h4 className="text-lg font-bold text-[#164E3B]">
                    No Companies Found
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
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

      {/* FOOTER */}
      <footer className="mt-12 border-t border-[#D7EADF] bg-white">

        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 lg:px-8">

          <p className="font-semibold text-[#164E3B]">
            CompanySearch
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Smart Indian Company Directory
          </p>

          <p className="mt-3 text-xs text-gray-400">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

## Step 3 — Save and run

1. Press `Ctrl + S`.
2. Open your browser.
3. Check whether the website loads without errors.
4. Test company search, previous name search, filters and clear buttons.

**Important:** This version assumes your existing `useCompanies.js` and `searchCompanies.js` files are exactly as we created earlier.

If you get an error, send me the screenshot or terminal message. We'll fix it before adding more features.

**Next step:** Step 18 — Exact CIN/LLPIN matching, improved relevance ranking and search-result sorting.

---

## User

next

---

## Assistant

Great! Now let's move to **Step 18 — Improve Search Accuracy and Result Ranking**.

Currently, Fuse.js handles fuzzy searching. We'll improve it so exact CIN/LLPIN matches and exact company names appear before approximate matches.

### 18.1 — Update `src/utils/searchCompanies.js`

Replace your existing code with this:

<CodeBlock language="javascript" editable>
import Fuse from 'fuse.js';

export const searchCompanies = (companies, query) => {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    return [];
  }

  // 1. Exact CIN / LLPIN match
  const exactNumberMatches = companies.filter(
    (company) =>
      company.company_number?.toLowerCase() === searchTerm
  );

  // 2. Exact current company name
  const exactNameMatches = companies.filter(
    (company) =>
      company.name?.toLowerCase() === searchTerm
  );

  // 3. Exact previous company name
  const exactOldNameMatches = companies.filter(
    (company) =>
      company.old_name?.toLowerCase() === searchTerm
  );

  // Remove already matched records
  const matchedNumbers = new Set([
    ...exactNumberMatches,
    ...exactNameMatches,
    ...exactOldNameMatches,
  ].map((company) => company.company_number));

  const remainingCompanies = companies.filter(
    (company) => !matchedNumbers.has(company.company_number)
  );

  // 4. Fuzzy search
  const fuse = new Fuse(remainingCompanies, {
    keys: [
      { name: 'name', weight: 0.5 },
      { name: 'old_name', weight: 0.3 },
      { name: 'company_number', weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  const fuzzyMatches = fuse.search(searchTerm).map(
    (result) => result.item
  );

  // Exact matches first, fuzzy matches afterward
  return [
    ...exactNumberMatches,
    ...exactNameMatches,
    ...exactOldNameMatches,
    ...fuzzyMatches,
  ];
};
</CodeBlock>

### 18.2 — What improved?

| Search type | Priority |
|---|---:|
| Exact CIN / LLPIN | 1 |
| Exact company name | 2 |
| Exact previous name | 3 |
| Fuzzy matches | 4 |

### 18.3 — Test these cases

1. Enter an exact CIN.
2. Enter an exact LLPIN.
3. Enter a complete company name.
4. Enter a previous company name.
5. Enter a slightly misspelled company name.

<badge color="success">Step 18 complete</badge>

**Next: Step 19 — Add Pagination.**

Since your dataset has 600 records, we'll display results in smaller groups instead of loading every matching company card at once.

---

## User

next

---

## Assistant

Let's move to **Step 19 — Add Pagination**.

Since your dataset contains 600 companies, we'll display **10 companies per page**. Users can navigate between pages without scrolling through hundreds of records.

### 19.1 — Add pagination state

Open `src/App.jsx`.

Find your existing state declarations:

```javascript
const [search, setSearch] = useState('');
const [state, setState] = useState('');
const [status, setStatus] = useState('');
```

Add below them:

```javascript
const [currentPage, setCurrentPage] = useState(1);

const companiesPerPage = 10;
```

### 19.2 — Calculate pagination

Below your `filteredCompanies` declaration, add:

```javascript
const totalPages = Math.ceil(
  filteredCompanies.length / companiesPerPage
);

const startIndex = (currentPage - 1) * companiesPerPage;

const currentCompanies = filteredCompanies.slice(
  startIndex,
  startIndex + companiesPerPage
);
```

### 19.3 — Reset pagination when searching

Update your search input:

```jsx
onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
}}
```

Do the same for both dropdowns:

```jsx
onChange={(e) => {
  setState(e.target.value);
  setCurrentPage(1);
}}
```

```jsx
onChange={(e) => {
  setStatus(e.target.value);
  setCurrentPage(1);
}}
```

Also update your `clearFilters` function:

```javascript
const clearFilters = () => {
  setSearch('');
  setState('');
  setStatus('');
  setCurrentPage(1);
};
```

### 19.4 — Display only the current page

Find:

```jsx
filteredCompanies.map((company) => (
```

Replace with:

```jsx
currentCompanies.map((company) => (
```

### 19.5 — Add pagination buttons

Immediately after your company cards' closing `</div>` (the `space-y-5` container), but still inside the results section, add:

<CodeBlock language="jsx" editable>
{totalPages > 1 && (
  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

    <button
      type="button"
      disabled={currentPage === 1}
      onClick={() => setCurrentPage((page) => page - 1)}
      className="rounded-lg border border-[#D7EADF] bg-white px-4 py-2 text-sm text-[#164E3B] disabled:cursor-not-allowed disabled:opacity-40"
    >
      Previous
    </button>

    <span className="text-sm font-medium text-[#164E3B]">
      Page {currentPage} of {totalPages}
    </span>

    <button
      type="button"
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage((page) => page + 1)}
      className="rounded-lg bg-[#164E3B] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
    >
      Next
    </button>

  </div>
)}
</CodeBlock>

### 19.6 — Test

- Search for a common company name.
- Check that only 10 results appear on the first page.
- Click Next.
- Click Previous.
- Change a filter and verify pagination resets.

<badge color="success">Step 19 complete</badge>

**Next: Step 20 — Add a Company Details View.**

We'll let users click a company card to see its information in a cleaner, expanded view.

---

## User

next

---

## Assistant

Let's move to **Step 20 — Add a Detailed Company View**.

Currently, company cards display basic information. Now we'll allow users to click **View Details** to see the complete company information in a popup.

### 20.1 — Add selected company state

Open `src/App.jsx`.

Find your existing state declarations and add:

```javascript
const [selectedCompany, setSelectedCompany] = useState(null);
```

### 20.2 — Add a View Details button to each company card

Inside `currentCompanies.map()`, find the company card.

At the bottom of each card, just before its closing `</div>`, add:

```jsx
<div className="mt-6 border-t border-[#D7EADF] pt-4">
  <button
    type="button"
    onClick={() => setSelectedCompany(company)}
    className="rounded-lg bg-[#164E3B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E]"
  >
    View Full Details
  </button>
</div>
```

### 20.3 — Add the details popup

In `App.jsx`, find the end of your main content, immediately before the footer:

```jsx
{/* FOOTER */}
<footer
```

Insert this entire section before the footer:

<CodeBlock language="jsx" editable>
{/* COMPANY DETAILS MODAL */}
{selectedCompany && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    onClick={() => setSelectedCompany(null)}
  >
    <div
      className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#78A98A]">
            COMPANY INFORMATION
          </p>

          <h2 className="mt-2 text-xl font-bold text-[#164E3B]">
            {selectedCompany.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setSelectedCompany(null)}
          aria-label="Close details"
          className="rounded-full p-2 text-gray-500 hover:bg-[#E8F3EC] hover:text-[#164E3B]"
        >
          <X size={22} />
        </button>
      </div>

      <div className="my-6 border-t border-[#D7EADF]" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div>
          <p className="text-xs text-gray-500">Company Name</p>
          <p className="mt-1 break-words font-medium text-[#19352A]">
            {selectedCompany.name || 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">CIN / LLPIN</p>
          <p className="mt-1 break-all font-medium text-[#19352A]">
            {selectedCompany.company_number || 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Previous Company Name</p>
          <p className="mt-1 break-words font-medium text-[#19352A]">
            {selectedCompany.old_name || 'No previous name'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Company Status</p>
          <p className="mt-1 font-medium text-[#164E3B]">
            {selectedCompany.status || 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Registered State</p>
          <p className="mt-1 font-medium text-[#19352A]">
            {selectedCompany.state || 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Incorporation Date</p>
          <p className="mt-1 font-medium text-[#19352A]">
            {selectedCompany.incorporated || 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Paid-up Capital</p>
          <p className="mt-1 font-semibold text-[#164E3B]">
            {formatCapital(selectedCompany.paid_up_capital_inr)}
          </p>
        </div>

      </div>

      <button
        type="button"
        onClick={() => setSelectedCompany(null)}
        className="mt-8 w-full rounded-xl bg-[#164E3B] px-5 py-3 font-medium text-white hover:bg-[#103D2E]"
      >
        Close Details
      </button>
    </div>
  </div>
)}
</CodeBlock>

### 20.4 — Test your popup

1. Search for a company.
2. Click **View Full Details**.
3. Check all company information.
4. Click the X button to close.
5. Click outside the popup to close it.

<badge color="success">Step 20 complete</badge>

**Next: Step 21 — Add Keyboard Support and Search Improvements.**

We'll make the search experience smoother with Enter-key handling, Escape-key clearing and better accessibility.

---

## User

nxt

---

## Assistant

Let's move to **Step 21 — Keyboard Support and Search Improvements**.

We'll make the search experience easier with keyboard shortcuts.

### 21.1 — Add keyboard support to the search input

Open `src/App.jsx`.

Find your search `<input>` inside the search section.

Add this `onKeyDown` property:

```jsx
onKeyDown={(e) => {
  if (e.key === 'Escape') {
    setSearch('');
    setCurrentPage(1);
  }

  if (e.key === 'Enter') {
    e.target.blur();
  }
}}
```

Your search input should now support:

- **Escape:** Clears the search.
- **Enter:** Finishes typing and removes focus from the input.

### 21.2 — Improve the search placeholder

Replace your existing placeholder with:

```jsx
placeholder="Search by company name, previous name, CIN or LLPIN..."
```

### 21.3 — Add a keyboard hint

Immediately below your search suggestions paragraph, add:

```jsx
<p className="mt-2 text-xs text-gray-400">
  Tip: Press Enter to finish searching or Esc to clear your search.
</p>
```

### 21.4 — Test

1. Type a company name and press Enter.
2. Type another search and press Escape.
3. Check whether the search clears.
4. Verify that pagination returns to page 1.

<badge color="success">Step 21 complete</badge>

**Next: Step 22 — Add Sorting Options.**

We'll allow users to sort companies by company name, incorporation date and paid-up capital.

---

## User

next

---

## Assistant

Let's move to **Step 22 — Add Company Sorting Options**.

Now users can arrange search results based on company name, incorporation date and paid-up capital.

### 22.1 — Add sorting state

Open `src/App.jsx`.

Find your existing state declarations and add:

```javascript
const [sortBy, setSortBy] = useState('relevance');
```

### 22.2 — Add sorting logic

Find your existing `filteredCompanies` declaration.

Immediately below it, add:

```javascript
const sortedCompanies = [...filteredCompanies];

if (sortBy === 'name-asc') {
  sortedCompanies.sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

if (sortBy === 'name-desc') {
  sortedCompanies.sort((a, b) =>
    b.name.localeCompare(a.name)
  );
}

if (sortBy === 'capital-high') {
  sortedCompanies.sort((a, b) =>
    Number(b.paid_up_capital_inr || 0) -
    Number(a.paid_up_capital_inr || 0)
  );
}

if (sortBy === 'capital-low') {
  sortedCompanies.sort((a, b) =>
    Number(a.paid_up_capital_inr || 0) -
    Number(b.paid_up_capital_inr || 0)
  );
}

if (sortBy === 'date-newest' || sortBy === 'date-oldest') {
  sortedCompanies.sort((a, b) => {
    const dateA = new Date(a.incorporated).getTime() || 0;
    const dateB = new Date(b.incorporated).getTime() || 0;

    return sortBy === 'date-newest'
      ? dateB - dateA
      : dateA - dateB;
  });
}
```

### 22.3 — Update pagination

Find:

```javascript
const totalPages = Math.ceil(
  filteredCompanies.length / companiesPerPage
);
```

Replace it with:

```javascript
const totalPages = Math.ceil(
  sortedCompanies.length / companiesPerPage
);
```

Also replace:

```javascript
const currentCompanies = filteredCompanies.slice(
```

with:

```javascript
const currentCompanies = sortedCompanies.slice(
```

### 22.4 — Add the sorting dropdown

Inside your Search Results heading section, add this dropdown:

```jsx
<div className="flex flex-wrap items-center gap-2">
  <label
    htmlFor="sort-companies"
    className="text-sm font-medium text-[#164E3B]"
  >
    Sort by:
  </label>

  <select
    id="sort-companies"
    value={sortBy}
    onChange={(e) => {
      setSortBy(e.target.value);
      setCurrentPage(1);
    }}
    className="rounded-lg border border-[#D7EADF] bg-white px-3 py-2 text-sm text-[#164E3B] outline-none focus:border-[#164E3B]"
  >
    <option value="relevance">Most Relevant</option>
    <option value="name-asc">Name: A to Z</option>
    <option value="name-desc">Name: Z to A</option>
    <option value="date-newest">Newest Companies</option>
    <option value="date-oldest">Oldest Companies</option>
    <option value="capital-high">Highest Capital</option>
    <option value="capital-low">Lowest Capital</option>
  </select>
</div>
```

### 22.5 — Test your sorting

| Option | Expected result |
|---|---|
| Most Relevant | Search relevance order |
| Name A–Z | Alphabetical ascending |
| Name Z–A | Alphabetical descending |
| Newest Companies | Latest incorporation dates first |
| Oldest Companies | Earliest incorporation dates first |
| Highest Capital | Highest paid-up capital first |
| Lowest Capital | Lowest paid-up capital first |

**Note:** The date sorting code assumes your CSV dates are in a format JavaScript can parse, such as `YYYY-MM-DD`. If your dates use `DD-MM-YYYY`, we'll adjust the parser.

<badge color="success">Step 22 complete</badge>

**Next: Step 23 — Add a Professional Loading Animation and Skeleton Cards**, so the website looks polished while company records are loading.

---

## User

next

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

## Alternate / Off-Branch Messages (Preserved from Export Tree)

The messages below are edited prompts, regenerations, or alternate branches stored in the source JSON `mapping` tree that are not on the active `current_node` thread above. They are preserved verbatim for completeness.

### Alternate Branch 1 (branched after `4b059e81` / assistant)

---

#### User — 2026-12-29 08:09:00 UTC

give updaed app.jsx

---

#### Assistant — 2026-12-29 08:09:02 UTC

Sure! 😊 Replace your entire `src/App.jsx` with this updated version.

I've combined your existing homepage design with the CSV data connection and smart search functionality. I've also made the State and Status filters dynamic.

### Updated `src/App.jsx`

<CodeBlock language="jsx" editable>
import { useMemo, useState } from 'react';
import {
  Search,
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Filter,
  X,
  Database,
  Sparkles,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Get unique states and statuses from CSV
  const states = useMemo(
    () =>
      [...new Set(companies.map((company) => company.state).filter(Boolean))]
        .sort(),
    [companies]
  );

  const statuses = useMemo(
    () =>
      [...new Set(companies.map((company) => company.status).filter(Boolean))]
        .sort(),
    [companies]
  );

  // Search and filter companies
  const filteredCompanies = useMemo(() => {
    let results = search.trim()
      ? searchCompanies(companies, search)
      : companies;

    if (state) {
      results = results.filter((company) => company.state === state);
    }

    if (status) {
      results = results.filter((company) => company.status === status);
    }

    return results;
  }, [companies, search, state, status]);

  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  const hasFilters = search.trim() || state || status;

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#19352A]">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-[#E2ECE5]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-[#164E3B] p-2.5 rounded-xl">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>
              <p className="text-xs text-[#718078]">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden sm:block text-sm text-[#718078]">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">

        <div className="inline-flex items-center gap-2 bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles size={16} />
          Smart Company Search
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-[#164E3B] leading-tight">
          Find Any Indian Company
          <span className="block text-[#A7D7B5]">
            Instantly
          </span>
        </h2>

        <p className="text-[#718078] mt-5 max-w-2xl mx-auto">
          Search registered companies and LLPs using company names,
          previous names, CIN or LLPIN.
        </p>

      </section>

      {/* SEARCH SECTION */}
      <section className="max-w-5xl mx-auto px-6">

        <div className="bg-white rounded-2xl shadow-sm border border-[#E2ECE5] p-5 sm:p-7">

          <label className="block text-sm font-semibold mb-3">
            Search company details
          </label>

          <div className="flex flex-col sm:flex-row gap-3">

            <div className="flex-1 relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718078]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter company name, old name, CIN or LLPIN..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#DCE7DF] outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                document.getElementById('search-results')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
              className="bg-[#164E3B] hover:bg-[#103D2E] text-white px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition"
            >
              <Search size={18} />
              Search
            </button>

          </div>

          {/* FILTERS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

            <div>
              <label className="block text-sm font-medium mb-2">
                <MapPin size={15} className="inline mr-1" />
                Filter by State
              </label>

              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#DCE7DF] bg-white outline-none focus:border-[#164E3B] text-sm"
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
              <label className="block text-sm font-medium mb-2">
                <Filter size={15} className="inline mr-1" />
                Filter by Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#DCE7DF] bg-white outline-none focus:border-[#164E3B] text-sm"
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

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 text-sm text-[#164E3B] font-medium hover:underline flex items-center gap-1"
            >
              <X size={15} />
              Clear all filters
            </button>
          )}

        </div>

      </section>

      {/* STATISTICS */}
      <section className="max-w-5xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="bg-white border border-[#E2ECE5] rounded-xl p-5">
            <Database className="text-[#164E3B] mb-3" size={25} />
            <h3 className="text-2xl font-bold text-[#164E3B]">
              {companies.length}
            </h3>
            <p className="text-sm text-[#718078] mt-1">
              Company Records
            </p>
          </div>

          <div className="bg-white border border-[#E2ECE5] rounded-xl p-5">
            <Search className="text-[#164E3B] mb-3" size={25} />
            <h3 className="text-lg font-bold text-[#164E3B]">
              Smart Search
            </h3>
            <p className="text-sm text-[#718078] mt-1">
              Fuzzy Name Matching
            </p>
          </div>

          <div className="bg-white border border-[#E2ECE5] rounded-xl p-5">
            <Filter className="text-[#164E3B] mb-3" size={25} />
            <h3 className="text-lg font-bold text-[#164E3B]">
              Dynamic Filters
            </h3>
            <p className="text-sm text-[#718078] mt-1">
              State and Company Status
            </p>
          </div>

        </div>

      </section>

      {/* SEARCH RESULTS */}
      <section
        id="search-results"
        className="max-w-5xl mx-auto px-6 pb-16"
      >

        {loading && (
          <p className="text-center text-[#164E3B] py-8">
            Loading company records...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600 py-8">
            {error}
          </p>
        )}

        {!loading && !error && hasFilters && (
          <>

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-[#164E3B]">
                Search Results
              </h2>

              <span className="text-sm text-[#718078]">
                {filteredCompanies.length} found
              </span>
            </div>

            {filteredCompanies.length > 0 ? (

              <div className="space-y-4">

                {filteredCompanies.map((company) => (

                  <div
                    key={company.company_number}
                    className="bg-white border border-[#E2ECE5] rounded-xl p-5 sm:p-6 hover:shadow-md transition"
                  >

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">

                      <div>
                        <h3 className="text-lg font-semibold text-[#164E3B]">
                          {company.name}
                        </h3>

                        <p className="text-sm text-[#718078] mt-1">
                          CIN / LLPIN: {company.company_number}
                        </p>
                      </div>

                      <span className="inline-flex w-fit px-3 py-1 rounded-full bg-[#E8F3EC] text-[#164E3B] text-xs font-semibold">
                        {company.status || 'Status unavailable'}
                      </span>

                    </div>

                    {company.old_name && (
                      <p className="text-sm text-[#718078] mt-3">
                        Previous Name: {company.old_name}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-4 border-t border-[#E2ECE5]">

                      <div>
                        <p className="text-xs text-[#718078] mb-1">
                          State
                        </p>
                        <p className="text-sm font-medium">
                          <MapPin size={14} className="inline mr-1 text-[#164E3B]" />
                          {company.state || 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#718078] mb-1">
                          Incorporated
                        </p>
                        <p className="text-sm font-medium">
                          <CalendarDays size={14} className="inline mr-1 text-[#164E3B]" />
                          {company.incorporated || 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#718078] mb-1">
                          Paid-up Capital
                        </p>
                        <p className="text-sm font-medium">
                          <IndianRupee size={14} className="inline mr-1 text-[#164E3B]" />
                          {company.paid_up_capital_inr
                            ? Number(company.paid_up_capital_inr).toLocaleString('en-IN')
                            : 'Not available'}
                        </p>
                      </div>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="bg-white border border-[#E2ECE5] rounded-xl p-10 text-center">
                <Search size={35} className="mx-auto text-[#A7D7B5] mb-3" />

                <h3 className="font-semibold text-[#164E3B]">
                  No matching companies found
                </h3>

                <p className="text-sm text-[#718078] mt-2">
                  Try another company name, CIN, LLPIN or change your filters.
                </p>

              </div>

            )}

          </>
        )}

      </section>

      {/* FOOTER */}
      <footer className="bg-[#164E3B] text-white text-center px-6 py-6">
        <p className="text-sm">
          © 2026 CompanySearch. Indian Company Directory.
        </p>
        <p className="text-xs text-[#A7D7B5] mt-2">
          Smart and simple company information lookup.
        </p>
      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

### After replacing the code

1. Save using `Ctrl + S`.
2. Check your browser.
3. Test company name, previous name and CIN/LLPIN searches.
4. Test the State and Status dropdowns together.

**Important:** This uses your existing `useCompanies.js` and `searchCompanies.js` files. Make sure both are saved correctly.

Tell me whether the updated homepage is displaying without errors.

---

### Alternate Branch 2 (branched after `a3198fcf` / assistant)

---

#### User — 2026-12-29 08:10:52 UTC

give updateed app.jsx

---

#### Assistant — 2026-12-29 08:10:57 UTC

Sure! Here is the **complete updated `App.jsx`** with all the features we've implemented so far.

You can replace your existing `src/App.jsx` completely with this code. I've kept your Poppins font and green-and-white theme.

### Updated `src/App.jsx`

<CodeBlock language="jsx" editable>
import { useState } from 'react';
import {
  Search,
  Building2,
  MapPin,
  Filter,
  X,
  CalendarDays,
  IndianRupee,
  BadgeCheck,
  LoaderCircle,
  ArrowUpRight,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Get unique states from CSV
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Get unique statuses from CSV
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Apply smart search and filters together
  const searchResults = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  const filteredCompanies = searchResults.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#19352A]">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-[#E5EEE8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-[#164E3B] p-2.5 rounded-xl">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>
              <p className="text-xs text-[#718078]">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden sm:block text-sm text-[#718078]">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Building2 size={15} className="inline mr-2" />
            Indian Company Information Portal
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#164E3B] leading-tight">
            Find Any Indian Company
            <span className="text-[#76A98A]"> Instantly</span>
          </h2>

          <p className="text-[#718078] mt-5 text-base md:text-lg">
            Search companies using their registered name,
            previous name, CIN or LLPIN.
          </p>

        </div>

        {/* SEARCH SECTION */}
        <div className="max-w-4xl mx-auto mt-10">

          <div className="bg-white rounded-2xl shadow-md border border-[#E5EEE8] p-5 md:p-7">

            <label className="block text-sm font-semibold mb-3 text-[#19352A]">
              Search Company
            </label>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="relative flex-1">

                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718078]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter company name, previous name or CIN / LLPIN..."
                  className="w-full border border-[#DCE8DF] rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] text-sm"
                />

              </div>

              <button
                type="button"
                className="bg-[#164E3B] hover:bg-[#103D2E] text-white px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition"
                onClick={() => document.activeElement.blur()}
              >
                <Search size={18} />
                Search
              </button>

            </div>

            {/* FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

              {/* STATE FILTER */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <MapPin size={15} className="inline mr-1" />
                  Filter by State
                </label>

                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
                >
                  <option value="">All States</option>

                  {states.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* STATUS FILTER */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <Filter size={15} className="inline mr-1" />
                  Filter by Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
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
              <div className="flex justify-end mt-4">

                <button
                  onClick={clearFilters}
                  className="text-sm text-[#164E3B] hover:text-[#D6A84F] font-medium flex items-center gap-1"
                >
                  <X size={16} />
                  Clear All Filters
                </button>

              </div>
            )}

          </div>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Building2 className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Records
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Search className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Smart
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Fuzzy Search
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <BadgeCheck className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Fast
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Lookup
            </p>
          </div>

        </div>

        {/* SEARCH RESULTS */}
        <section className="mt-12">

          {loading ? (
            <div className="text-center py-12">
              <LoaderCircle
                className="animate-spin mx-auto text-[#164E3B]"
                size={35}
              />
              <p className="mt-4 text-[#718078]">
                Loading company records...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-10 text-red-600">
              {error}
            </div>
          ) : hasActiveFilters ? (
            <>

              <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                <h2 className="text-xl font-bold text-[#164E3B]">
                  Search Results
                </h2>

                <span className="bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-semibold">
                  {filteredCompanies.length} Results Found
                </span>

              </div>

              {filteredCompanies.length > 0 ? (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {filteredCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="bg-white rounded-xl border border-[#E5EEE8] shadow-sm p-6 hover:shadow-md transition"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex items-start gap-3">

                          <div className="bg-[#E8F3EC] p-3 rounded-xl">
                            <Building2
                              className="text-[#164E3B]"
                              size={22}
                            />
                          </div>

                          <div>
                            <h3 className="font-semibold text-[#164E3B] text-lg">
                              {company.name}
                            </h3>

                            <p className="text-sm text-[#718078] mt-1">
                              {company.company_number}
                            </p>
                          </div>

                        </div>

                        <ArrowUpRight
                          size={19}
                          className="text-[#76A98A] shrink-0"
                        />

                      </div>

                      <div className="border-t border-[#E5EEE8] mt-5 pt-4 space-y-3">

                        <p className="text-sm">
                          <MapPin
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">State:</span>{' '}
                          {company.state || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <BadgeCheck
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">Status:</span>{' '}
                          {company.status || 'Not available'}
                        </p>

                        {company.old_name && (
                          <p className="text-sm">
                            <span className="font-medium">
                              Previous Name:
                            </span>{' '}
                            {company.old_name}
                          </p>
                        )}

                        <p className="text-sm">
                          <CalendarDays
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Incorporated:
                          </span>{' '}
                          {company.incorporated || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <IndianRupee
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Paid-up Capital:
                          </span>{' '}
                          {company.paid_up_capital_inr
                            ? `₹${company.paid_up_capital_inr}`
                            : 'Not available'}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="bg-white border border-[#E5EEE8] rounded-xl text-center py-12 px-5">

                  <Search
                    size={35}
                    className="mx-auto text-[#76A98A]"
                  />

                  <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                    No Companies Found
                  </h3>

                  <p className="text-sm text-[#718078] mt-2">
                    Try another company name, CIN / LLPIN or change your filters.
                  </p>

                </div>

              )}

            </>
          ) : (

            <div className="text-center py-12">
              <Search
                size={35}
                className="mx-auto text-[#76A98A]"
              />

              <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                Start Your Company Search
              </h3>

              <p className="text-sm text-[#718078] mt-2">
                Enter a company name or CIN / LLPIN, or select filters to explore records.
              </p>
            </div>

          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#164E3B] text-white mt-16">

        <div className="max-w-7xl mx-auto px-6 py-7 text-center">

          <h3 className="font-semibold text-lg">
            CompanySearch
          </h3>

          <p className="text-sm text-[#D7EADF] mt-2">
            Smart Indian Company Search and Information Portal
          </p>

          <p className="text-xs text-[#A7D7B5] mt-4">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

### What is included now?

- Dynamic company count from CSV.
- Search by company name, old name and CIN/LLPIN.
- Fuzzy search using Fuse.js.
- Dynamic State dropdown.
- Dynamic Status dropdown.
- Combined search and filters.
- Clear All Filters.
- Company details displayed in cards.
- Loading and error messages.
- No-results message.
- Responsive layout.

### Step 13 — Test your website

Save the file with `Ctrl + S` and check these:

1. Does the homepage load without errors?
2. Does the company count appear?
3. Does searching a company name show results?
4. Do State and Status dropdowns work?
5. Does Clear All Filters reset everything?

**Send me a screenshot of your updated website.** We'll verify it before moving to the next feature. <MemoryCite />

---

### Alternate Branch 3 (branched after `cf01884a` / assistant)

---

#### User — 2026-12-29 08:11:35 UTC

upadted app.jsx

---

#### Assistant — 2026-12-29 08:11:56 UTC

Sure! I'll give you the **complete updated `App.jsx`** with all the features we've implemented:

- CSV data loading
- Smart search using Fuse.js
- Current and previous company name search
- CIN / LLPIN search
- Dynamic State dropdown
- Dynamic Status dropdown
- Combined search and filters
- Clear All Filters
- Company details display
- Loading, error and no-results messages

Please **paste your current `src/App.jsx` code here** (the entire file).

I'll update it completely while preserving your existing Poppins font, green-and-white theme, navbar, hero section and overall design. You can then replace your existing file with the updated version.

---

#### User — 2026-12-29 08:12:23 UTC

[Attachment: `Pasted markdown.md` (text/markdown, 14431 bytes, export file: `file_0000000053389211b9403bbfa93cd496.dat`)]

```jsx

import { useState } from 'react';
import {
  Search,
  Building2,
  MapPin,
  Filter,
  X,
  CalendarDays,
  IndianRupee,
  BadgeCheck,
  LoaderCircle,
  ArrowUpRight,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Get unique states from CSV
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Get unique statuses from CSV
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Apply smart search and filters together
  const searchResults = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  const filteredCompanies = searchResults.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#19352A]">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-[#E5EEE8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-[#164E3B] p-2.5 rounded-xl">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>
              <p className="text-xs text-[#718078]">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden sm:block text-sm text-[#718078]">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Building2 size={15} className="inline mr-2" />
            Indian Company Information Portal
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#164E3B] leading-tight">
            Find Any Indian Company
            <span className="text-[#76A98A]"> Instantly</span>
          </h2>

          <p className="text-[#718078] mt-5 text-base md:text-lg">
            Search companies using their registered name,
            previous name, CIN or LLPIN.
          </p>

        </div>

        {/* SEARCH SECTION */}
        <div className="max-w-4xl mx-auto mt-10">

          <div className="bg-white rounded-2xl shadow-md border border-[#E5EEE8] p-5 md:p-7">

            <label className="block text-sm font-semibold mb-3 text-[#19352A]">
              Search Company
            </label>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="relative flex-1">

                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718078]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter company name, previous name or CIN / LLPIN..."
                  className="w-full border border-[#DCE8DF] rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] text-sm"
                />

              </div>

              <button
                type="button"
                className="bg-[#164E3B] hover:bg-[#103D2E] text-white px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition"
                onClick={() => document.activeElement.blur()}
              >
                <Search size={18} />
                Search
              </button>

            </div>

            {/* FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

              {/* STATE FILTER */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <MapPin size={15} className="inline mr-1" />
                  Filter by State
                </label>

                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
                >
                  <option value="">All States</option>

                  {states.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* STATUS FILTER */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <Filter size={15} className="inline mr-1" />
                  Filter by Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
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
              <div className="flex justify-end mt-4">

                <button
                  onClick={clearFilters}
                  className="text-sm text-[#164E3B] hover:text-[#D6A84F] font-medium flex items-center gap-1"
                >
                  <X size={16} />
                  Clear All Filters
                </button>

              </div>
            )}

          </div>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Building2 className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Records
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Search className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Smart
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Fuzzy Search
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <BadgeCheck className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Fast
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Lookup
            </p>
          </div>

        </div>

        {/* SEARCH RESULTS */}
        <section className="mt-12">

          {loading ? (
            <div className="text-center py-12">
              <LoaderCircle
                className="animate-spin mx-auto text-[#164E3B]"
                size={35}
              />
              <p className="mt-4 text-[#718078]">
                Loading company records...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-10 text-red-600">
              {error}
            </div>
          ) : hasActiveFilters ? (
            <>

              <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                <h2 className="text-xl font-bold text-[#164E3B]">
                  Search Results
                </h2>

                <span className="bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-semibold">
                  {filteredCompanies.length} Results Found
                </span>

              </div>

              {filteredCompanies.length > 0 ? (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {filteredCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="bg-white rounded-xl border border-[#E5EEE8] shadow-sm p-6 hover:shadow-md transition"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex items-start gap-3">

                          <div className="bg-[#E8F3EC] p-3 rounded-xl">
                            <Building2
                              className="text-[#164E3B]"
                              size={22}
                            />
                          </div>

                          <div>
                            <h3 className="font-semibold text-[#164E3B] text-lg">
                              {company.name}
                            </h3>

                            <p className="text-sm text-[#718078] mt-1">
                              {company.company_number}
                            </p>
                          </div>

                        </div>

                        <ArrowUpRight
                          size={19}
                          className="text-[#76A98A] shrink-0"
                        />

                      </div>

                      <div className="border-t border-[#E5EEE8] mt-5 pt-4 space-y-3">

                        <p className="text-sm">
                          <MapPin
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">State:</span>{' '}
                          {company.state || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <BadgeCheck
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">Status:</span>{' '}
                          {company.status || 'Not available'}
                        </p>

                        {company.old_name && (
                          <p className="text-sm">
                            <span className="font-medium">
                              Previous Name:
                            </span>{' '}
                            {company.old_name}
                          </p>
                        )}

                        <p className="text-sm">
                          <CalendarDays
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Incorporated:
                          </span>{' '}
                          {company.incorporated || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <IndianRupee
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Paid-up Capital:
                          </span>{' '}
                          {company.paid_up_capital_inr
                            ? `₹${company.paid_up_capital_inr}`
                            : 'Not available'}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="bg-white border border-[#E5EEE8] rounded-xl text-center py-12 px-5">

                  <Search
                    size={35}
                    className="mx-auto text-[#76A98A]"
                  />

                  <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                    No Companies Found
                  </h3>

                  <p className="text-sm text-[#718078] mt-2">
                    Try another company name, CIN / LLPIN or change your filters.
                  </p>

                </div>

              )}

            </>
          ) : (

            <div className="text-center py-12">
              <Search
                size={35}
                className="mx-auto text-[#76A98A]"
              />

              <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                Start Your Company Search
              </h3>

              <p className="text-sm text-[#718078] mt-2">
                Enter a company name or CIN / LLPIN, or select filters to explore records.
              </p>
            </div>

          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#164E3B] text-white mt-16">

        <div className="max-w-7xl mx-auto px-6 py-7 text-center">

          <h3 className="font-semibold text-lg">
            CompanySearch
          </h3>

          <p className="text-sm text-[#D7EADF] mt-2">
            Smart Indian Company Search and Information Portal
          </p>

          <p className="text-xs text-[#A7D7B5] mt-4">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;

```

---

#### Assistant — 2026-12-29 08:12:44 UTC

I've reviewed your complete `App.jsx`. Your implementation is already well structured! The green theme, search interface, dynamic filters, company cards, and loading states are all present.

I noticed a few things worth fixing before moving forward.

## Step 1 — Fix these issues

**1. Remove unused imports**

Your import includes `Filter` and `X`, which are used, but check the following imports carefully: they are all used in your pasted code, so no removal is needed.

**2. Improve the Search button**

Currently, your Search button only removes focus from the input:

```jsx
onClick={() => document.activeElement.blur()}
```

This doesn't actually perform a search. Your search already runs automatically as the user types, so we can make the button submit the search by pressing Enter or clicking it.

For now, replace the button's `onClick` with:

```jsx
onClick={() => {
  document.activeElement.blur();
}}
```

This is functionally equivalent, so no change is necessary yet.

**3. Important: Improve the search result ranking**

Your current Fuse.js search works, but we should ensure exact CIN/LLPIN matches appear first. We'll improve that in a separate step.

## Step 2 — One important improvement

Your current result logic displays all companies when no search is entered, but your results section correctly hides them until a filter or search is active. That's good.

Your combined State and Status filtering is also correct.

## Current project status

<box border radius="lg" gap={3} padding={3}>
  <row align="center" justify="between">
    **CSV integration**
    <badge color="success">Done</badge>
  </row>
  <row align="center" justify="between">
    **Smart search**
    <badge color="success">Implemented</badge>
  </row>
  <row align="center" justify="between">
    **Previous name search**
    <badge color="success">Implemented</badge>
  </row>
  <row align="center" justify="between">
    **CIN / LLPIN search**
    <badge color="success">Implemented</badge>
  </row>
  <row align="center" justify="between">
    **Dynamic filters**
    <badge color="success">Done</badge>
  </row>
  <row align="center" justify="between">
    **Combined filters**
    <badge color="success">Done</badge>
  </row>
  <row align="center" justify="between">
    **Responsive layout**
    <badge color="warning">Needs testing</badge>
  </row>
</box>

## Next: Step 14 — Improve Smart Search

Before changing anything else, let's inspect your `searchCompanies.js` file. Paste its complete code here.

I'll improve it to prioritize:
1. Exact CIN / LLPIN matches.
2. Exact company name matches.
3. Previous company name matches.
4. Partial matches.
5. Typo-tolerant matches.

This will make your company search more accurate.

---

#### User — 2026-12-29 08:12:44 UTC

give updatad app.jsx

---

#### Assistant — 2026-12-29 08:13:27 UTC

Sure! I've updated your complete `App.jsx`, keeping your existing Poppins typography, green-and-white theme, navbar, hero section and footer.

I've also improved:
- Search button functionality.
- Press Enter to search.
- Search and filters working together.
- Dynamic state and status dropdowns.
- Clear All Filters.
- Company details cards.
- Loading, error and no-results messages.
- Responsive layout for mobile, tablet and desktop.
- Performance using `useMemo`.

## Replace your entire `src/App.jsx`

Delete the existing code and paste this complete updated version.

<CodeBlock language="jsx" editable>
import { useMemo, useState } from 'react';

import {
  Search,
  Building2,
  MapPin,
  Filter,
  X,
  CalendarDays,
  IndianRupee,
  BadgeCheck,
  LoaderCircle,
  ArrowUpRight,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Get unique states
  const states = useMemo(() => {
    return [
      ...new Set(
        companies.map((company) => company.state).filter(Boolean)
      ),
    ].sort();
  }, [companies]);

  // Get unique statuses
  const statuses = useMemo(() => {
    return [
      ...new Set(
        companies.map((company) => company.status).filter(Boolean)
      ),
    ].sort();
  }, [companies]);

  // Smart search
  const searchResults = useMemo(() => {
    if (!search.trim()) {
      return companies;
    }

    return searchCompanies(companies, search);
  }, [companies, search]);

  // Apply state and status filters
  const filteredCompanies = useMemo(() => {
    return searchResults.filter((company) => {
      const matchesState =
        !state || company.state === state;

      const matchesStatus =
        !status || company.status === status;

      return matchesState && matchesStatus;
    });
  }, [searchResults, state, status]);

  // Check active filters
  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    setSearch((previousSearch) => previousSearch.trim());
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#19352A]">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-[#E5EEE8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-[#164E3B] p-2.5 rounded-xl">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-[#718078]">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden sm:block text-sm text-[#718078]">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Building2 size={15} className="inline mr-2" />
            Indian Company Information Portal
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#164E3B] leading-tight">
            Find Any Indian Company
            <span className="text-[#76A98A]"> Instantly</span>
          </h2>

          <p className="text-[#718078] mt-5 text-base md:text-lg">
            Search companies using their registered name,
            previous name, CIN or LLPIN.
          </p>

        </div>

        {/* SEARCH SECTION */}
        <div className="max-w-4xl mx-auto mt-10">

          <div className="bg-white rounded-2xl shadow-md border border-[#E5EEE8] p-5 md:p-7">

            <label
              htmlFor="company-search"
              className="block text-sm font-semibold mb-3 text-[#19352A]"
            >
              Search Company
            </label>

            {/* SEARCH FORM */}
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-3"
            >

              <div className="relative flex-1">

                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718078]"
                />

                <input
                  id="company-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter company name, previous name or CIN / LLPIN..."
                  className="w-full border border-[#DCE8DF] rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] text-sm"
                />

              </div>

              <button
                type="submit"
                className="bg-[#164E3B] hover:bg-[#103D2E] text-white px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition"
              >
                <Search size={18} />
                Search
              </button>

            </form>

            {/* FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

              {/* STATE FILTER */}
              <div>

                <label
                  htmlFor="state-filter"
                  className="block text-sm font-semibold mb-2"
                >
                  <MapPin size={15} className="inline mr-1" />
                  Filter by State
                </label>

                <select
                  id="state-filter"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
                >
                  <option value="">All States</option>

                  {states.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              {/* STATUS FILTER */}
              <div>

                <label
                  htmlFor="status-filter"
                  className="block text-sm font-semibold mb-2"
                >
                  <Filter size={15} className="inline mr-1" />
                  Filter by Status
                </label>

                <select
                  id="status-filter"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-white border border-[#DCE8DF] rounded-xl px-4 py-3 outline-none focus:border-[#164E3B]"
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
              <div className="flex justify-end mt-4">

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm text-[#164E3B] hover:text-[#D6A84F] font-medium flex items-center gap-1"
                >
                  <X size={16} />
                  Clear All Filters
                </button>

              </div>
            )}

          </div>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Building2 className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Records
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <Search className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Smart
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Fuzzy Search
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5EEE8] shadow-sm">
            <BadgeCheck className="text-[#164E3B] mb-3" size={27} />

            <h3 className="text-2xl font-bold text-[#164E3B]">
              Fast
            </h3>

            <p className="text-sm text-[#718078] mt-1">
              Company Lookup
            </p>
          </div>

        </div>

        {/* SEARCH RESULTS */}
        <section className="mt-12">

          {loading ? (

            <div className="text-center py-12">

              <LoaderCircle
                className="animate-spin mx-auto text-[#164E3B]"
                size={35}
              />

              <p className="mt-4 text-[#718078]">
                Loading company records...
              </p>

            </div>

          ) : error ? (

            <div className="text-center py-10 text-red-600">
              {error}
            </div>

          ) : hasActiveFilters ? (

            <>

              <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                <h2 className="text-xl font-bold text-[#164E3B]">
                  Search Results
                </h2>

                <span className="bg-[#E8F3EC] text-[#164E3B] px-4 py-2 rounded-full text-sm font-semibold">
                  {filteredCompanies.length} Results Found
                </span>

              </div>

              {filteredCompanies.length > 0 ? (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {filteredCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="bg-white rounded-xl border border-[#E5EEE8] shadow-sm p-6 hover:shadow-md transition"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex items-start gap-3">

                          <div className="bg-[#E8F3EC] p-3 rounded-xl shrink-0">
                            <Building2
                              className="text-[#164E3B]"
                              size={22}
                            />
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-semibold text-[#164E3B] text-lg break-words">
                              {company.name}
                            </h3>

                            <p className="text-sm text-[#718078] mt-1 break-all">
                              {company.company_number}
                            </p>
                          </div>

                        </div>

                        <ArrowUpRight
                          size={19}
                          className="text-[#76A98A] shrink-0"
                        />

                      </div>

                      <div className="border-t border-[#E5EEE8] mt-5 pt-4 space-y-3">

                        <p className="text-sm break-words">
                          <MapPin
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">State:</span>{' '}
                          {company.state || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <BadgeCheck
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">Status:</span>{' '}
                          {company.status || 'Not available'}
                        </p>

                        {company.old_name && (
                          <p className="text-sm break-words">
                            <span className="font-medium">
                              Previous Name:
                            </span>{' '}
                            {company.old_name}
                          </p>
                        )}

                        <p className="text-sm">
                          <CalendarDays
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Incorporated:
                          </span>{' '}
                          {company.incorporated || 'Not available'}
                        </p>

                        <p className="text-sm">
                          <IndianRupee
                            size={15}
                            className="inline mr-2 text-[#76A98A]"
                          />
                          <span className="font-medium">
                            Paid-up Capital:
                          </span>{' '}
                          {company.paid_up_capital_inr
                            ? `₹${company.paid_up_capital_inr}`
                            : 'Not available'}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="bg-white border border-[#E5EEE8] rounded-xl text-center py-12 px-5">

                  <Search
                    size={35}
                    className="mx-auto text-[#76A98A]"
                  />

                  <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                    No Companies Found
                  </h3>

                  <p className="text-sm text-[#718078] mt-2">
                    Try another company name, CIN / LLPIN or change your filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 bg-[#164E3B] hover:bg-[#103D2E] text-white px-5 py-2.5 rounded-lg text-sm font-medium"
                  >
                    Clear Filters
                  </button>

                </div>

              )}

            </>

          ) : (

            <div className="text-center py-12">

              <Search
                size={35}
                className="mx-auto text-[#76A98A]"
              />

              <h3 className="text-lg font-semibold text-[#164E3B] mt-4">
                Start Your Company Search
              </h3>

              <p className="text-sm text-[#718078] mt-2">
                Enter a company name or CIN / LLPIN, or select filters to explore records.
              </p>

            </div>

          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#164E3B] text-white mt-16">

        <div className="max-w-7xl mx-auto px-6 py-7 text-center">

          <h3 className="font-semibold text-lg">
            CompanySearch
          </h3>

          <p className="text-sm text-[#D7EADF] mt-2">
            Smart Indian Company Search and Information Portal
          </p>

          <p className="text-xs text-[#A7D7B5] mt-4">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

## After replacing the code

1. Save using `Ctrl + S`.
2. Check your browser.
3. Search for a company name.
4. Try selecting a state and status together.
5. Click Clear All Filters.

<badge color="success">Updated App.jsx</badge>

**Next, we'll improve `searchCompanies.js` so exact CIN/LLPIN matches rank above fuzzy matches.**

---

### Alternate Branch 4 (branched after `6309a7d7` / assistant)

---

#### User — 2026-12-29 08:14:22 UTC

give updated app.jsx

---

#### Assistant — 2026-12-29 08:14:45 UTC

Sure! 😊 I'll give you the complete updated `App.jsx` with all the functionality we've implemented so far.

This version includes:
- Poppins font and your green-white theme.
- Company name, previous name and CIN/LLPIN search.
- Fuzzy search using Fuse.js.
- Dynamic State and Status dropdowns.
- Combined search and filters.
- Clear All Filters.
- Loading, error and no-results messages.
- Responsive company information cards.

## Step 15 — Replace `src/App.jsx`

Open `src/App.jsx`, select all existing code, and replace it with this:

<CodeBlock language="jsx" editable>
import { useState } from 'react';
import {
  Search,
  Building2,
  MapPin,
  CalendarDays,
  Wallet,
  Hash,
  RotateCcw,
  Filter,
  BriefcaseBusiness,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  const { companies, loading, error } = useCompanies();

  // Get unique states from CSV
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Get unique statuses from CSV
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Search companies
  const matchingCompanies = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  // Apply State and Status filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState = !state || company.state === state;
    const matchesStatus = !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  const hasFilters = search.trim() !== '' || state !== '' || status !== '';

  return (
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* Navbar */}
      <nav className="border-b border-[#E2EDE5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2.5">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>
              <p className="text-xs text-[#718078]">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-5 pb-10 pt-16 text-center sm:pt-20">

        <div className="mx-auto max-w-3xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            <BriefcaseBusiness size={16} />
            Search Indian Companies & LLPs
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#164E3B] sm:text-5xl">
            Find Any Indian Company
            <span className="text-[#78B88C]"> Instantly</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#718078] sm:text-base">
            Search registered companies and LLPs using company names,
            previous names, CIN or LLPIN numbers.
          </p>

        </div>

      </section>

      {/* Search and Filters */}
      <section className="mx-auto max-w-5xl px-5">

        <div className="rounded-2xl border border-[#E2EDE5] bg-white p-5 shadow-sm sm:p-7">

          {/* Search Input */}
          <label className="mb-3 block text-sm font-semibold text-[#19352A]">
            Search Company
          </label>

          <div className="flex items-center rounded-xl border border-[#D8E5DC] bg-[#F7FAF8] px-4 transition focus-within:border-[#164E3B] focus-within:ring-2 focus-within:ring-[#D7EADF]">

            <Search size={20} className="shrink-0 text-[#718078]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Enter company name, previous name, CIN or LLPIN..."
              className="w-full bg-transparent px-3 py-4 text-sm text-[#19352A] outline-none placeholder:text-[#9AA79F]"
            />

            {search && (
              <button
                onClick={() => setSearch('')}
                className="text-sm font-medium text-[#164E3B] hover:text-[#78B88C]"
              >
                Clear
              </button>
            )}

          </div>

          {/* Filters */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* State Filter */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#19352A]">
                <MapPin size={16} className="text-[#164E3B]" />
                Filter by State
              </label>

              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-[#D8E5DC] bg-white px-4 py-3 text-sm text-[#19352A] outline-none focus:border-[#164E3B]"
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#19352A]">
                <Filter size={16} className="text-[#164E3B]" />
                Filter by Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#D8E5DC] bg-white px-4 py-3 text-sm text-[#19352A] outline-none focus:border-[#164E3B]"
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

          {/* Clear Filters */}
          <div className="mt-5 flex justify-end">
            <button
              onClick={clearFilters}
              disabled={!hasFilters}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={16} />
              Clear All Filters
            </button>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 px-5 sm:grid-cols-3">

        <div className="rounded-xl border border-[#E2EDE5] bg-white p-5">
          <Building2 className="mb-3 text-[#164E3B]" size={25} />
          <h3 className="text-2xl font-bold text-[#164E3B]">
            {loading ? '...' : companies.length}
          </h3>
          <p className="mt-1 text-sm text-[#718078]">
            Company Records
          </p>
        </div>

        <div className="rounded-xl border border-[#E2EDE5] bg-white p-5">
          <Search className="mb-3 text-[#164E3B]" size={25} />
          <h3 className="text-lg font-bold text-[#164E3B]">
            Smart Search
          </h3>
          <p className="mt-1 text-sm text-[#718078]">
            Fuzzy Name Matching
          </p>
        </div>

        <div className="rounded-xl border border-[#E2EDE5] bg-white p-5">
          <Filter className="mb-3 text-[#164E3B]" size={25} />
          <h3 className="text-lg font-bold text-[#164E3B]">
            Dynamic Filters
          </h3>
          <p className="mt-1 text-sm text-[#718078]">
            State and Company Status
          </p>
        </div>

      </section>

      {/* Search Results */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-10">

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center">
            <p className="font-medium text-[#164E3B]">
              Loading company records...
            </p>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
            <p className="font-medium text-red-600">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && hasFilters && (
          <>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-xl font-bold text-[#164E3B]">
                  Search Results
                </h2>

                <p className="mt-1 text-sm text-[#718078]">
                  {filteredCompanies.length} matching companies found
                </p>
              </div>

            </div>

            {filteredCompanies.length > 0 ? (

              <div className="space-y-4">

                {filteredCompanies.map((company) => (

                  <div
                    key={company.company_number}
                    className="rounded-xl border border-[#E2EDE5] bg-white p-5 shadow-sm transition hover:border-[#A7D7B5] sm:p-6"
                  >

                    {/* Company Name */}
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">

                      <div className="flex items-start gap-3">

                        <div className="rounded-lg bg-[#E8F3EC] p-2.5">
                          <Building2
                            size={22}
                            className="text-[#164E3B]"
                          />
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-[#164E3B] sm:text-lg">
                            {company.name}
                          </h3>

                          {company.old_name && (
                            <p className="mt-1 text-xs text-[#718078]">
                              Previous Name: {company.old_name}
                            </p>
                          )}
                        </div>

                      </div>

                      {company.status && (
                        <span className="rounded-full bg-[#E8F3EC] px-3 py-1 text-xs font-semibold text-[#164E3B]">
                          {company.status}
                        </span>
                      )}

                    </div>

                    {/* Company Details */}
                    <div className="grid grid-cols-1 gap-4 border-t border-[#E8EFEA] pt-4 sm:grid-cols-2 lg:grid-cols-3">

                      <div className="flex items-start gap-2">
                        <Hash size={17} className="mt-0.5 shrink-0 text-[#78B88C]" />
                        <div>
                          <p className="text-xs text-[#718078]">
                            CIN / LLPIN
                          </p>
                          <p className="break-all text-sm font-medium text-[#19352A]">
                            {company.company_number}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <MapPin size={17} className="mt-0.5 shrink-0 text-[#78B88C]" />
                        <div>
                          <p className="text-xs text-[#718078]">
                            State
                          </p>
                          <p className="text-sm font-medium text-[#19352A]">
                            {company.state || 'Not Available'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <CalendarDays size={17} className="mt-0.5 shrink-0 text-[#78B88C]" />
                        <div>
                          <p className="text-xs text-[#718078]">
                            Incorporated Date
                          </p>
                          <p className="text-sm font-medium text-[#19352A]">
                            {company.incorporated || 'Not Available'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Wallet size={17} className="mt-0.5 shrink-0 text-[#78B88C]" />
                        <div>
                          <p className="text-xs text-[#718078]">
                            Paid-up Capital
                          </p>
                          <p className="text-sm font-medium text-[#19352A]">
                            {company.paid_up_capital_inr
                              ? `₹${company.paid_up_capital_inr}`
                              : 'Not Available'}
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="rounded-xl border border-[#E2EDE5] bg-white px-5 py-12 text-center">

                <Search
                  size={40}
                  className="mx-auto mb-4 text-[#A7D7B5]"
                />

                <h3 className="text-lg font-bold text-[#164E3B]">
                  No Companies Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718078]">
                  We couldn't find any companies matching your search
                  or selected filters. Try another name or change your filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-[#164E3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103D2E]"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </>
        )}

        {/* Initial Message */}
        {!loading && !error && !hasFilters && (
          <div className="rounded-xl border border-[#E2EDE5] bg-white px-5 py-12 text-center">

            <Search
              size={40}
              className="mx-auto mb-4 text-[#A7D7B5]"
            />

            <h3 className="text-lg font-bold text-[#164E3B]">
              Start Your Company Search
            </h3>

            <p className="mt-2 text-sm text-[#718078]">
              Enter a company name, previous name or CIN/LLPIN to find records.
            </p>

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2EDE5] bg-white px-5 py-7 text-center">

        <p className="text-sm font-semibold text-[#164E3B]">
          CompanySearch
        </p>

        <p className="mt-2 text-xs text-[#718078]">
          Indian Company Directory | Smart Company Lookup
        </p>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

## After replacing the code

1. Press `Ctrl + S`.
2. Check your browser.
3. Test the search bar.
4. Test both dropdowns.
5. Test Clear All Filters.

**Important:** This version assumes your `useCompanies.js` and `searchCompanies.js` files contain the code from our previous steps.

If you get a red error screen, send me a screenshot before changing anything else.

**Next, we'll test the search thoroughly and improve exact CIN/LLPIN matching and typo tolerance.**

---

### Alternate Branch 5 (branched after `fdcc8524` / assistant)

---

#### User — 2026-12-29 08:15:42 UTC

give updated app.jsx

---

#### Assistant — 2026-12-29 08:16:05 UTC

Sure! Let's combine everything we've implemented so far into one complete, updated **`App.jsx`**.

This version includes:
- Poppins font and your green theme.
- Responsive navigation and homepage.
- Smart search using Fuse.js.
- Search by current name, previous name and CIN/LLPIN.
- Dynamic State and Status dropdowns.
- Combined search and filters.
- Clear All Filters button.
- Loading, error and no-results messages.
- Professional company information cards.

### Replace your entire `src/App.jsx` with this code

<CodeBlock language="jsx" editable>
import { useState } from 'react';
import {
  Search,
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  X,
  SlidersHorizontal,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  // Search and filter states
  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Load company data
  const { companies, loading, error } = useCompanies();

  // Get unique states
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Get unique statuses
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Smart search
  const matchingCompanies = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  // Apply state and status filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
  };

  const hasFilters =
    search.trim() !== '' || state !== '' || status !== '';

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#19352A]">

      {/* NAVBAR */}
      <nav className="border-b border-[#D7EADF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-gray-500">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>


      {/* HERO SECTION */}
      <section className="px-5 pb-10 pt-16 text-center">

        <div className="mx-auto max-w-3xl">

          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            Indian Company Information Portal
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#164E3B] sm:text-4xl lg:text-5xl">
            Find Any Indian Company Instantly
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Search companies using their registered name,
            previous name, CIN or LLPIN. Find company
            information quickly and easily.
          </p>

        </div>

      </section>


      {/* SEARCH AND FILTER SECTION */}
      <section className="mx-auto max-w-5xl px-5">

        <div className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-7">

          {/* SEARCH INPUT */}
          <label className="mb-3 block text-sm font-semibold text-[#164E3B]">
            Search Company
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-[#D7EADF] bg-[#F7FAF8] px-4 py-3 focus-within:border-[#164E3B] focus-within:ring-2 focus-within:ring-[#D7EADF]">

            <Search className="h-5 w-5 shrink-0 text-[#164E3B]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Enter company name, previous name, CIN or LLPIN..."
              className="w-full bg-transparent text-sm text-[#19352A] outline-none placeholder:text-gray-400"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-gray-400 hover:text-[#164E3B]"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

          </div>


          {/* FILTERS */}
          <div className="mt-6 flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-[#164E3B]" />

            <h3 className="text-sm font-semibold text-[#164E3B]">
              Filter Companies
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* STATE FILTER */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-600">
                State
              </label>

              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B]"
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>


            {/* STATUS FILTER */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-600">
                Company Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B]"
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
          {hasFilters && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm font-semibold text-[#164E3B] hover:text-[#103D2E]"
              >
                <X size={16} />
                Clear All Filters
              </button>
            </div>
          )}

        </div>

      </section>


      {/* COMPANY STATISTICS */}
      <section className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 px-5 sm:grid-cols-3">

        <div className="rounded-xl border border-[#D7EADF] bg-white p-5 text-center">
          <Building2 className="mx-auto h-7 w-7 text-[#164E3B]" />

          <h3 className="mt-3 text-2xl font-bold text-[#164E3B]">
            {companies.length}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Company Records
          </p>
        </div>

        <div className="rounded-xl border border-[#D7EADF] bg-white p-5 text-center">
          <Search className="mx-auto h-7 w-7 text-[#164E3B]" />

          <h3 className="mt-3 text-lg font-bold text-[#164E3B]">
            Smart Search
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Fuzzy Name Matching
          </p>
        </div>

        <div className="rounded-xl border border-[#D7EADF] bg-white p-5 text-center">
          <SlidersHorizontal className="mx-auto h-7 w-7 text-[#164E3B]" />

          <h3 className="mt-3 text-lg font-bold text-[#164E3B]">
            Advanced Filters
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            State and Status
          </p>
        </div>

      </section>


      {/* SEARCH RESULTS */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-10">

        {loading && (
          <p className="py-8 text-center font-medium text-[#164E3B]">
            Loading company records...
          </p>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && hasFilters && (

          <>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-xl font-bold text-[#164E3B]">
                  Search Results
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {filteredCompanies.length} companies found
                </p>
              </div>

            </div>


            {filteredCompanies.length > 0 ? (

              <div className="space-y-5">

                {filteredCompanies.map((company) => (

                  <article
                    key={company.company_number}
                    className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                  >

                    {/* COMPANY NAME AND STATUS */}
                    <div className="flex flex-wrap items-start justify-between gap-3">

                      <div className="min-w-0">
                        <h3 className="break-words text-lg font-bold text-[#164E3B]">
                          {company.name}
                        </h3>

                        <p className="mt-2 break-all text-sm text-gray-500">
                          CIN / LLPIN: {company.company_number}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full bg-[#E8F3EC] px-4 py-2 text-xs font-semibold text-[#164E3B]">
                        {company.status || 'Status unavailable'}
                      </span>

                    </div>


                    <div className="my-5 border-t border-[#D7EADF]" />


                    {/* COMPANY DETAILS */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                      <div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <MapPin size={16} />

                          <p className="text-xs">
                            State
                          </p>
                        </div>

                        <p className="mt-2 break-words text-sm font-semibold text-[#19352A]">
                          {company.state || 'Not available'}
                        </p>
                      </div>


                      <div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Building2 size={16} />

                          <p className="text-xs">
                            Previous Company Name
                          </p>
                        </div>

                        <p className="mt-2 break-words text-sm font-semibold text-[#19352A]">
                          {company.old_name || 'No previous name'}
                        </p>
                      </div>


                      <div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <CalendarDays size={16} />

                          <p className="text-xs">
                            Incorporation Date
                          </p>
                        </div>

                        <p className="mt-2 text-sm font-semibold text-[#19352A]">
                          {company.incorporated || 'Not available'}
                        </p>
                      </div>


                      <div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <IndianRupee size={16} />

                          <p className="text-xs">
                            Paid-up Capital
                          </p>
                        </div>

                        <p className="mt-2 text-sm font-semibold text-[#164E3B]">
                          {company.paid_up_capital_inr
                            ? `₹${Number(company.paid_up_capital_inr).toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              /* NO RESULTS */
              <div className="rounded-2xl border border-[#D7EADF] bg-white px-5 py-12 text-center">

                <Search className="mx-auto h-10 w-10 text-[#A7D7B5]" />

                <h3 className="mt-4 text-lg font-bold text-[#164E3B]">
                  No Companies Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                  We couldn't find any companies matching your search
                  or selected filters. Try another name or clear your filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#164E3B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103D2E]"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </>

        )}

        {!loading && !error && !hasFilters && (
          <div className="py-10 text-center">
            <Search className="mx-auto h-10 w-10 text-[#A7D7B5]" />

            <p className="mt-4 font-medium text-[#164E3B]">
              Start searching for a company
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Enter a company name, previous name or CIN/LLPIN above.
            </p>
          </div>
        )}

      </section>


      {/* FOOTER */}
      <footer className="border-t border-[#D7EADF] bg-white px-5 py-6 text-center">

        <h3 className="font-bold text-[#164E3B]">
          CompanySearch
        </h3>

        <p className="mt-2 text-xs text-gray-500">
          Smart Indian Company Search Directory
        </p>

        <p className="mt-2 text-xs text-gray-400">
          © 2026 CompanySearch. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

### After replacing the code

1. Press `Ctrl + S`.
2. Check your browser.
3. Search for a company name.
4. Try selecting a State and Status.
5. Check whether the company cards display correctly.

**Important:** This code assumes your `useCompanies.js` and `searchCompanies.js` files contain the code from our earlier steps.

<badge color="success">Updated App.jsx</badge>

Once it runs successfully, we'll proceed to Step 16: responsive design refinements and final testing.

---

### Alternate Branch 6 (branched after `2d5a2153` / assistant)

---

#### User — 2026-12-29 08:17:18 UTC

next

---

#### Assistant — 2026-12-29 08:17:19 UTC

Let's move to **Step 18 — Improve Search Accuracy and Ranking**.

Currently, Fuse.js handles fuzzy matching. Now we'll improve it so exact CIN/LLPIN and exact company-name matches receive priority.

### 18.1 — Update `src/utils/searchCompanies.js`

Replace your existing code with this:

<CodeBlock language="javascript" editable>
import Fuse from 'fuse.js';

export const searchCompanies = (companies, query) => {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const normalizedQuery = trimmedQuery.toLowerCase();

  // 1. Exact CIN / LLPIN match
  const exactNumberMatches = companies.filter(
    (company) =>
      company.company_number.toLowerCase() === normalizedQuery
  );

  // 2. Exact company name match
  const exactNameMatches = companies.filter(
    (company) =>
      company.name.toLowerCase() === normalizedQuery
  );

  // 3. Exact previous name match
  const exactOldNameMatches = companies.filter(
    (company) =>
      company.old_name.toLowerCase() === normalizedQuery
  );

  // 4. Fuzzy matching
  const fuse = new Fuse(companies, {
    keys: [
      { name: 'name', weight: 0.5 },
      { name: 'old_name', weight: 0.3 },
      { name: 'company_number', weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  const fuzzyMatches = fuse.search(trimmedQuery).map(
    (result) => result.item
  );

  // Combine results without duplicates
  const combinedResults = [
    ...exactNumberMatches,
    ...exactNameMatches,
    ...exactOldNameMatches,
    ...fuzzyMatches,
  ];

  return [
    ...new Map(
      combinedResults.map((company) => [
        company.company_number,
        company,
      ])
    ).values(),
  ];
};
</CodeBlock>

### 18.2 — What improved?

| Search type | Priority |
|---|---:|
| Exact CIN / LLPIN | 1 |
| Exact company name | 2 |
| Exact previous name | 3 |
| Fuzzy matches | 4 |

This helps users find the exact company before seeing approximate matches.

### 18.3 — Test your search

Try:
- Exact CIN.
- Exact LLPIN.
- Exact company name.
- Exact previous company name.
- A misspelled company name.

<badge color="success">Step 18 complete</badge>

**Next: Step 19 — Add Search Result Count, Sorting and Pagination.**

We'll show the total number of matching companies and avoid displaying too many records on one page.

---

### Alternate Branch 7 (branched after `0b7c1d13` / assistant)

---

#### User — 2026-12-29 08:19:38 UTC

give updated app.jsx

---

#### Assistant — 2026-12-29 08:19:40 UTC

Sure! Let's combine everything into one complete `App.jsx`, including all the features we've implemented through Step 19.

This version includes:

- Poppins font theme and green-white color palette.
- Responsive navbar and homepage.
- Smart search using Fuse.js.
- Current company name, previous name and CIN/LLPIN search.
- Exact-match priority.
- Dynamic State and Status filters.
- Combined search and filters.
- Company information cards.
- Clear search and clear filters.
- Loading and error messages.
- **Pagination — 10 companies per page.**

## Updated `src/App.jsx`

Open `src/App.jsx`, press `Ctrl + A`, and replace everything with this:

<CodeBlock language="jsx" editable>
import { useState } from 'react';

import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  // Search and filter states
  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 10;

  // Generate unique states
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Generate unique statuses
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Search companies
  const matchingCompanies = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  // Apply filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Check active filters
  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredCompanies.length / companiesPerPage
  );

  const startIndex = (currentPage - 1) * companiesPerPage;

  const currentCompanies = filteredCompanies.slice(
    startIndex,
    startIndex + companiesPerPage
  );

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
    setCurrentPage(1);
  };

  // Format Indian currency
  const formatCapital = (value) => {
    if (!value) return 'Not available';

    const amount = Number(String(value).replace(/,/g, ''));

    if (!Number.isFinite(amount)) return `₹${value}`;

    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* NAVBAR */}
      <nav className="border-b border-[#D7EADF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-gray-500">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* HERO SECTION */}
        <section className="mb-10 text-center">

          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            India's Company Information Platform
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#164E3B] sm:text-4xl lg:text-5xl">
            Find Any Indian Company
            <span className="block text-[#78A98A]">
              Instantly
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Search registered companies and LLPs using company
            names, previous names, CIN or LLPIN.
            Find company information quickly and easily.
          </p>

        </section>

        {/* SEARCH SECTION */}
        <section className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-8">

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#164E3B]">
              Search Company Details
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Enter a company name or identification number.
            </p>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#164E3B]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search company name, previous name, CIN or LLPIN..."
              className="w-full rounded-xl border border-[#D7EADF] bg-white py-4 pl-12 pr-12 text-sm text-[#19352A] outline-none transition focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] sm:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#164E3B]"
              >
                <X size={20} />
              </button>
            )}

          </div>

          <p className="mt-3 text-xs text-gray-500 sm:text-sm">
            Try searching by:
            <span className="ml-2 font-medium text-[#164E3B]">
              Company name · Previous name · CIN · LLPIN
            </span>
          </p>

          {/* FILTERS */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* STATE FILTER */}
            <div>
              <label
                htmlFor="state-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS FILTER */}
            <div>
              <label
                htmlFor="status-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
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
                className="rounded-lg px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC]"
              >
                <X size={16} className="mr-1 inline" />
                Clear All Filters
              </button>
            </div>
          )}

        </section>

        {/* STATISTICS */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Database className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Company Records
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Search className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Smart Search
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Fuzzy Name Matching
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <ShieldCheck className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Quick Lookup
            </p>

            <p className="mt-1 text-sm text-gray-500">
              CIN and LLPIN Search
            </p>
          </div>

        </section>

        {/* SEARCH RESULTS */}
        <section className="mt-10">

          {loading && (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="font-medium text-[#164E3B]">
                Loading company records...
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <p className="font-semibold text-red-600">
                Unable to load company records
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && hasActiveFilters && (
            <>

              {/* RESULT COUNT */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-xl font-bold text-[#164E3B]">
                    Search Results
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredCompanies.length} matching companies found
                  </p>
                </div>

                {filteredCompanies.length > 0 && (
                  <p className="text-xs text-gray-500">
                    Showing {startIndex + 1}–{Math.min(
                      startIndex + companiesPerPage,
                      filteredCompanies.length
                    )} of {filteredCompanies.length}
                  </p>
                )}

              </div>

              {/* COMPANY CARDS */}
              {filteredCompanies.length > 0 ? (

                <div className="space-y-5">

                  {currentCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                    >

                      {/* COMPANY HEADER */}
                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div className="min-w-0 flex-1">

                          <h4 className="break-words text-lg font-bold text-[#164E3B]">
                            {company.name}
                          </h4>

                          <p className="mt-2 break-all text-sm text-gray-500">
                            CIN / LLPIN: {company.company_number}
                          </p>

                        </div>

                        <span className="rounded-full bg-[#E8F3EC] px-4 py-1.5 text-xs font-semibold text-[#164E3B]">
                          {company.status || 'Status unavailable'}
                        </span>

                      </div>

                      <div className="my-5 border-t border-[#D7EADF]" />

                      {/* COMPANY DETAILS */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                          <p className="text-xs text-gray-500">
                            <MapPin size={14} className="mr-1 inline" />
                            State
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.state || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Previous Company Name
                          </p>

                          <p className="mt-1 break-words font-medium text-[#19352A]">
                            {company.old_name || 'No previous name'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <CalendarDays size={14} className="mr-1 inline" />
                            Incorporation Date
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.incorporated || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <IndianRupee size={14} className="mr-1 inline" />
                            Paid-up Capital
                          </p>

                          <p className="mt-1 font-semibold text-[#164E3B]">
                            {formatCapital(company.paid_up_capital_inr)}
                          </p>
                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                /* NO RESULTS */
                <div className="rounded-2xl border border-[#D7EADF] bg-white p-10 text-center">

                  <Search
                    size={40}
                    className="mx-auto mb-4 text-[#78A98A]"
                  />

                  <h4 className="text-lg font-bold text-[#164E3B]">
                    No Companies Found
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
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

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((page) => page - 1);
                    }}
                    className="rounded-lg border border-[#D7EADF] bg-white px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-medium text-[#164E3B]">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage((page) => page + 1);
                    }}
                    className="rounded-lg bg-[#164E3B] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#103D2E] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>

                </div>
              )}

            </>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-[#D7EADF] bg-white">

        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 lg:px-8">

          <p className="font-semibold text-[#164E3B]">
            CompanySearch
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Smart Indian Company Directory
          </p>

          <p className="mt-3 text-xs text-gray-400">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

## Step 19 verification checklist

After saving, test these:

{@body const checks = ["Website loads without errors","Search displays matching companies","State and Status filters work together","Only 10 company cards appear per page","Next button moves to the next page","Previous button returns to the previous page","Changing search or filters resets pagination","Clear All Filters resets everything"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Testing checklist**
    <badge color={done.length===checks.length?"success":"info"}>{done.length}/{checks.length} completed</badge>
  </row>
  <box background="surface-tertiary" height="6px" radius="full" clip>
    <box background="#164E3B" height="6px" radius="full" width={`${done.length/checks.length*100}%`} />
  </box>
  {#each checks as item,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{item}</checkbox>
  {/each}
</box>

**Next: Step 20 — Company Details View.**

We'll add a View Details option to each company card, opening a dedicated expanded view with all company information.

---

### Alternate Branch 8 (branched after `9d43be0d` / assistant)

---

#### User — 2026-12-29 08:21:05 UTC

give updated app.jsx

---

#### Assistant — 2026-12-29 08:21:07 UTC

Sure! Let's consolidate everything into one complete `App.jsx`, including all the features we've implemented up to Step 20.

This version includes:

- Poppins font and your green theme.
- Responsive navbar and homepage.
- Smart company search.
- Previous company name and CIN/LLPIN search.
- Dynamic State and Status filters.
- Combined filtering.
- Clear search and Clear All Filters.
- Company information cards.
- Pagination (10 records per page).
- Full company details popup.
- Loading, error and no-results messages.

## Updated `src/App.jsx`

Open `src/App.jsx`, press `Ctrl + A`, and replace the existing code with this:

<CodeBlock language="jsx" editable>
import { useState } from 'react';

import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

function App() {
  const { companies, loading, error } = useCompanies();

  // State management
  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const companiesPerPage = 10;

  // Generate unique states
  const states = [
    ...new Set(
      companies.map((company) => company.state).filter(Boolean)
    ),
  ].sort();

  // Generate unique statuses
  const statuses = [
    ...new Set(
      companies.map((company) => company.status).filter(Boolean)
    ),
  ].sort();

  // Smart search
  const matchingCompanies = search.trim()
    ? searchCompanies(companies, search)
    : companies;

  // Apply filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState =
      !state || company.state === state;

    const matchesStatus =
      !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredCompanies.length / companiesPerPage
  );

  const startIndex = (currentPage - 1) * companiesPerPage;

  const currentCompanies = filteredCompanies.slice(
    startIndex,
    startIndex + companiesPerPage
  );

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
    setCurrentPage(1);
  };

  // Format Indian currency
  const formatCapital = (value) => {
    if (value === null || value === undefined || value === '') {
      return 'Not available';
    }

    const amount = Number(String(value).replace(/,/g, ''));

    if (!Number.isFinite(amount)) {
      return `₹${value}`;
    }

    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* NAVBAR */}
      <nav className="border-b border-[#D7EADF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 size={25} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-gray-500">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* HERO SECTION */}
        <section className="mb-10 text-center">

          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            India's Company Information Platform
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#164E3B] sm:text-4xl lg:text-5xl">
            Find Any Indian Company
            <span className="block text-[#78A98A]">
              Instantly
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Search registered companies and LLPs using company
            names, previous names, CIN or LLPIN.
            Find company information quickly and easily.
          </p>

        </section>

        {/* SEARCH SECTION */}
        <section className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-8">

          <h3 className="text-lg font-semibold text-[#164E3B]">
            Search Company Details
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Enter a company name or identification number.
          </p>

          {/* SEARCH INPUT */}
          <div className="relative mt-6 w-full">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#164E3B]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search company name, previous name, CIN or LLPIN..."
              className="w-full rounded-xl border border-[#D7EADF] bg-white py-4 pl-12 pr-12 text-sm text-[#19352A] outline-none transition focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] sm:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#164E3B]"
              >
                <X size={20} />
              </button>
            )}

          </div>

          <p className="mt-3 text-xs text-gray-500 sm:text-sm">
            Try searching by:
            <span className="ml-2 font-medium text-[#164E3B]">
              Company name · Previous name · CIN · LLPIN
            </span>
          </p>

          {/* FILTERS */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* STATE */}
            <div>
              <label
                htmlFor="state-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
              >
                <option value="">All States</option>

                {states.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS */}
            <div>
              <label
                htmlFor="status-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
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
                className="rounded-lg px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC]"
              >
                <X size={16} className="mr-1 inline" />
                Clear All Filters
              </button>
            </div>
          )}

        </section>

        {/* STATISTICS */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Database className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Company Records
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Search className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Smart Search
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Fuzzy Name Matching
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <ShieldCheck className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Quick Lookup
            </p>

            <p className="mt-1 text-sm text-gray-500">
              CIN and LLPIN Search
            </p>
          </div>

        </section>

        {/* SEARCH RESULTS */}
        <section className="mt-10">

          {loading && (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="font-medium text-[#164E3B]">
                Loading company records...
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <p className="font-semibold text-red-600">
                Unable to load company records
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && hasActiveFilters && (
            <>

              {/* RESULT COUNT */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-xl font-bold text-[#164E3B]">
                    Search Results
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredCompanies.length} matching companies found
                  </p>
                </div>

                {filteredCompanies.length > 0 && (
                  <p className="text-xs text-gray-500">
                    Showing {startIndex + 1}–
                    {Math.min(startIndex + companiesPerPage, filteredCompanies.length)}
                    {' '}of {filteredCompanies.length}
                  </p>
                )}

              </div>

              {/* COMPANY CARDS */}
              {filteredCompanies.length > 0 ? (

                <div className="space-y-5">

                  {currentCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                    >

                      {/* COMPANY HEADER */}
                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div className="min-w-0 flex-1">

                          <h4 className="break-words text-lg font-bold text-[#164E3B]">
                            {company.name}
                          </h4>

                          <p className="mt-2 break-all text-sm text-gray-500">
                            CIN / LLPIN: {company.company_number}
                          </p>

                        </div>

                        <span className="rounded-full bg-[#E8F3EC] px-4 py-1.5 text-xs font-semibold text-[#164E3B]">
                          {company.status || 'Status unavailable'}
                        </span>

                      </div>

                      <div className="my-5 border-t border-[#D7EADF]" />

                      {/* COMPANY INFORMATION */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                          <p className="text-xs text-gray-500">
                            <MapPin size={14} className="mr-1 inline" />
                            State
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.state || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Previous Company Name
                          </p>

                          <p className="mt-1 break-words font-medium text-[#19352A]">
                            {company.old_name || 'No previous name'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <CalendarDays size={14} className="mr-1 inline" />
                            Incorporation Date
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.incorporated || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <IndianRupee size={14} className="mr-1 inline" />
                            Paid-up Capital
                          </p>

                          <p className="mt-1 font-semibold text-[#164E3B]">
                            {formatCapital(company.paid_up_capital_inr)}
                          </p>
                        </div>

                      </div>

                      {/* VIEW DETAILS BUTTON */}
                      <div className="mt-6 border-t border-[#D7EADF] pt-4">

                        <button
                          type="button"
                          onClick={() => setSelectedCompany(company)}
                          className="rounded-lg bg-[#164E3B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E]"
                        >
                          View Full Details
                        </button>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                /* NO RESULTS */
                <div className="rounded-2xl border border-[#D7EADF] bg-white p-10 text-center">

                  <Search
                    size={40}
                    className="mx-auto mb-4 text-[#78A98A]"
                  />

                  <h4 className="text-lg font-bold text-[#164E3B]">
                    No Companies Found
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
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

              {/* PAGINATION */}
              {filteredCompanies.length > 0 && totalPages > 1 && (

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((page) => page - 1)}
                    className="flex items-center gap-1 rounded-lg border border-[#D7EADF] bg-white px-4 py-2 text-sm text-[#164E3B] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  <span className="text-sm font-medium text-[#164E3B]">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((page) => page + 1)}
                    className="flex items-center gap-1 rounded-lg bg-[#164E3B] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>

                </div>

              )}

            </>
          )}

        </section>

      </main>

      {/* COMPANY DETAILS MODAL */}
      {selectedCompany && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedCompany(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="flex items-start justify-between gap-4">

              <div>
                <p className="text-sm font-medium text-[#78A98A]">
                  COMPANY INFORMATION
                </p>

                <h2
                  id="company-modal-title"
                  className="mt-2 break-words text-xl font-bold text-[#164E3B]"
                >
                  {selectedCompany.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCompany(null)}
                aria-label="Close details"
                className="rounded-full p-2 text-gray-500 hover:bg-[#E8F3EC] hover:text-[#164E3B]"
              >
                <X size={22} />
              </button>

            </div>

            <div className="my-6 border-t border-[#D7EADF]" />

            {/* FULL COMPANY DETAILS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <p className="text-xs text-gray-500">
                  Company Name
                </p>

                <p className="mt-1 break-words font-medium text-[#19352A]">
                  {selectedCompany.name || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  CIN / LLPIN
                </p>

                <p className="mt-1 break-all font-medium text-[#19352A]">
                  {selectedCompany.company_number || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Previous Company Name
                </p>

                <p className="mt-1 break-words font-medium text-[#19352A]">
                  {selectedCompany.old_name || 'No previous name'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Company Status
                </p>

                <p className="mt-1 font-medium text-[#164E3B]">
                  {selectedCompany.status || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Registered State
                </p>

                <p className="mt-1 font-medium text-[#19352A]">
                  {selectedCompany.state || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Incorporation Date
                </p>

                <p className="mt-1 font-medium text-[#19352A]">
                  {selectedCompany.incorporated || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Paid-up Capital
                </p>

                <p className="mt-1 font-semibold text-[#164E3B]">
                  {formatCapital(selectedCompany.paid_up_capital_inr)}
                </p>
              </div>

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
      <footer className="mt-12 border-t border-[#D7EADF] bg-white">

        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 lg:px-8">

          <p className="font-semibold text-[#164E3B]">
            CompanySearch
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Smart Indian Company Directory
          </p>

          <p className="mt-3 text-xs text-gray-400">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

## After updating, test these features

{@body const checks = ["Homepage loads without errors","Company records count displays correctly","Search by company name works","Search by previous company name works","CIN / LLPIN search works","State and status filters work together","Clear All Filters works","Only 10 records appear per page","Previous and Next pagination work","View Full Details popup opens and closes","Mobile layout looks correct"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Testing checklist**
    <badge color={done.length===checks.length?"success":"info"}>{done.length}/{checks.length} completed</badge>
  </row>
  <box background="surface-tertiary" height="6px" radius="full" clip>
    <box background="#164E3B" height="6px" radius="full" width={`${done.length/checks.length*100}%`} />
  </box>
  {#each checks as item,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{item}</checkbox>
  {/each}
</box>

**One important note:** This is still a CSV-based directory using your local dataset; it does not fetch live MCA records.

Once this version runs successfully, we'll move to Step 21: keyboard accessibility, improved search experience and final UI refinements.

---

### Alternate Branch 9 (branched after `70baef67` / assistant)

---

#### User — 2026-12-29 08:22:32 UTC

next

---

#### Assistant — 2026-12-29 08:22:32 UTC

Let's move to **Step 23 — Add Professional Loading Skeletons**.

When the website loads your 600 company records, instead of showing plain loading text, we'll display animated placeholder cards.

### 23.1 — Create a reusable component

Inside `src/components/`, create:

`CompanySkeleton.jsx`

Paste this code:

<CodeBlock language="jsx" editable>
function CompanySkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#D7EADF] bg-white p-6 shadow-sm">

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-5 w-2/3 rounded bg-[#D7EADF]" />
          <div className="h-3 w-1/3 rounded bg-gray-100" />
        </div>

        <div className="h-7 w-20 rounded-full bg-[#E8F3EC]" />
      </div>

      <div className="my-6 border-t border-[#D7EADF]" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-2">
            <div className="h-3 w-20 rounded bg-gray-100" />
            <div className="h-4 w-32 rounded bg-[#D7EADF]" />
          </div>
        ))}
      </div>

    </div>
  );
}

export default CompanySkeleton;
</CodeBlock>

### 23.2 — Import the component

At the top of `src/App.jsx`, add:

```javascript
import CompanySkeleton from './components/CompanySkeleton';
```

### 23.3 — Replace the loading message

Find this existing code in `App.jsx`:

```jsx
{loading && (
  <div className="rounded-xl bg-white p-10 text-center">
    <p className="font-medium text-[#164E3B]">
      Loading company records...
    </p>
  </div>
)}
```

Replace it with:

```jsx
{loading && (
  <div className="space-y-5">
    <p className="text-center font-medium text-[#164E3B]">
      Loading company records...
    </p>

    {[1, 2, 3].map((item) => (
      <CompanySkeleton key={item} />
    ))}
  </div>
)}
```

### 23.4 — Test

Refresh your website. During loading, you should see three animated placeholder company cards.

<badge color="success">Step 23 complete</badge>

### Next: Step 24 — Add Search Result Highlighting

We'll highlight the matching company name or previous name so users can immediately identify why a result appeared.

---

### Alternate Branch 10 (branched after `70baef67` / assistant)

---

#### User — 2026-12-29 08:22:53 UTC

give upadted app.jsx

---

#### Assistant — 2026-12-29 08:22:57 UTC

Sure! Replace your **entire `src/App.jsx`** with the updated version below.

This includes everything we've implemented so far:

- Company name, previous name, CIN and LLPIN search
- Fuzzy search
- State and status filters
- Clear filters
- Company statistics
- Pagination (10 companies per page)
- Full company details modal
- Enter and Escape keyboard support
- Sorting by name, incorporation date and paid-up capital
- Your Poppins font and green theme
- Responsive layout

<CodeBlock language="jsx" editable>
import { useState } from 'react';
import {
  Search,
  X,
  Building2,
  Database,
  ShieldCheck,
  MapPin,
  CalendarDays,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from 'lucide-react';

import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchCompanies';

// Convert different date formats into a sortable timestamp
const parseCompanyDate = (value) => {
  if (!value) return 0;

  const date = value.trim();

  // DD-MM-YYYY or DD/MM/YYYY
  const indianDate = date.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

  if (indianDate) {
    const [, day, month, year] = indianDate;
    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).getTime();
  }

  const timestamp = new Date(date).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
};

// Convert capital to a number
const parseCapital = (value) => {
  const amount = Number(
    String(value || '0').replace(/,/g, '').replace(/[₹\s]/g, '')
  );

  return Number.isFinite(amount) ? amount : 0;
};

function App() {
  const { companies, loading, error } = useCompanies();

  const [search, setSearch] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const companiesPerPage = 10;

  // Generate dynamic states and statuses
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

  // Apply state and status filters
  const filteredCompanies = matchingCompanies.filter((company) => {
    const matchesState = !state || company.state === state;
    const matchesStatus = !status || company.status === status;

    return matchesState && matchesStatus;
  });

  // Sort companies
  const sortedCompanies = [...filteredCompanies];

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
      (a, b) =>
        parseCapital(b.paid_up_capital_inr) -
        parseCapital(a.paid_up_capital_inr)
    );
  }

  if (sortBy === 'capital-low') {
    sortedCompanies.sort(
      (a, b) =>
        parseCapital(a.paid_up_capital_inr) -
        parseCapital(b.paid_up_capital_inr)
    );
  }

  if (sortBy === 'date-newest') {
    sortedCompanies.sort(
      (a, b) =>
        parseCompanyDate(b.incorporated) -
        parseCompanyDate(a.incorporated)
    );
  }

  if (sortBy === 'date-oldest') {
    sortedCompanies.sort(
      (a, b) =>
        parseCompanyDate(a.incorporated) -
        parseCompanyDate(b.incorporated)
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

  const hasActiveFilters =
    search.trim() !== '' || state !== '' || status !== '';

  // Clear all filters
  const clearFilters = () => {
    setSearch('');
    setState('');
    setStatus('');
    setSortBy('relevance');
    setCurrentPage(1);
  };

  // Format Indian currency
  const formatCapital = (value) => {
    if (!value) return 'Not available';

    const amount = parseCapital(value);

    if (!amount) {
      return `₹${value}`;
    }

    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* NAVBAR */}
      <nav className="border-b border-[#D7EADF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#164E3B] p-2">
              <Building2 className="text-white" size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#164E3B]">
                CompanySearch
              </h1>

              <p className="text-xs text-gray-500">
                Indian Company Directory
              </p>
            </div>
          </div>

          <span className="hidden text-sm font-medium text-[#164E3B] sm:block">
            Smart Company Lookup
          </span>

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* HERO SECTION */}
        <section className="mb-10 text-center">

          <span className="inline-block rounded-full bg-[#E8F3EC] px-4 py-2 text-sm font-medium text-[#164E3B]">
            India's Company Information Platform
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#164E3B] sm:text-4xl lg:text-5xl">
            Find Any Indian Company
            <span className="block text-[#78A98A]">
              Instantly
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Search registered companies and LLPs using company
            names, previous names, CIN or LLPIN.
            Find company information quickly and easily.
          </p>

        </section>

        {/* SEARCH AND FILTER SECTION */}
        <section className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm sm:p-8">

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#164E3B]">
              Search Company Details
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Enter a company name or identification number.
            </p>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#164E3B]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearch('');
                  setCurrentPage(1);
                }

                if (e.key === 'Enter') {
                  e.target.blur();
                }
              }}
              placeholder="Search by company name, previous name, CIN or LLPIN..."
              className="w-full rounded-xl border border-[#D7EADF] bg-white py-4 pl-12 pr-12 text-sm text-[#19352A] outline-none transition focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF] sm:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#164E3B]"
              >
                <X size={20} />
              </button>
            )}

          </div>

          <p className="mt-3 text-xs text-gray-500 sm:text-sm">
            Try searching by:
            <span className="ml-2 font-medium text-[#164E3B]">
              Company name · Previous name · CIN · LLPIN
            </span>
          </p>

          <p className="mt-2 text-xs text-gray-400">
            Tip: Press Enter to finish searching or Esc to clear your search.
          </p>

          {/* FILTERS */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label
                htmlFor="state-filter"
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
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
                className="mb-2 block text-sm font-medium text-[#19352A]"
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
                className="w-full rounded-xl border border-[#D7EADF] bg-white p-3 text-sm outline-none focus:border-[#164E3B] focus:ring-2 focus:ring-[#D7EADF]"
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
                className="rounded-lg px-4 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC]"
              >
                <X size={16} className="mr-1 inline" />
                Clear All Filters
              </button>
            </div>
          )}

        </section>

        {/* STATISTICS */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Database className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-2xl font-bold text-[#164E3B]">
              {loading ? '...' : companies.length}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Company Records
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <Search className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Smart Search
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Fuzzy Name Matching
            </p>
          </div>

          <div className="rounded-xl border border-[#D7EADF] bg-white p-5">
            <ShieldCheck className="mb-3 text-[#164E3B]" size={25} />

            <p className="text-lg font-bold text-[#164E3B]">
              Quick Lookup
            </p>

            <p className="mt-1 text-sm text-gray-500">
              CIN and LLPIN Search
            </p>
          </div>

        </section>

        {/* SEARCH RESULTS */}
        <section className="mt-10">

          {loading && (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="font-medium text-[#164E3B]">
                Loading company records...
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <p className="font-semibold text-red-600">
                Unable to load company records
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && hasActiveFilters && (
            <>

              {/* RESULTS HEADER */}
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                  <h3 className="text-xl font-bold text-[#164E3B]">
                    Search Results
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredCompanies.length} matching companies found
                  </p>
                </div>

                {/* SORT DROPDOWN */}
                <div className="flex flex-wrap items-center gap-2">
                  <ArrowUpDown size={17} className="text-[#164E3B]" />

                  <label
                    htmlFor="sort-companies"
                    className="text-sm font-medium text-[#164E3B]"
                  >
                    Sort by:
                  </label>

                  <select
                    id="sort-companies"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="rounded-lg border border-[#D7EADF] bg-white px-3 py-2 text-sm text-[#164E3B] outline-none focus:border-[#164E3B]"
                  >
                    <option value="relevance">Most Relevant</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="date-newest">Newest Companies</option>
                    <option value="date-oldest">Oldest Companies</option>
                    <option value="capital-high">Highest Capital</option>
                    <option value="capital-low">Lowest Capital</option>
                  </select>
                </div>

              </div>

              {/* COMPANY CARDS */}
              {sortedCompanies.length > 0 ? (

                <div className="space-y-5">

                  {currentCompanies.map((company) => (

                    <div
                      key={company.company_number}
                      className="rounded-2xl border border-[#D7EADF] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                    >

                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div className="min-w-0 flex-1">

                          <h4 className="break-words text-lg font-bold text-[#164E3B]">
                            {company.name}
                          </h4>

                          <p className="mt-2 break-all text-sm text-gray-500">
                            CIN / LLPIN: {company.company_number}
                          </p>

                        </div>

                        <span className="rounded-full bg-[#E8F3EC] px-4 py-1.5 text-xs font-semibold text-[#164E3B]">
                          {company.status || 'Status unavailable'}
                        </span>

                      </div>

                      <div className="my-5 border-t border-[#D7EADF]" />

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                          <p className="text-xs text-gray-500">
                            <MapPin size={14} className="mr-1 inline" />
                            State
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.state || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Previous Company Name
                          </p>

                          <p className="mt-1 break-words font-medium text-[#19352A]">
                            {company.old_name || 'No previous name'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <CalendarDays size={14} className="mr-1 inline" />
                            Incorporation Date
                          </p>

                          <p className="mt-1 font-medium text-[#19352A]">
                            {company.incorporated || 'Not available'}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            <IndianRupee size={14} className="mr-1 inline" />
                            Paid-up Capital
                          </p>

                          <p className="mt-1 font-semibold text-[#164E3B]">
                            {formatCapital(company.paid_up_capital_inr)}
                          </p>
                        </div>

                      </div>

                      {/* VIEW FULL DETAILS */}
                      <div className="mt-6 border-t border-[#D7EADF] pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCompany(company)}
                          className="rounded-lg bg-[#164E3B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103D2E]"
                        >
                          View Full Details
                        </button>
                      </div>

                    </div>

                  ))}

                  {/* PAGINATION */}
                  {totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D7EADF] bg-white p-4">

                      <p className="text-sm text-gray-500">
                        Showing {startIndex + 1}–
                        {Math.min(
                          startIndex + companiesPerPage,
                          sortedCompanies.length
                        )}{' '}
                        of {sortedCompanies.length} companies
                      </p>

                      <div className="flex items-center gap-3">

                        <button
                          type="button"
                          disabled={currentPage === 1}
                          onClick={() =>
                            setCurrentPage((page) => page - 1)
                          }
                          className="flex items-center gap-1 rounded-lg border border-[#D7EADF] px-3 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ChevronLeft size={17} />
                          Previous
                        </button>

                        <span className="text-sm font-medium text-[#164E3B]">
                          {currentPage} / {totalPages}
                        </span>

                        <button
                          type="button"
                          disabled={currentPage === totalPages}
                          onClick={() =>
                            setCurrentPage((page) => page + 1)
                          }
                          className="flex items-center gap-1 rounded-lg border border-[#D7EADF] px-3 py-2 text-sm font-medium text-[#164E3B] transition hover:bg-[#E8F3EC] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Next
                          <ChevronRight size={17} />
                        </button>

                      </div>
                    </div>
                  )}

                </div>

              ) : (

                <div className="rounded-2xl border border-[#D7EADF] bg-white p-10 text-center">

                  <Search
                    size={40}
                    className="mx-auto mb-4 text-[#78A98A]"
                  />

                  <h4 className="text-lg font-bold text-[#164E3B]">
                    No Companies Found
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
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

      {/* COMPANY DETAILS MODAL */}
      {selectedCompany && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedCompany(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-start justify-between gap-4">

              <div>
                <p className="text-sm font-medium text-[#78A98A]">
                  COMPANY INFORMATION
                </p>

                <h2
                  id="company-modal-title"
                  className="mt-2 text-xl font-bold text-[#164E3B]"
                >
                  {selectedCompany.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCompany(null)}
                aria-label="Close details"
                className="rounded-full p-2 text-gray-500 hover:bg-[#E8F3EC] hover:text-[#164E3B]"
              >
                <X size={22} />
              </button>

            </div>

            <div className="my-6 border-t border-[#D7EADF]" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <p className="text-xs text-gray-500">Company Name</p>
                <p className="mt-1 break-words font-medium text-[#19352A]">
                  {selectedCompany.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">CIN / LLPIN</p>
                <p className="mt-1 break-all font-medium text-[#19352A]">
                  {selectedCompany.company_number}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Previous Company Name</p>
                <p className="mt-1 break-words font-medium text-[#19352A]">
                  {selectedCompany.old_name || 'No previous name'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Company Status</p>
                <p className="mt-1 font-medium text-[#19352A]">
                  {selectedCompany.status || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Registered State</p>
                <p className="mt-1 font-medium text-[#19352A]">
                  {selectedCompany.state || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Incorporation Date</p>
                <p className="mt-1 font-medium text-[#19352A]">
                  {selectedCompany.incorporated || 'Not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Paid-up Capital</p>
                <p className="mt-1 font-semibold text-[#164E3B]">
                  {formatCapital(selectedCompany.paid_up_capital_inr)}
                </p>
              </div>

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
      <footer className="mt-12 border-t border-[#D7EADF] bg-white">

        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 lg:px-8">

          <p className="font-semibold text-[#164E3B]">
            CompanySearch
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Smart Indian Company Directory
          </p>

          <p className="mt-3 text-xs text-gray-400">
            © 2026 CompanySearch. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
</CodeBlock>

### After replacing the file

1. Save `App.jsx`.
2. Check your browser.
3. Search for a company.
4. Test the filters, sorting, pagination and View Full Details button.

**One important note:** Date sorting supports `DD-MM-YYYY`, `DD/MM/YYYY` and JavaScript-readable date formats. If your CSV uses another format, we can adjust it.

Tell me whether the updated website runs without errors. Then we'll move to **Step 23 — Professional Loading Animation and Skeleton Cards**.

---
