import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CategoryBreakdownList from '../components/analytics/CategoryBreakdownList.jsx';
import StatCard from '../components/analytics/StatCard.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import categories from '../data/categories.json';
import {
  calculateExpenseCategories,
  calculateTotals,
  getTransactionMonths,
} from '../utils/calculations.js';
import {
  formatCurrency,
  formatMonth,
  formatSignedCurrency,
} from '../utils/formatters.js';

export default function MonthlySummaryPage() {
  const navigate = useNavigate();
  const {
    transactions,
    isLoading,
    resetDemoData,
    showToast,
  } = useTransactions();
  const [selectedMonth, setSelectedMonth] = useState('');
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <Box
        role="status"
        aria-label="Loading monthly summary"
        sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}
      >
        <CircularProgress aria-label="Loading monthly summary" />
      </Box>
    );
  }

  const months = getTransactionMonths(transactions);
  const month =
    months.includes(selectedMonth) ? selectedMonth : (months[0] ?? '');
  const monthTransactions = month
    ? transactions.filter((transaction) => transaction.date.startsWith(month))
    : [];
  const monthLabel = month ? formatMonth(month) : '';
  const totals = calculateTotals(monthTransactions);
  const expenseCategories = calculateExpenseCategories(
    monthTransactions,
    categories,
    categories.filter((category) => category.type === 'expense').length,
  );

  const handleReset = () => {
    resetDemoData();
    setIsResetDialogOpen(false);
    showToast('Demo data restored.');
  };

  return (
    <Stack spacing={3}>
      <Box component="header">
        <Typography component="h1" variant="h1">
          Monthly summary
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Review income, spending, and category shares for a selected month.
        </Typography>
      </Box>
      <Box
        component="section"
        aria-label="Monthly summary controls"
        sx={{
          display: 'flex',
          alignItems: { xs: 'stretch', sm: 'flex-end' },
          justifyContent: 'space-between',
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        {months.length > 0 && (
          <TextField
            select
            label="Month"
            value={month}
            onChange={(event) => setSelectedMonth(event.target.value)}
            sx={{ minWidth: { sm: 240 } }}
          >
            {months.map((availableMonth) => (
              <MenuItem key={availableMonth} value={availableMonth}>
                {formatMonth(availableMonth)}
              </MenuItem>
            ))}
          </TextField>
        )}
        <Button
          variant="outlined"
          onClick={() => setIsResetDialogOpen(true)}
          sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
        >
          Reset demo data
        </Button>
      </Box>
      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions to summarize"
          description="Add transactions to see a monthly breakdown of your income and spending."
          actionLabel="View transactions"
          onAction={() => navigate('/transactions')}
        />
      ) : (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))',
                lg: 'repeat(3, minmax(0, 1fr))',
              },
              gap: 2,
            }}
          >
            <StatCard
              label="Monthly balance"
              value={formatSignedCurrency(totals.balance)}
              description={`Income minus expenses in ${monthLabel}.`}
              tone={totals.balance >= 0 ? 'positive' : 'negative'}
            />
            <StatCard
              label="Monthly income"
              value={formatCurrency(totals.income)}
              description={`Income recorded in ${monthLabel}.`}
              tone="income"
            />
            <StatCard
              label="Monthly expenses"
              value={formatCurrency(totals.expenses)}
              description={`Expenses recorded in ${monthLabel}.`}
              tone="expense"
            />
          </Box>
          <CategoryBreakdownList
            categories={expenseCategories}
            title={`Spending by category in ${monthLabel}`}
          />
        </>
      )}
      <ConfirmDialog
        open={isResetDialogOpen}
        title="Reset demo data?"
        description="This replaces your current local ledger with the bundled sample transactions. This action cannot be undone."
        confirmLabel="Reset demo data"
        onClose={() => setIsResetDialogOpen(false)}
        onConfirm={handleReset}
      />
    </Stack>
  );
}
