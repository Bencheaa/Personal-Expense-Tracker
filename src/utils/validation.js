import categories from '../data/categories.json';

function isValidCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateTransaction(values) {
  const errors = {};
  const title = String(values.title ?? '').trim();
  const amount = String(values.amount ?? '').trim();
  const notes = String(values.notes ?? '').trim();

  if (title.length < 2 || title.length > 60) {
    errors.title = 'Enter a title between 2 and 60 characters.';
  }

  if (!amount) {
    errors.amount = 'Enter an amount.';
  } else if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    errors.amount = 'Use a number with no more than two decimal places.';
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
