import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Link as MuiLink,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  formatDate,
  formatTransactionAmount,
} from '../../utils/formatters.js';

function TypeChip({ type }) {
  const isIncome = type === 'income';

  return (
    <Chip
      size="small"
      variant="outlined"
      color={isIncome ? 'success' : 'error'}
      label={isIncome ? 'Income' : 'Expense'}
    />
  );
}

function TransactionAmount({ transaction }) {
  return (
    <Typography
      fontWeight={700}
      color={transaction.type === 'income' ? 'success.dark' : 'error.dark'}
      sx={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}
    >
      {formatTransactionAmount(transaction.amount, transaction.type)}
    </Typography>
  );
}

function DesktopTable({ transactions }) {
  return (
    <TableContainer component={Paper} elevation={0}>
      <Table aria-label="Transactions">
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Date</TableCell>
            <TableCell align="right">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id} hover>
              <TableCell>
                <MuiLink
                  component={RouterLink}
                  to={`/transactions/${transaction.id}`}
                  underline="hover"
                  fontWeight={600}
                >
                  {transaction.title}
                </MuiLink>
              </TableCell>
              <TableCell>
                <TypeChip type={transaction.type} />
              </TableCell>
              <TableCell>{transaction.categoryName}</TableCell>
              <TableCell>{formatDate(transaction.date)}</TableCell>
              <TableCell align="right">
                <TransactionAmount transaction={transaction} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function MobileCards({ transactions }) {
  return (
    <Stack spacing={1.5}>
      {transactions.map((transaction) => (
        <Card key={transaction.id} component="article" elevation={0}>
          <CardActionArea
            component={RouterLink}
            to={`/transactions/${transaction.id}`}
            aria-label={`${transaction.title}, ${formatTransactionAmount(
              transaction.amount,
              transaction.type,
            )}, ${formatDate(transaction.date)}`}
          >
            <CardContent>
              <Stack spacing={1.5}>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography
                    fontWeight={700}
                    color="primary"
                    sx={{ minWidth: 0, overflowWrap: 'anywhere' }}
                  >
                    {transaction.title}
                  </Typography>
                  <TransactionAmount transaction={transaction} />
                </Stack>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {transaction.categoryName} - {formatDate(transaction.date)}
                  </Typography>
                  <TypeChip type={transaction.type} />
                </Stack>
              </Stack>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Stack>
  );
}

export default function TransactionTable({ transactions }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return isDesktop ? (
    <DesktopTable transactions={transactions} />
  ) : (
    <MobileCards transactions={transactions} />
  );
}
