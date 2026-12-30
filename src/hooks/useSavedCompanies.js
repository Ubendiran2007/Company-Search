import { useCallback, useEffect, useMemo, useState } from 'react';

const SAVED_STORAGE_KEY = 'company-search-saved';

const deduplicateCompanies = (list) => {
  const seen = new Set();
  const unique = [];

  for (const company of list) {
    const id = company?.company_number;
    if (id && !seen.has(id)) {
      seen.add(id);
      unique.push(company);
    }
  }

  return unique;
};

const loadSavedCompanies = () => {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? deduplicateCompanies(parsed) : [];
  } catch {
    return [];
  }
};

const useSavedCompanies = () => {
  const [savedCompanies, setSavedCompanies] = useState(loadSavedCompanies);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedCompanies));
    } catch {
      // Ignore storage write errors (e.g., private browsing or quota limits)
    }
  }, [savedCompanies]);

  // Keep bookmarks synchronized across multiple open tabs
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === SAVED_STORAGE_KEY) {
        setSavedCompanies(loadSavedCompanies());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const savedIds = useMemo(
    () => new Set(savedCompanies.map((company) => company.company_number)),
    [savedCompanies]
  );

  const isSaved = useCallback(
    (companyNumber) => savedIds.has(companyNumber),
    [savedIds]
  );

  const toggleSaveCompany = useCallback((company) => {
    if (!company?.company_number) return;

    setSavedCompanies((previous) => {
      const exists = previous.some(
        (item) => item.company_number === company.company_number
      );

      if (exists) {
        return previous.filter(
          (item) => item.company_number !== company.company_number
        );
      }

      return [company, ...previous];
    });
  }, []);

  const clearSavedCompanies = useCallback(() => {
    setSavedCompanies([]);
  }, []);

  return {
    savedCompanies,
    savedCount: savedCompanies.length,
    isSaved,
    toggleSaveCompany,
    clearSavedCompanies,
  };
};

export default useSavedCompanies;
