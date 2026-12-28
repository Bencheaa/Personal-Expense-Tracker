import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react';
import seedTransactions from '../data/seedTransactions.json';
import useLocalStorage from '../hooks/useLocalStorage.js';
import {
  initializeTransactions,
  TRANSACTIONS_STORAGE_KEY,
} from '../services/storageService.js';
import {
  initialTransactionsState,
  TRANSACTION_ACTIONS,
  transactionsReducer,
} from './transactionsReducer.js';

const TransactionsContext = createContext(null);

export function TransactionsProvider({ children }) {
  const [state, dispatch] = useReducer(
    transactionsReducer,
    initialTransactionsState,
  );
  const { setValue: persistTransactions } = useLocalStorage(
    TRANSACTIONS_STORAGE_KEY,
    seedTransactions,
  );
  const initializationStarted = useRef(false);
  const initialPersistenceSkipped = useRef(false);

  useEffect(() => {
    if (initializationStarted.current) {
      return;
    }

    initializationStarted.current = true;
    const result = initializeTransactions(seedTransactions);
    dispatch({
      type: TRANSACTION_ACTIONS.INITIALIZE,
      transactions: result.transactions,
      error: result.error,
    });

    if (result.warning) {
      dispatch({
        type: TRANSACTION_ACTIONS.SHOW_TOAST,
        toast: { message: result.warning, severity: 'warning' },
      });
    }
  }, []);

  useEffect(() => {
    if (state.isLoading) {
      return;
    }

    if (!initialPersistenceSkipped.current) {
      initialPersistenceSkipped.current = true;
      return;
    }

    const result = persistTransactions(state.transactions);
    dispatch({
      type: TRANSACTION_ACTIONS.SET_STORAGE_ERROR,
      error: result.error,
    });
  }, [persistTransactions, state.isLoading, state.transactions]);

  const addTransaction = useCallback((transaction) => {
    dispatch({ type: TRANSACTION_ACTIONS.ADD, transaction });
  }, []);

  const updateTransaction = useCallback((id, updates) => {
    dispatch({ type: TRANSACTION_ACTIONS.UPDATE, id, updates });
  }, []);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: TRANSACTION_ACTIONS.DELETE, id });
  }, []);

  const resetDemoData = useCallback(() => {
    dispatch({
      type: TRANSACTION_ACTIONS.RESET,
      transactions: seedTransactions,
    });
  }, []);

  const replaceTransactions = useCallback((transactions) => {
    dispatch({ type: TRANSACTION_ACTIONS.RESET, transactions });
  }, []);

  const showToast = useCallback(
    (message, severity = 'success', action = null) => {
      dispatch({
        type: TRANSACTION_ACTIONS.SHOW_TOAST,
        toast: { id: Date.now(), message, severity, action },
      });
    },
    [],
  );

  const clearToast = useCallback(() => {
    dispatch({ type: TRANSACTION_ACTIONS.CLEAR_TOAST });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetDemoData,
      replaceTransactions,
      showToast,
      clearToast,
    }),
    [
      state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetDemoData,
      replaceTransactions,
      showToast,
      clearToast,
    ],
  );

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionsContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionsProvider.');
  }
  return context;
}
