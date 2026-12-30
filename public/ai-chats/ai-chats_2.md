## CSV Parser

### User

next

### Assistant

Perfect! Let's move to Step 7.2 --- Create the CSV Parser.

This file will read the company CSV data and convert it into JavaScript
objects.

#### 1. Open `src/utils/csvParser.js`

Paste this complete code:

``` javascript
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
```

#### 2. What does this code do?

-   Reads companies.csv from the public folder.
-   Uses PapaParse to convert CSV rows into JavaScript objects.
-   Removes records without a company number or company name.
-   Handles missing previous company names.
-   Returns clean company records.

#### 3. Save the file

Press Ctrl + S.

Step 7.2 complete

Next, we'll connect this parser to React using a custom hook called
useCompanies.js, so our website can load all company records
automatically.

Create the parser file and tell me when it's ready.
