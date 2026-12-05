export const TRANSACTIONS_STORAGE_KEY = 'punguta_transactions';
export const INITIALIZED_STORAGE_KEY = 'punguta_initialized';

export function readJson(key) {
  try {
    const serialized = window.localStorage.getItem(key);
    if (serialized === null) {
      return { exists: false, value: undefined, error: null };
    }

    return { exists: true, value: JSON.parse(serialized), error: null };
  } catch (error) {
    return { exists: false, value: undefined, error };
  }
}

export function writeJson(key, value) {
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) {
      return { error: new TypeError('Value cannot be serialized as JSON.') };
    }

    window.localStorage.setItem(key, serialized);
    return { error: null };
  } catch (error) {
    return { error };
  }
}

export function initializeTransactions(seedTransactions) {
  const seed = seedTransactions.map((transaction) => ({ ...transaction }));
  const initialized = readJson(INITIALIZED_STORAGE_KEY);

  if (initialized.error) {
    return { transactions: seed, error: initialized.error };
  }

  if (!initialized.exists || initialized.value !== true) {
    const transactionWrite = writeJson(TRANSACTIONS_STORAGE_KEY, seed);
    if (transactionWrite.error) {
      return { transactions: seed, error: transactionWrite.error };
    }

    const initializedWrite = writeJson(INITIALIZED_STORAGE_KEY, true);
    return { transactions: seed, error: initializedWrite.error };
  }

  const storedTransactions = readJson(TRANSACTIONS_STORAGE_KEY);
  if (storedTransactions.error) {
    return { transactions: [], error: storedTransactions.error };
  }

  if (!storedTransactions.exists) {
    return {
      transactions: [],
      error: new Error('Initialized transaction data is missing from localStorage.'),
    };
  }

  if (!Array.isArray(storedTransactions.value)) {
    return {
      transactions: [],
      error: new TypeError('Stored transactions must be an array.'),
    };
  }

  return { transactions: storedTransactions.value, error: null };
}
