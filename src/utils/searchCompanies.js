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
  minMatchCharLength: 1,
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

  // Return exact matches only so full-name / CIN / previous-name lookups
  // are never polluted by unrelated fuzzy matches sharing "Limited" / "Pvt Ltd"
  if (exactResults.length > 0) {
    return exactResults;
  }

  // 4. Cached fuzzy search for partial queries, typos, and short prefixes
  const fuse = getFuseInstance(companies);
  return fuse.search(searchTerm).map((result) => result.item);
};
