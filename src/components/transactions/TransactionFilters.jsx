import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import categories from '../../data/categories.json';
import { getTransactionMonths } from '../../utils/calculations.js';
import { formatMonth } from '../../utils/formatters.js';

export default function TransactionFilters({
  transactions,
  filters,
  onChange,
  onClear,
  hasActiveFilters,
}) {
  const months = getTransactionMonths(transactions);

  return (
    <Paper
      component="section"
      elevation={0}
      aria-label="Transaction filters"
      sx={{ p: { xs: 2, md: 2.5 } }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 2,
          alignItems: 'end',
        }}
      >
        <TextField
          fullWidth
          type="search"
          label="Search title or notes"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
        />
        <TextField
          select
          fullWidth
          label="Month"
          value={filters.month}
          onChange={(event) => onChange({ month: event.target.value })}
        >
          <MenuItem value="all">All months</MenuItem>
          {months.map((month) => (
            <MenuItem key={month} value={month}>
              {formatMonth(month)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          fullWidth
          label="Category"
          value={filters.categoryId}
          onChange={(event) => onChange({ categoryId: event.target.value })}
        >
          <MenuItem value="all">All categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </TextField>
        <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
          <Typography component="legend" variant="caption" sx={{ mb: 0.75 }}>
            Transaction type
          </Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={filters.type}
            aria-label="Transaction type"
            onChange={(_, type) => {
              if (type) {
                onChange({ type });
              }
            }}
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="income">Income</ToggleButton>
            <ToggleButton value="expense">Expense</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Stack sx={{ alignItems: { xs: 'stretch', sm: 'flex-start' } }}>
          <Button
            type="button"
            variant="text"
            onClick={onClear}
            disabled={!hasActiveFilters}
          >
            Clear filters
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
