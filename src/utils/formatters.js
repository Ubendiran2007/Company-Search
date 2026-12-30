export const parseCapital = (value) => {
  const amount = Number(String(value || '').replace(/,/g, ''));
  return Number.isFinite(amount) ? amount : 0;
};

export const parseDate = (value) => {
  if (!value) return 0;

  const input = String(value).trim();

  // YYYY-MM-DD
  let match = input.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (match) {
    return new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3])
    ).getTime();
  }

  // DD-MM-YYYY or DD/MM/YYYY
  match = input.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

  if (match) {
    return new Date(
      Number(match[3]),
      Number(match[2]) - 1,
      Number(match[1])
    ).getTime();
  }

  const parsed = new Date(input).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const formatCapital = (value) => {
  if (!value) return 'Not available';

  const amount = parseCapital(value);

  return `₹${amount.toLocaleString('en-IN')}`;
};
