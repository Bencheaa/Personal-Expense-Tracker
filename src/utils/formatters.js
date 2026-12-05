const currencyFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'RON',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const monthFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

export function formatSignedCurrency(amount) {
  const sign = amount > 0 ? '+' : amount < 0 ? '-' : '';
  return `${sign}${formatCurrency(Math.abs(amount))}`;
}

export function formatTransactionAmount(amount, type) {
  const sign = type === 'income' ? '+' : '-';
  return `${sign}${formatCurrency(amount)}`;
}

export function formatDate(date) {
  return dateFormatter.format(new Date(`${date}T00:00:00.000Z`));
}

export function formatMonth(month) {
  return monthFormatter.format(new Date(`${month}-01T00:00:00.000Z`));
}
