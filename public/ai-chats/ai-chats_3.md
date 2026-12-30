## Search Autocomplete Suggestions

### User

next

### Assistant

Let's move to Step 24 --- Add Search Autocomplete Suggestions.

When users type a company name, they will see matching company
suggestions below the search box. They can click a suggestion to select
it.

#### 24.1 --- Add suggestion logic

Open src/App.jsx.

Find your search-related state declarations and add:

``` javascript
const [showSuggestions, setShowSuggestions] = useState(false);
```

Below your matchingCompanies declaration, add:

``` javascript
const suggestions = search.trim().length >= 2
  ? searchCompanies(companies, search)
      .slice(0, 5)
  : [];
```

#### 24.2 --- Update the search input

Find your search input and update its onChange:

``` jsx
onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
  setShowSuggestions(true);
}}
```

Add this property to the same input:

``` jsx
onFocus={() => setShowSuggestions(true)}
```

#### 24.3 --- Display suggestions below the search box

Immediately after the search input's outer div, add:

``` jsx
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

#### 24.4 --- Close suggestions when clicking elsewhere

Add this to your search input's existing onKeyDown handler:

``` javascript
if (e.key === 'Escape') {
  setSearch('');
  setCurrentPage(1);
  setShowSuggestions(false);
}
```

Also, in the suggestion selection code, we already close the dropdown
using setShowSuggestions(false).

#### 24.5 --- Test it

-   Type at least two letters of a company name.
-   Check whether up to five suggestions appear.
-   Click a suggestion.
-   Confirm that the selected company appears in your search results.
-   Try searching using a previous company name.

Step 24 complete

Next: Step 25 --- Add Recent Searches, allowing users to quickly reuse
their previous searches during the current session.
