import categories from '../data/categories.json';

function isValidCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function normalizeAmount(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, '')
    .replace(',', '.');
}

export function validateTransaction(values) {
  const errors = {};
  const title = String(values.title ?? '').trim();
  const amount = normalizeAmount(values.amount);
  const notes = String(values.notes ?? '').trim();

  if (title.length < 2 || title.length > 60) {
    errors.title = 'Enter a title between 2 and 60 characters.';
  }

  if (!amount) {
    errors.amount = 'Enter an amount.';
  } else if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    errors.amount = 'Enter a number like 25 or 12.50 (up to two decimals).';
  } else if (Number(amount) <= 0 || Number(amount) > 1000000) {
    errors.amount = 'Amount must be greater than 0 and no more than 1,000,000.';
  }

  if (!['income', 'expense'].includes(values.type)) {
    errors.type = 'Choose income or expense.';
  }

  const category = categories.find(({ id }) => id === values.categoryId);
  if (!category) {
    errors.categoryId = 'Choose a category.';
  } else if (category.type !== values.type) {
    errors.categoryId = 'Choose a category that matches the transaction type.';
  }

  if (!values.date || !isValidCalendarDate(values.date)) {
    errors.date = 'Enter a valid date.';
  }

  if (notes.length > 200) {
    errors.notes = 'Notes must be 200 characters or fewer.';
  }

  return errors;
}

export function isValidStoredTransaction(transaction) {
  if (
    !transaction ||
    typeof transaction !== 'object' ||
    Array.isArray(transaction)
  ) {
    return false;
  }

  const { id, title, amount, notes = '', createdAt } = transaction;
  if (typeof id !== 'string' || id.trim() === '') {
    return false;
  }
  if (typeof title !== 'string' || typeof notes !== 'string') {
    return false;
  }
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return false;
  }
  if (createdAt !== undefined && typeof createdAt !== 'string') {
    return false;
  }

  const errors = validateTransaction({
    ...transaction,
    notes,
    amount: String(amount),
  });
  return Object.keys(errors).length === 0;
}

export function sanitizeTransactions(transactions) {
  const seenIds = new Set();
  const valid = [];

  for (const transaction of transactions) {
    if (!isValidStoredTransaction(transaction) || seenIds.has(transaction.id)) {
      continue;
    }

    seenIds.add(transaction.id);
    valid.push({ ...transaction, notes: transaction.notes ?? '' });
  }

  return { transactions: valid, skipped: transactions.length - valid.length };
}
