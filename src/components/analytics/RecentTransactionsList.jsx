import {
  Box,
  Divider,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  formatDate,
  formatTransactionAmount,
} from '../../utils/formatters.js';

export default function RecentTransactionsList({ transactions }) {
  return (
    <Paper
      component="section"
      elevation={0}
      aria-labelledby="recent-transactions-title"
      sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}
    >
      <Stack spacing={2}>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography
            component="h2"
            id="recent-transactions-title"
            variant="h6"
          >
            Recent transactions
          </Typography>
          <MuiLink component={RouterLink} to="/transactions" underline="hover">
            View all
          </MuiLink>
        </Stack>
        {transactions.length === 0 ? (
          <Typography color="text.secondary">
            No transactions recorded yet.
          </Typography>
        ) : (
          <Stack divider={<Divider flexItem />}>
            {transactions.map((transaction) => (
              <Box
                key={transaction.id}
                component={RouterLink}
                to={`/transactions/${transaction.id}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  py: 1.5,
                  color: 'inherit',
                  textDecoration: 'none',
                  '&:hover .transaction-title': {
                    color: 'primary.dark',
                    textDecoration: 'underline',
                  },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 3,
                  },
                }}
              >
                <Stack spacing={0.4} sx={{ minWidth: 0 }}>
                  <Typography
                    className="transaction-title"
                    fontWeight={600}
                    noWrap
                  >
                    {transaction.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {transaction.categoryName} - {formatDate(transaction.date)}
                  </Typography>
                </Stack>
                <Typography
                  fontWeight={700}
                  color={
                    transaction.type === 'income' ? 'success.dark' : 'error.dark'
                  }
                  sx={{
                    fontVariantNumeric: 'tabular-nums',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatTransactionAmount(transaction.amount, transaction.type)}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
