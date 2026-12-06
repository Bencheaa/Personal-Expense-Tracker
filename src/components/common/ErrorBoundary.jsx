import { Component } from 'react';
import { Alert, Box, Button, Stack, Typography } from '@mui/material';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled application error.', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box component="main" sx={{ maxWidth: 600, m: 'auto', p: 3 }}>
          <Alert severity="error" role="alert">
            <Stack spacing={1}>
              <Typography component="h1" variant="h6">
                Something went wrong
              </Typography>
              <Typography>
                The application could not display this page. Reload to try
                again.
              </Typography>
              <Button
                onClick={() => window.location.reload()}
                sx={{ alignSelf: 'flex-start' }}
              >
                Reload application
              </Button>
            </Stack>
          </Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}
