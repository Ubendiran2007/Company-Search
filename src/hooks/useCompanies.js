import { useCallback, useEffect, useState } from 'react';
import { loadCompanies } from '../utils/csvParser';

const useCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await loadCompanies(controller.signal);
        setCompanies(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error('Company dataset error:', err);
        setError(
          err.message ||
            'Failed to load company data. Please try again.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCompanies();

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((count) => count + 1);
  }, []);

  return { companies, loading, error, retry };
};

export default useCompanies;
