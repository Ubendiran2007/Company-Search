import Papa from 'papaparse';

const REQUIRED_COLUMNS = ['company_number', 'name'];

export const loadCompanies = async (signal) => {
  let response;

  try {
    response = await fetch('/companies.csv', { signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error(
      'Unable to reach the company dataset file. Please check your connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(
      'The company dataset file (/companies.csv) could not be found or loaded.'
    );
  }

  const csvText = await response.text();

  if (!csvText.trim()) {
    throw new Error('The company dataset file appears to be empty.');
  }

  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (result.errors.length > 0 && result.data.length === 0) {
    throw new Error(
      'The company dataset file could not be read because its CSV format is invalid.'
    );
  }

  const fields = result.meta?.fields || [];
  const missingColumns = REQUIRED_COLUMNS.filter(
    (column) => !fields.includes(column)
  );

  if (missingColumns.length > 0) {
    throw new Error(
      'The company dataset is missing required columns (company_number, name).'
    );
  }

  const companies = result.data
    .filter((company) => company.company_number && company.name)
    .map((company) => ({
      company_number: String(company.company_number).trim(),
      name: String(company.name).trim(),
      old_name: String(company.old_name || '').trim(),
      state: String(company.state || '').trim(),
      incorporated: String(company.incorporated || '').trim(),
      status: String(company.status || '').trim(),
      paid_up_capital_inr: String(company.paid_up_capital_inr || '').trim(),
    }));

  if (companies.length === 0) {
    throw new Error(
      'No valid company records were found in the dataset file.'
    );
  }

  return companies;
};
