import Papa from 'papaparse';

export const exportToCSV = (companies) => {
  if (!companies || companies.length === 0) {
    alert('No company records available to export.');
    return;
  }

  const exportData = companies.map((company) => ({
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
