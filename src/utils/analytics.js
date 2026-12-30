import { parseCapital, parseDate } from './formatters';

const FALLBACK_COLORS = [
  '#164E3B',
  '#D6A84F',
  '#78A98A',
  '#3B7A5E',
  '#A7D7B5',
  '#94A3B8',
];

const isInactiveStatus = (status) => {
  const normalized = (status || '').toLowerCase();
  return (
    normalized.includes('strike') ||
    normalized.includes('inactive') ||
    normalized.includes('dissolved') ||
    normalized.includes('closed') ||
    normalized.includes('dormant') ||
    normalized.includes('liquidation')
  );
};

const getStatusColor = (status, index) => {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'active') return '#164E3B';
  if (isInactiveStatus(normalized)) return '#D6A84F';
  if (normalized.includes('amalgamated')) return '#78A98A';
  return FALLBACK_COLORS[index % FALLBACK_COLORS.length];
};

export const formatCompactINR = (amount) => {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';

  if (amount >= 1e7) {
    return `₹${(amount / 1e7).toFixed(2)} Cr`;
  }

  if (amount >= 1e5) {
    return `₹${(amount / 1e5).toFixed(2)} L`;
  }

  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
};

export const computeAnalytics = (companies) => {
  if (!companies || companies.length === 0) {
    return {
      totalCompanies: 0,
      activeCount: 0,
      activeRate: 0,
      inactiveCount: 0,
      inactiveRate: 0,
      otherStatusCount: 0,
      totalCapital: 0,
      averageCapital: 0,
      stateCount: 0,
      withPreviousNameCount: 0,
      earliestYear: null,
      latestYear: null,
      statusBreakdown: [],
      topStates: [],
      incorporationByDecade: [],
      topCompaniesByCapital: [],
    };
  }

  const stateMap = new Map();
  const statusMap = new Map();
  const decadeMap = new Map();

  let totalCapital = 0;
  let capitalCount = 0;
  let activeCount = 0;
  let inactiveCount = 0;
  let withPreviousNameCount = 0;
  let earliestYear = Infinity;
  let latestYear = -Infinity;

  companies.forEach((company) => {
    const state = company.state || 'Unknown';
    stateMap.set(state, (stateMap.get(state) || 0) + 1);

    const status = company.status || 'Unknown';
    statusMap.set(status, (statusMap.get(status) || 0) + 1);

    if (status.toLowerCase() === 'active') {
      activeCount += 1;
    } else if (isInactiveStatus(status)) {
      inactiveCount += 1;
    }

    if (company.old_name) {
      withPreviousNameCount += 1;
    }

    const capital = parseCapital(company.paid_up_capital_inr);
    if (capital > 0) {
      totalCapital += capital;
      capitalCount += 1;
    }

    const timestamp = parseDate(company.incorporated);
    if (timestamp > 0) {
      const year = new Date(timestamp).getFullYear();
      if (year < earliestYear) earliestYear = year;
      if (year > latestYear) latestYear = year;
      const decade = `${Math.floor(year / 10) * 10}s`;
      decadeMap.set(decade, (decadeMap.get(decade) || 0) + 1);
    }
  });

  const totalCompanies = companies.length;
  const otherStatusCount = Math.max(
    0,
    totalCompanies - activeCount - inactiveCount
  );

  const statusBreakdown = [...statusMap.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percentage: (count / totalCompanies) * 100,
    }))
    .sort((a, b) => b.count - a.count)
    .map((item, index) => ({
      ...item,
      color: getStatusColor(item.label, index),
    }));

  const topStates = [...stateMap.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percentage: (count / totalCompanies) * 100,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const incorporationByDecade = [...decadeMap.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percentage: (count / totalCompanies) * 100,
      sortKey: parseInt(label, 10),
    }))
    .sort((a, b) => a.sortKey - b.sortKey);

  const topCompaniesByCapital = [...companies]
    .sort(
      (a, b) =>
        parseCapital(b.paid_up_capital_inr) -
        parseCapital(a.paid_up_capital_inr)
    )
    .slice(0, 5);

  return {
    totalCompanies,
    activeCount,
    activeRate: (activeCount / totalCompanies) * 100,
    inactiveCount,
    inactiveRate: (inactiveCount / totalCompanies) * 100,
    otherStatusCount,
    totalCapital,
    averageCapital: capitalCount > 0 ? totalCapital / capitalCount : 0,
    stateCount: stateMap.size,
    withPreviousNameCount,
    earliestYear: Number.isFinite(earliestYear) ? earliestYear : null,
    latestYear: Number.isFinite(latestYear) ? latestYear : null,
    statusBreakdown,
    topStates,
    incorporationByDecade,
    topCompaniesByCapital,
  };
};
