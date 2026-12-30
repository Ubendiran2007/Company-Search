const PageLoader = ({ darkMode }) => {
  const textClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#A7D7B5]/40 border-t-[#164E3B]" />
      <p className={`text-sm font-medium ${textClass}`}>Loading page…</p>
    </div>
  );
};

export default PageLoader;
