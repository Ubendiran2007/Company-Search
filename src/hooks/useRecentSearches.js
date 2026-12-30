import { useCallback, useState } from 'react';

const MAX_RECENT_SEARCHES = 5;

const useRecentSearches = () => {
  const [recentSearches, setRecentSearches] = useState([]);

  const addRecentSearch = useCallback((value) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) return;

    setRecentSearches((previous) =>
      [
        trimmedValue,
        ...previous.filter(
          (item) => item.toLowerCase() !== trimmedValue.toLowerCase()
        ),
      ].slice(0, MAX_RECENT_SEARCHES)
    );
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  return {
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  };
};

export default useRecentSearches;
