import { useState } from 'react';
import { Download, FileText, Loader2, X } from 'lucide-react';
import { exportToCSV } from '../../utils/exportToCSV';
import { exportToPDF } from '../../utils/exportToPDF';

const ExportButtons = ({ companies, darkMode }) => {
  const [exportingPDF, setExportingPDF] = useState(false);
  const [exportError, setExportError] = useState(null);
  const isDisabled = companies.length === 0;

  const handleExportCSV = () => {
    setExportError(null);
    if (isDisabled) {
      setExportError('No company records are available to export as CSV.');
      return;
    }

    try {
      exportToCSV(companies);
    } catch (error) {
      console.error('CSV export failed:', error);
      setExportError('Unable to generate CSV export. Please try again.');
    }
  };

  const handleExportPDF = async () => {
    setExportError(null);
    if (isDisabled) {
      setExportError('No company records are available to export as PDF.');
      return;
    }

    try {
      setExportingPDF(true);
      await exportToPDF(companies);
    } catch (error) {
      console.error('PDF export failed:', error);
      setExportError('Unable to generate PDF export. Please try again.');
    } finally {
      setExportingPDF(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <button
          type="button"
          onClick={handleExportCSV}
          disabled={isDisabled}
          title={`Export ${companies.length} records as CSV`}
          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#164E3B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#103D2E] hover:shadow disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
        >
          <Download size={16} aria-hidden="true" />
          <span>Export CSV</span>
        </button>

        <button
          type="button"
          onClick={handleExportPDF}
          disabled={isDisabled || exportingPDF}
          aria-busy={exportingPDF}
          title={`Export ${companies.length} records as PDF`}
          className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none ${
            darkMode
              ? 'border-[#A7D7B5]/70 text-[#A7D7B5] hover:bg-[#22392D]'
              : 'border-[#164E3B] text-[#164E3B] hover:bg-[#E8F3EC]'
          }`}
        >
          {exportingPDF ? (
            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
          ) : (
            <FileText size={16} aria-hidden="true" />
          )}
          <span>{exportingPDF ? 'Exporting…' : 'Export PDF'}</span>
        </button>
      </div>

      {exportError && (
        <div
          role="alert"
          aria-live="assertive"
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${
            darkMode
              ? 'border-red-500/40 bg-red-500/10 text-red-300'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          <span>{exportError}</span>
          <button
            type="button"
            onClick={() => setExportError(null)}
            aria-label="Dismiss export error"
            className="rounded p-0.5 transition hover:bg-black/10"
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButtons;
