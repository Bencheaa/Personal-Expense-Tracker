import { Component } from 'react';
import { Alert, Box, Button, Stack, Typography } from '@mui/material';
import { clearStoredLedger } from '../../services/storageService.js';

export default class ErrorBoundary extends Component {
  state = { hasError: false, confirmingReset: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled application error.', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, confirmingReset: false });
  };

  handleReset = () => {
    if (!this.state.confirmingReset) {
      this.setState({ confirmingReset: true });
      return;
    }

    clearStoredLedger();
    window.location.assign(import.meta.env.BASE_URL);
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { confirmingReset } = this.state;

    return (
      <Box component="main" sx={{ maxWidth: 600, m: 'auto', p: 3 }}>
        <Alert severity="error" role="alert">
          <Stack spacing={1.5}>
            <Typography component="h1" variant="h6">
              Something went wrong
            </Typography>
            <Typography>
              The app could not display this page. Try again first. If the
              problem keeps coming back, resetting the saved data usually fixes
              it.
            </Typography>
            {confirmingReset && (
              <Typography fontWeight={700}>
                This permanently deletes the transactions saved in this browser
                and restores the demo data. Click the button again to confirm.
              </Typography>
            )}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button variant="contained" onClick={this.handleRetry}>
                Try again
              </Button>
              <Button
                color="error"
                variant={confirmingReset ? 'contained' : 'outlined'}
                onClick={this.handleReset}
              >
                {confirmingReset ? 'Yes, reset saved data' : 'Reset saved data'}
              </Button>
            </Stack>
          </Stack>
        </Alert>
      </Box>
    );
  }
}
