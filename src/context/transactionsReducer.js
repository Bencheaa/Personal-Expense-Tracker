export const TRANSACTION_ACTIONS = Object.freeze({
  ADD: 'ADD_TRANSACTION',
  CLEAR_TOAST: 'CLEAR_TOAST',
  DELETE: 'DELETE_TRANSACTION',
  INITIALIZE: 'INIT_TRANSACTIONS',
  RESET: 'RESET_DEMO_DATA',
  SET_STORAGE_ERROR: 'SET_STORAGE_ERROR',
  SHOW_TOAST: 'SHOW_TOAST',
  SYNC: 'SYNC_TRANSACTIONS',
  UPDATE: 'UPDATE_TRANSACTION',
});

export const initialTransactionsState = {
  transactions: [],
  isLoading: true,
  storageError: null,
  toast: null,
};

export function transactionsReducer(state, action) {
  switch (action.type) {
    case TRANSACTION_ACTIONS.INITIALIZE:
      return {
        ...state,
        transactions: action.transactions,
        isLoading: false,
        storageError: action.error,
      };

    case TRANSACTION_ACTIONS.ADD:
      if (state.transactions.some(({ id }) => id === action.transaction.id)) {
        throw new Error(`Transaction ID already exists: ${action.transaction.id}`);
      }

      return {
        ...state,
        transactions: [...state.transactions, action.transaction],
      };

    case TRANSACTION_ACTIONS.UPDATE:
      if (!state.transactions.some(({ id }) => id === action.id)) {
        throw new Error(`Cannot update missing transaction: ${action.id}`);
      }

      return {
        ...state,
        transactions: state.transactions.map((transaction) =>
          transaction.id === action.id
            ? { ...transaction, ...action.updates, id: transaction.id }
            : transaction,
        ),
      };

    case TRANSACTION_ACTIONS.DELETE:
      if (!state.transactions.some(({ id }) => id === action.id)) {
        throw new Error(`Cannot delete missing transaction: ${action.id}`);
      }

      return {
        ...state,
        transactions: state.transactions.filter(({ id }) => id !== action.id),
      };

    case TRANSACTION_ACTIONS.RESET:
      return {
        ...state,
        transactions: action.transactions.map((transaction) => ({ ...transaction })),
        storageError: null,
      };

    case TRANSACTION_ACTIONS.SYNC:
      return { ...state, transactions: action.transactions };

    case TRANSACTION_ACTIONS.SET_STORAGE_ERROR:
      return { ...state, storageError: action.error };

    case TRANSACTION_ACTIONS.SHOW_TOAST:
      return { ...state, toast: action.toast };

    case TRANSACTION_ACTIONS.CLEAR_TOAST:
      return { ...state, toast: null };

    default:
      throw new Error(`Unknown transaction action: ${action.type}`);
  }
}
