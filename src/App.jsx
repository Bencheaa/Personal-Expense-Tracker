import { lazy, Suspense } from 'react';
import {
  Box,
  CircularProgress,
  CssBaseline,
  ThemeProvider,
} from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import { TransactionsProvider } from './context/TransactionsContext.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import theme from './theme.js';

const DataPage = lazy(() => import('./pages/DataPage.jsx'));
const MonthlySummaryPage = lazy(
  () => import('./pages/MonthlySummaryPage.jsx'),
);
const TransactionsPage = lazy(() => import('./pages/TransactionsPage.jsx'));
const TransactionDetailPage = lazy(
  () => import('./pages/TransactionDetailPage.jsx'),
);

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter basename={routerBasename}>
        <ErrorBoundary>
          <TransactionsProvider>
            <Suspense
              fallback={
                <Box
                  role="status"
                  aria-label="Loading page"
                  sx={{
                    display: 'grid',
                    minHeight: '40vh',
                    placeItems: 'center',
                  }}
                >
                  <CircularProgress aria-label="Loading page" />
                </Box>
              }
            >
              <Routes>
                <Route element={<AppShell />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="transactions" element={<TransactionsPage />} />
                  <Route
                    path="transactions/:id"
                    element={<TransactionDetailPage />}
                  />
                  <Route path="summary" element={<MonthlySummaryPage />} />
                  <Route path="data" element={<DataPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </TransactionsProvider>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  );
}
