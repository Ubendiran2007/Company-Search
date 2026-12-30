import { useCallback, useMemo, useState } from 'react';
import { parseCapital, parseDate } from '../utils/formatters';

const useFilters = (allCompanies, matchingCompanies) => {
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('relevance');

  const states = useMemo(() => {
    return [
      ...new Set(allCompanies.map((company) => company.state).filter(Boolean)),
    ].sort();
  }, [allCompanies]);

  const statuses = useMemo(() => {
    return [
      ...new Set(allCompanies.map((company) => company.status).filter(Boolean)),
    ].sort();
  }, [allCompanies]);

  const filteredCompanies = useMemo(() => {
    return matchingCompanies.filter((company) => {
      const matchesState = !state || company.state === state;
      const matchesStatus = !status || company.status === status;

      return matchesState && matchesStatus;
    });
  }, [matchingCompanies, state, status]);

  const sortedCompanies = useMemo(() => {
    const result = [...filteredCompanies];

    switch (sortBy) {
      case 'name-asc':
        result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        break;
      case 'name-desc':
        result.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
        break;
      case 'capital-high':
        result.sort(
          (a, b) =>
            parseCapital(b.paid_up_capital_inr) -
            parseCapital(a.paid_up_capital_inr)
        );
        break;
      case 'capital-low':
        result.sort(
          (a, b) =>
            parseCapital(a.paid_up_capital_inr) -
            parseCapital(b.paid_up_capital_inr)
        );
        break;
      case 'date-newest':
        result.sort(
          (a, b) => parseDate(b.incorporated) - parseDate(a.incorporated)
        );
        break;
      case 'date-oldest':
        result.sort(
          (a, b) => parseDate(a.incorporated) - parseDate(b.incorporated)
        );
        break;
      default:
        break;
    }

    return result;
  }, [filteredCompanies, sortBy]);

  const clearFilterValues = useCallback(() => {
    setState('');
    setStatus('');
  }, []);

  return {
    state,
    setState,
    status,
    setStatus,
    sortBy,
    setSortBy,
    states,
    statuses,
    filteredCompanies,
    sortedCompanies,
    clearFilterValues,
  };
};

export default useFilters;
