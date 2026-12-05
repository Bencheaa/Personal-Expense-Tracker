import { Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="overline" color="primary.dark" fontWeight={700}>
        Error 404
      </Typography>
      <Typography component="h1" variant="h1">
        Page not found
      </Typography>
      <Typography color="text.secondary">
        This page does not exist. You can return to your dashboard or browse
        transactions.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button component={RouterLink} to="/" variant="contained">
          Go to dashboard
        </Button>
        <Button component={RouterLink} to="/transactions" variant="outlined">
          View transactions
        </Button>
      </Stack>
    </Stack>
  );
}
