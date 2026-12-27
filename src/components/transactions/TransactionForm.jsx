import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import categories from '../../data/categories.json';
import {
  normalizeAmount,
  validateTransaction,
} from '../../utils/validation.js';

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getInitialValues(initialValues) {
  const type = initialValues?.type ?? 'expense';
  const defaultCategory = categories.find((category) => category.type === type);

  return {
    title: initialValues?.title ?? '',
    amount:
      initialValues?.amount === undefined ? '' : String(initialValues.amount),
    type,
    categoryId: initialValues?.categoryId ?? defaultCategory?.id ?? '',
    date: initialValues?.date ?? getToday(),
    notes: initialValues?.notes ?? '',
  };
}

export default function TransactionForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save transaction',
}) {
  const [values, setValues] = useState(() => getInitialValues(initialValues));
  const [errors, setErrors] = useState({});
  const availableCategories = categories.filter(
    (category) => category.type === values.type,
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'type') {
      const firstCategory = categories.find(
        (category) => category.type === value,
      );
      setValues((current) => ({
        ...current,
        type: value,
        categoryId: firstCategory?.id ?? '',
      }));
    } else {
      setValues((current) => ({ ...current, [name]: value }));
    }

    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (name === 'type') {
        delete next.categoryId;
      }
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateTransaction(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      ...values,
      title: values.title.trim(),
      amount: Number(normalizeAmount(values.amount)),
      notes: values.notes.trim(),
    });
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <Stack spacing={2.5}>
        {Object.keys(errors).length > 0 && (
          <Alert severity="error" role="alert">
            Please correct the highlighted fields.
          </Alert>
        )}
        <TextField
          autoFocus
          required
          fullWidth
          label="Title"
          name="title"
          value={values.title}
          onChange={handleChange}
          error={Boolean(errors.title)}
          helperText={errors.title || ' '}
          slotProps={{ htmlInput: { maxLength: 60 } }}
        />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            select
            required
            fullWidth
            label="Type"
            name="type"
            value={values.type}
            onChange={handleChange}
            error={Boolean(errors.type)}
            helperText={errors.type || ' '}
          >
            <MenuItem value="expense">Expense</MenuItem>
            <MenuItem value="income">Income</MenuItem>
          </TextField>
          <TextField
            required
            fullWidth
            label="Amount"
            name="amount"
            value={values.amount}
            placeholder="0.00"
            onChange={handleChange}
            error={Boolean(errors.amount)}
            helperText={errors.amount || ' '}
            slotProps={{
              htmlInput: { inputMode: 'decimal', autoComplete: 'off' },
              input: {
                endAdornment: (
                  <InputAdornment position="end">RON</InputAdornment>
                ),
              },
            }}
          />
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            select
            required
            fullWidth
            label="Category"
            name="categoryId"
            value={values.categoryId}
            onChange={handleChange}
            error={Boolean(errors.categoryId)}
            helperText={errors.categoryId || ' '}
          >
            {availableCategories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            required
            fullWidth
            label="Date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            error={Boolean(errors.date)}
            helperText={errors.date || ' '}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Stack>
        <TextField
          fullWidth
          label="Notes (optional)"
          name="notes"
          value={values.notes}
          onChange={handleChange}
          error={Boolean(errors.notes)}
          helperText={errors.notes || ' '}
          multiline
          minRows={2}
          slotProps={{ htmlInput: { maxLength: 200 } }}
        />
        <Stack
          direction={{ xs: 'column-reverse', sm: 'row' }}
          sx={{ justifyContent: 'flex-end' }}
          spacing={1}
        >
          <Button type="button" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            {submitLabel}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
