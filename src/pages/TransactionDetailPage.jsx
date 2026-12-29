import { lazy, Suspense, useState } from 'react';
import { ArrowBackRounded } from '@mui/icons-material';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import {
  Link as RouterLink,
  useNavigate,
  useParams,
} from 'react-router-dom';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import categories from '../data/categories.json';
import {
  formatDate,
  formatTransactionAmount,
} from '../utils/formatters.js';
import usePageTitle from '../hooks/usePageTitle.js';

const TransactionForm = lazy(
  () => import('../components/transactions/TransactionForm.jsx'),
);

function DetailItem({ label, children }) {
  return (
    <Box>
      <Typography component="dt" variant="overline" color="text.secondary">
        {label}
      </Typography>
      <Typography component="dd" sx={{ m: 0 }}>
        {children}
      </Typography>
    </Box>
  );
}

export default function TransactionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    transactions,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    showToast,
  } = useTransactions();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const currentTitle = transactions.find((item) => item.id === id)?.title;
  usePageTitle(currentTitle ?? 'Transaction');

  if (isLoading) {
    return (
      <Box
        role="status"
        aria-label="Loading transaction"
        sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}
      >
        <CircularProgress aria-label="Loading transaction" />
      </Box>
    );
  }

  const transaction = transactions.find((item) => item.id === id);
  if (!transaction) {
    return (
      <EmptyState
        title="Transaction not found"
        description="This transaction may have been deleted, or its link may be incorrect."
        actionLabel="Back to transactions"
        onAction={() => navigate('/transactions')}
        titleComponent="h1"
        titleVariant="h1"
      />
    );
  }

  const category = categories.find(
    (item) => item.id === transaction.categoryId,
  );
  if (!category || category.type !== transaction.type) {
    throw new Error(`Invalid category for transaction ${transaction.id}.`);
  }

  const handleUpdate = (values) => {
    updateTransaction(id, values);
    setIsEditing(false);
    showToast('Transaction updated.');
  };

  const handleDelete = () => {
    deleteTransaction(id);
    setIsDeleteDialogOpen(false);
    const deleted = transaction;
    showToast('Transaction deleted.', 'success', {
      label: 'Undo',
      onAction: () => {
        addTransaction(deleted);
        showToast('Transaction restored.');
      },
    });
    navigate('/transactions', { replace: true });
  };

  return (
    <Stack spacing={3}>
      <Button
        component={RouterLink}
        to="/transactions"
        startIcon={<ArrowBackRounded />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Back to transactions
      </Button>
      {isEditing ? (
        <Paper component="section" elevation={0} sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={2.5}>
            <Typography component="h1" variant="h1">
              Edit transaction
            </Typography>
            <Suspense
              fallback={
                <CircularProgress aria-label="Loading transaction form" />
              }
            >
              <TransactionForm
                key={transaction.id}
                initialValues={transaction}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)}
                submitLabel="Save changes"
              />
            </Suspense>
          </Stack>
        </Paper>
      ) : (
        <>
          <Box
            component="header"
            sx={{
              display: 'flex',
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              flexWrap: 'wrap',
            }}
          >
            <Stack spacing={1}>
              <Typography component="h1" variant="h1">
                {transaction.title}
              </Typography>
              <Chip
                label={transaction.type === 'income' ? 'Income' : 'Expense'}
                color={transaction.type === 'income' ? 'success' : 'error'}
                variant="outlined"
                sx={{ alignSelf: 'flex-start' }}
              />
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
              <Button
                color="error"
                variant="contained"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                Delete
              </Button>
            </Stack>
          </Box>
          <Paper
            component="section"
            elevation={0}
            aria-label="Transaction details"
            sx={{ p: { xs: 2.5, sm: 3 } }}
          >
            <Stack spacing={2.5}>
              <Box
                component="dl"
                sx={{
                  m: 0,
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    sm: 'repeat(2, minmax(0, 1fr))',
                  },
                  gap: 2.5,
                }}
              >
                <DetailItem label="Amount">
                  <Typography
                    component="span"
                    variant="h4"
                    color={
                      transaction.type === 'income'
                        ? 'success.dark'
                        : 'error.dark'
                    }
                    sx={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {formatTransactionAmount(
                      transaction.amount,
                      transaction.type,
                    )}
                  </Typography>
                </DetailItem>
                <DetailItem label="Category">{category.name}</DetailItem>
                <DetailItem label="Date">
                  {formatDate(transaction.date)}
                </DetailItem>
                <DetailItem label="Type">
                  {transaction.type === 'income' ? 'Income' : 'Expense'}
                </DetailItem>
              </Box>
              {transaction.notes && (
                <>
                  <Divider />
                  <Box>
                    <Typography
                      component="h2"
                      variant="overline"
                      color="text.secondary"
                    >
                      Notes
                    </Typography>
                    <Typography sx={{ whiteSpace: 'pre-wrap' }}>
                      {transaction.notes}
                    </Typography>
                  </Box>
                </>
              )}
            </Stack>
          </Paper>
        </>
      )}
      <ConfirmDialog
        open={isDeleteDialogOpen}
        title="Delete transaction?"
        description={`"${transaction.title}" will be permanently removed from your local ledger.`}
        confirmLabel="Delete transaction"
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />
    </Stack>
  );
}
