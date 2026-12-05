function amountToCents(amount) {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new TypeError('Transaction amounts must be positive finite numbers.');
  }

  return Math.round(amount * 100);
}

export function calculateTotals(transactions) {
  const totals = transactions.reduce(
    (result, transaction) => {
      const cents = amountToCents(transaction.amount);

      if (transaction.type === 'income') {
        result.incomeCents += cents;
      } else if (transaction.type === 'expense') {
        result.expenseCents += cents;
      } else {
        throw new TypeError(`Unsupported transaction type: ${transaction.type}`);
      }

      return result;
    },
    { incomeCents: 0, expenseCents: 0 },
  );

  return {
    income: totals.incomeCents / 100,
    expenses: totals.expenseCents / 100,
    balance: (totals.incomeCents - totals.expenseCents) / 100,
  };
}

export function sortTransactions(transactions) {
  return [...transactions].sort((first, second) => {
    return (
      second.date.localeCompare(first.date) ||
      (second.createdAt ?? '').localeCompare(first.createdAt ?? '')
    );
  });
}

export function getTransactionMonths(transactions) {
  return [...new Set(transactions.map(({ date }) => date.slice(0, 7)))].sort(
    (first, second) => second.localeCompare(first),
  );
}

export function filterTransactions(transactions, filters) {
  const search = filters.search.trim().toLowerCase();

  const filtered = transactions.filter((transaction) => {
    const matchesMonth =
      filters.month === 'all' || transaction.date.startsWith(filters.month);
    const matchesCategory =
      filters.categoryId === 'all' ||
      transaction.categoryId === filters.categoryId;
    const matchesType =
      filters.type === 'all' || transaction.type === filters.type;
    const searchableText = `${transaction.title} ${transaction.notes}`.toLowerCase();

    return (
      matchesMonth &&
      matchesCategory &&
      matchesType &&
      (!search || searchableText.includes(search))
    );
  });

  return sortTransactions(filtered);
}

export function calculateExpenseCategories(transactions, categories, limit = 5) {
  const categoriesById = new Map(
    categories.map((category) => [category.id, category]),
  );
  const totalsByCategory = new Map();

  for (const transaction of transactions) {
    if (transaction.type !== 'expense') {
      continue;
    }

    const category = categoriesById.get(transaction.categoryId);
    if (!category || category.type !== 'expense') {
      throw new Error(
        `Invalid expense category for transaction ${transaction.id}.`,
      );
    }

    const currentCents = totalsByCategory.get(category.id) ?? 0;
    totalsByCategory.set(
      category.id,
      currentCents + amountToCents(transaction.amount),
    );
  }

  const expenseCents = [...totalsByCategory.values()].reduce(
    (total, cents) => total + cents,
    0,
  );

  return [...totalsByCategory.entries()]
    .map(([categoryId, cents]) => {
      const category = categoriesById.get(categoryId);
      return {
        id: category.id,
        name: category.name,
        color: category.color,
        total: cents / 100,
        percentage:
          expenseCents === 0 ? 0 : Math.round((cents / expenseCents) * 100),
        cents,
      };
    })
    .sort((first, second) => {
      return second.cents - first.cents || first.name.localeCompare(second.name);
    })
    .slice(0, limit)
    .map(({ cents, ...category }) => category);
}

export function getRecentTransactions(transactions, categories, limit = 5) {
  const categoriesById = new Map(
    categories.map((category) => [category.id, category]),
  );

  return sortTransactions(transactions)
    .slice(0, limit)
    .map((transaction) => {
      const category = categoriesById.get(transaction.categoryId);
      if (!category || category.type !== transaction.type) {
        throw new Error(
          `Invalid category for transaction ${transaction.id}.`,
        );
      }

      return {
        ...transaction,
        categoryName: category.name,
        categoryColor: category.color,
      };
    });
}
