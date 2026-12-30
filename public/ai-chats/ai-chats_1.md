## Project Requirements and Setup

### User

i need to create a website

1.  Smart Company Search

The search system must find companies using three different types of
information.

A. Search by Company Name

-   Search using the registered company name.
-   Support partial name searches.
-   Display relevant matching companies.

B. Search by Old Company Name

-   Search using a company's previous registered name.
-   Identify the company using its old name.
-   Display its current registered name.

C. Search by Company Number

-   Search using CIN (Corporate Identity Number).
-   Search using LLPIN (Limited Liability Partnership Identification
    Number).
-   Identify the correct company using its registration number.

D. Spelling Mistake Support

-   Handle spelling mistakes.
-   Use fuzzy search or approximate matching.
-   Find relevant companies even when users make typing errors.
-   Rank the closest matching results appropriately.

2.  Company Information

Display enough information to distinguish between companies with similar
names.

-   Company Name: Official registered company name.
-   Company Number: CIN or LLPIN.
-   State: Registered state.
-   Company Status: Current company status.
-   Previous Name: Old registered name, if available.

Similar company names must be distinguishable using their registration
numbers, states and statuses.

3.  Filter by State

-   Provide a state selection option.
-   Display available states from the dataset.
-   Show only companies belonging to the selected state.
-   Allow users to clear the selected filter.
-   State filtering must work together with company search.

4.  Filter by Company Status

-   Provide a company status selection option.
-   Display available statuses from the dataset.
-   Show only companies matching the selected status.
-   Allow users to clear the selected filter.
-   Status filtering must work together with company search and state
    filtering.

5.  No Results Handling

-   Display a clear "No Results Found" message.
-   Avoid showing a blank screen.
-   Suggest checking spelling.
-   Suggest searching using the old company name.
-   Suggest searching using CIN/LLPIN.
-   Allow users to clear filters and try again.

6.  Input Handling and Responsive Design

A. Empty Input

-   Handle an empty search box properly.
-   Show a suitable initial state.
-   Avoid unnecessary error messages.

B. Incorrect Input

-   Handle random characters and invalid search queries.
-   Display a helpful message when there are no matches.

C. Very Long Input

-   Handle unusually long search queries without breaking the layout.
-   Prevent UI overflow.
-   Keep the website responsive.

D. Mobile and Desktop

-   Support mobile phones, tablets and laptops.
-   Keep search results readable.
-   Make filters easy to access.
-   Provide comfortable buttons and input fields.
-   Maintain consistent typography, spacing and colours.

Dataset

-   The search system must work with the provided dataset of 600
    fictional Indian companies and LLPs.

Final Mandatory Checklist

1.  Search by company name.
2.  Search by old company name.
3.  Search by CIN/LLPIN.
4.  Spelling mistake support.
5.  Display sufficient company information.
6.  State filtering.
7.  Status filtering.
8.  Helpful no-results message.
9.  Handle empty, incorrect and very long inputs.
10. Responsive mobile and desktop.

i have dataset of 600 company details in .csv format the fields are
company_number,name,old_name,state,incorporated,status,paid_up_capital_inr

### Assistant

Great! We can build this as a Smart Company Search Website using your
dataset of 600 fictional Indian companies and LLPs.

I recommend building a modern, responsive website with a clean
interface, intelligent search and multiple filters.

#### 1. Recommended technology stack

  Technology     Purpose
  -------------- --------------------------------------
  React.js       Frontend website
  JavaScript     Search and filtering logic
  Tailwind CSS   Responsive UI and styling
  PapaParse      Reading your CSV dataset
  Fuse.js        Fuzzy search and spelling correction
  Vite           Development and build tool

Why Fuse.js? It supports approximate matching, so even if someone types
a slightly incorrect company name, relevant companies can still appear.

#### 2. Website design

Company Finder

Smart Search\
Indian Company & LLP Database · 600 Records

Find a company

Enter company name, old name or CIN/LLPIN...

Example: Tata, ABC Technologies or CIN number

State

All States

Company Status

All Statuses

Search Results

Company details\
ABC Technologies Private Limited

Company Number: U72900TN2020PTC123456

Tamil Nadu\
Active\
Previous Name: ABC Solutions Private Limited

Incorporated: 2020 · Paid-up Capital: ₹10,00,000

Illustrative design using fictional sample information, not actual
dataset results.

#### 3. How the search will work

  Search type         Expected behaviour
  ------------------- ---------------------------------------
  Company name        Partial and full matching
  Old company name    Find company using previous name
  CIN                 Exact registration number matching
  LLPIN               Exact LLP registration matching
  Spelling mistakes   Fuzzy matching with relevance ranking

The state and status filters will work together with all search types.

#### 4. Project structure

``` text
company-finder/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   └── NoResults.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
└── index.html
```

#### 5. Let's start building!

Your CSV dataset

Please upload your .csv file containing the 600 company records.

Expected columns:

company_number, name, old_name, state, incorporated, status,
paid_up_capital_inr

600 records supported

One question: Do you want me to build this using React.js?

If you don't have a specific preference, I'll use React.js + Tailwind
CSS and provide the complete working project, including search, fuzzy
matching, filters and responsive design.
