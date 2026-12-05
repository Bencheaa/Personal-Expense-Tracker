import { CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import { TransactionsProvider } from './context/TransactionsContext.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MonthlySummaryPage from './pages/MonthlySummaryPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import TransactionDetailPage from './pages/TransactionDetailPage.jsx';
import TransactionsPage from './pages/TransactionsPage.jsx';
import theme from './theme.js';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <TransactionsProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<DashboardPage />} />
              <Route path="transactions" element={<TransactionsPage />} />
              <Route
                path="transactions/:id"
                element={<TransactionDetailPage />}
              />
              <Route path="summary" element={<MonthlySummaryPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </TransactionsProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
