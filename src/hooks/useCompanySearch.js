import { useCallback, useMemo, useState } from 'react';
import { searchCompanies } from '../utils/searchCompanies';

const MAX_SUGGESTIONS = 5;
const MIN_SUGGESTION_LENGTH = 1;

const useCompanySearch = (companies, initialQuery = '') => {
  const [search, setSearch] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const matchingCompanies = useMemo(() => {
    return search.trim() ? searchCompanies(companies, search) : companies;
  }, [companies, search]);

  const suggestions = useMemo(() => {
    return search.trim().length >= MIN_SUGGESTION_LENGTH
      ? matchingCompanies.slice(0, MAX_SUGGESTIONS)
      : [];
  }, [matchingCompanies, search]);

  const clearSearch = useCallback(() => {
    setSearch('');
    setShowSuggestions(false);
  }, []);

  return {
    search,
    setSearch,
    showSuggestions,
    setShowSuggestions,
    matchingCompanies,
    suggestions,
    clearSearch,
  };
};

export default useCompanySearch;
