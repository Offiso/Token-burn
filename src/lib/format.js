import { format as fnsFormat } from 'date-fns';

const numberFmt = new Intl.NumberFormat('en-US');
const compactFmt = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const currencyFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const currencyCompactFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 });
const percentFmt = new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function formatNumber(n) {
  return numberFmt.format(n);
}

export function formatCompact(n) {
  return compactFmt.format(n);
}

export function formatCurrency(n) {
  return currencyFmt.format(n);
}

export function formatCurrencyCompact(n) {
  return currencyCompactFmt.format(n);
}

export function formatPercent(n) {
  return percentFmt.format(n);
}

export function formatDate(date, pattern = 'MMM d') {
  return fnsFormat(new Date(date), pattern);
}

export function formatDateFull(date) {
  return fnsFormat(new Date(date), 'MMM d, yyyy');
}

export function formatRelative(date) {
  const now = Date.now();
  const diff = now - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}
