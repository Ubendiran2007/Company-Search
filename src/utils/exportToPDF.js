export const exportToPDF = async (companies) => {
  if (!companies || companies.length === 0) {
    alert('No company records available to export.');
    return;
  }

  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  doc.setFontSize(18);
  doc.setTextColor(22, 78, 59);

  doc.text('CompanySearch - Indian Company Directory', 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);

  doc.text(`Total Records: ${companies.length}`, 14, 26);

  const tableRows = companies.map((company) => [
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
