import Fuse from 'fuse.js';

const fuseCache = new WeakMap();

const FUSE_OPTIONS = {
  keys: [
    { name: 'name', weight: 0.5 },
    { name: 'old_name', weight: 0.3 },
    { name: 'company_number', weight: 0.2 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
};

const getFuseInstance = (companies) => {
  if (!fuseCache.has(companies)) {
    fuseCache.set(companies, new Fuse(companies, FUSE_OPTIONS));
  }

  return fuseCache.get(companies);
};

export const searchCompanies = (companies, query) => {
  const searchTerm = (query || '').trim().toLowerCase();

  if (!searchTerm || !Array.isArray(companies) || companies.length === 0) {
    return [];
  }

  const seen = new Set();
  const exactResults = [];

  const addUnique = (matches) => {
    for (const company of matches) {
      if (!seen.has(company.company_number)) {
        seen.add(company.company_number);
        exactResults.push(company);
      }
    }
  };

  // 1. Exact CIN / LLPIN match
  addUnique(
    companies.filter(
      (company) => company.company_number?.toLowerCase() === searchTerm
    )
  );

  // 2. Exact current company name
  addUnique(
    companies.filter((company) => company.name?.toLowerCase() === searchTerm)
  );

  // 3. Exact previous company name
  addUnique(
    companies.filter(
      (company) => company.old_name?.toLowerCase() === searchTerm
    )
  );

  // 4. Cached fuzzy search (exact matches excluded via seen set)
  const fuse = getFuseInstance(companies);
  const fuzzyMatches = fuse
    .search(searchTerm)
    .map((result) => result.item)
    .filter((company) => !seen.has(company.company_number));

  return [...exactResults, ...fuzzyMatches];
};
