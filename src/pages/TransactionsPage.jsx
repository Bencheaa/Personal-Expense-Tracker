import { useState } from 'react';
import {
  Box,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useOutletContext } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState.jsx';
import TransactionFilters from '../components/transactions/TransactionFilters.jsx';
import TransactionTable from '../components/transactions/TransactionTable.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import categories from '../data/categories.json';
import {
  calculateTotals,
  filterTransactions,
} from '../utils/calculations.js';
import { formatCurrency } from '../utils/formatters.js';
import usePageTitle from '../hooks/usePageTitle.js';

const initialFilters = {
  month: 'all',
  categoryId: 'all',
  type: 'all',
  search: '',
};

export default function TransactionsPage() {
  usePageTitle('Transactions');
  const { transactions, isLoading } = useTransactions();
  const { openAddDialog } = useOutletContext();
  const [filters, setFilters] = useState(initialFilters);

  if (isLoading) {
    return (
      <Box
        role="status"
        aria-label="Loading transactions"
        sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}
      >
        <CircularProgress aria-label="Loading transactions" />
      </Box>
    );
  }

  const filteredTransactions = filterTransactions(transactions, filters).map(
    (transaction) => {
      const category = categories.find(
        ({ id }) => id === transaction.categoryId,
      );
      if (!category || category.type !== transaction.type) {
        throw new Error(
          `Invalid category for transaction ${transaction.id}.`,
        );
      }

      return {
        ...transaction,
        categoryName: category.name,
      };
    },
  );
  const hasActiveFilters =
    filters.month !== 'all' ||
    filters.categoryId !== 'all' ||
    filters.type !== 'all' ||
    filters.search.trim() !== '';

  const filteredTotals = calculateTotals(filteredTransactions);

  const clearFilters = () => setFilters(initialFilters);

  return (
    <Stack spacing={3}>
      <Box component="header">
        <Typography component="h1" variant="h1">
          Transactions
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Browse and narrow down your transaction history.
        </Typography>
      </Box>
      <TransactionFilters
        transactions={transactions}
        filters={filters}
        onChange={(changes) =>
          setFilters((current) => ({ ...current, ...changes }))
        }
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />
      <Typography role="status" aria-live="polite" color="text.secondary">
        Showing {filteredTransactions.length} of {transactions.length}{' '}
        transactions
        {filteredTransactions.length > 0 &&
          ` · Income ${formatCurrency(filteredTotals.income)} · Expenses ${formatCurrency(filteredTotals.expenses)}`}
      </Typography>
      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Every income and expense you record will be listed here."
          actionLabel="Add transaction"
          onAction={openAddDialog}
        />
      ) : filteredTransactions.length === 0 ? (
        <EmptyState
          title="No matching transactions"
          description="Try changing your filters or clear them to see every transaction."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      ) : (
        <TransactionTable transactions={filteredTransactions} />
      )}
    </Stack>
  );
}
