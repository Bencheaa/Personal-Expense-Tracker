import { Box, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import StatCard from '../components/analytics/StatCard.jsx';
import CategoryBreakdownList from '../components/analytics/CategoryBreakdownList.jsx';
import RecentTransactionsList from '../components/analytics/RecentTransactionsList.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import categories from '../data/categories.json';
import {
  calculateExpenseCategories,
  calculateTotals,
  getRecentTransactions,
} from '../utils/calculations.js';
import {
  formatCurrency,
  formatSignedCurrency,
} from '../utils/formatters.js';

export default function DashboardPage() {
  const { transactions, isLoading } = useTransactions();

  if (isLoading) {
    return (
      <Box
        role="status"
        aria-label="Loading dashboard"
        sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}
      >
        <CircularProgress aria-label="Loading transactions" />
      </Box>
    );
  }

  const totals = calculateTotals(transactions);
  const expenseCategories = calculateExpenseCategories(
    transactions,
    categories,
  );
  const recentTransactions = getRecentTransactions(transactions, categories);
  const balanceTone =
    totals.balance > 0
      ? 'positive'
      : totals.balance < 0
        ? 'negative'
        : 'neutral';

  return (
    <Stack spacing={4}>
      <Box component="header">
        <Typography component="h1" variant="h1">
          Dashboard
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          A clear snapshot of your income and spending.
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 2,
        }}
      >
        <StatCard
          label="Net balance"
          value={formatSignedCurrency(totals.balance)}
          description="Income minus expenses"
          tone={balanceTone}
        />
        <StatCard
          label="Total income"
          value={formatCurrency(totals.income)}
          description="Across all recorded transactions"
          tone="income"
        />
        <StatCard
          label="Total expenses"
          value={formatCurrency(totals.expenses)}
          description="Across all recorded transactions"
          tone="expense"
        />
      </Box>
      {transactions.length === 0 && (
        <Paper component="section" elevation={0} sx={{ p: { xs: 2.5, md: 3 } }}>
          <Typography component="h2" variant="h6">
            No transactions yet
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Use Add transaction in the top bar to start your ledger.
          </Typography>
        </Paper>
      )}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            lg: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
          },
          gap: 2.5,
          alignItems: 'stretch',
        }}
      >
        <CategoryBreakdownList categories={expenseCategories} />
        <RecentTransactionsList transactions={recentTransactions} />
      </Box>
    </Stack>
  );
}
