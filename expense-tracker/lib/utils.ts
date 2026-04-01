export const DEFAULT_CATEGORIES = [
  { name: 'Food', icon: 'utensils', color: '#EF4444' },
  { name: 'Transport', icon: 'car', color: '#3B82F6' },
  { name: 'Housing', icon: 'home', color: '#8B5CF6' },
  { name: 'Health', icon: 'heart', color: '#EC4899' },
  { name: 'Entertainment', icon: 'film', color: '#F59E0B' },
  { name: 'Shopping', icon: 'shopping-bag', color: '#10B981' },
  { name: 'Education', icon: 'book', color: '#6366F1' },
  { name: 'Utilities', icon: 'zap', color: '#14B8A6' },
  { name: 'Travel', icon: 'plane', color: '#06B6D4' },
  { name: 'Other', icon: 'tag', color: '#6B7280' },
];

export const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  INR: '₹',
  AUD: 'A$',
  CAD: 'C$',
};

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  const symbol = CURRENCY_SYMBOLS[currency] || currency;
  return `${symbol}${amount.toFixed(2)}`;
};
