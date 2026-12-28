import { lazy, Suspense, useState } from 'react';
import {
  AddRounded,
  BarChartRounded,
  BackupRounded,
  DashboardRounded,
  MenuRounded,
  ReceiptLongRounded,
} from '@mui/icons-material';
import {
  Alert,
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTransactions } from '../../context/TransactionsContext.jsx';

const TransactionForm = lazy(
  () => import('../transactions/TransactionForm.jsx'),
);

const navigation = [
  { label: 'Dashboard', to: '/', Icon: DashboardRounded },
  { label: 'Transactions', to: '/transactions', Icon: ReceiptLongRounded },
  { label: 'Monthly summary', to: '/summary', Icon: BarChartRounded },
  { label: 'Your data', to: '/data', Icon: BackupRounded },
];

function isCurrentRoute(pathname, to) {
  return to === '/'
    ? pathname === '/'
    : pathname === to || pathname.startsWith(`${to}/`);
}

function DesktopNavigation() {
  const { pathname } = useLocation();

  return (
    <Box component="nav" aria-label="Primary navigation" sx={{ display: 'flex', gap: 0.5 }}>
      {navigation.map(({ label, to }) => {
        const selected = isCurrentRoute(pathname, to);
        return (
          <Button
            key={to}
            component={NavLink}
            to={to}
            aria-current={selected ? 'page' : undefined}
            sx={{
              color: selected ? 'primary.dark' : 'text.secondary',
              bgcolor: selected ? 'primary.light' : 'transparent',
              '&:hover': { bgcolor: selected ? 'primary.light' : 'action.hover' },
            }}
          >
            {label}
          </Button>
        );
      })}
    </Box>
  );
}

function MobileNavigation({ onNavigate }) {
  const { pathname } = useLocation();

  return (
    <Box component="nav" aria-label="Primary navigation">
      <List>
        {navigation.map(({ label, to, Icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            selected={isCurrentRoute(pathname, to)}
            onClick={onNavigate}
          >
            <ListItemIcon>
              <Icon />
            </ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const {
    addTransaction,
    clearToast,
    showToast,
    storageError,
    toast,
  } = useTransactions();

  const closeDrawer = () => setDrawerOpen(false);
  const handleAddTransaction = (values) => {
    addTransaction({
      ...values,
      id: `tx-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
    });
    setAddDialogOpen(false);
    showToast('Transaction added.');
  };

  return (
    <>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          zIndex: theme.zIndex.tooltip + 1,
          top: -64,
          left: 16,
          p: 1.5,
          bgcolor: 'background.paper',
          color: 'text.primary',
          '&:focus': { top: 8 },
        }}
      >
        Skip to main content
      </Box>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar
          sx={{
            gap: { xs: 0.5, md: 3 },
            px: { xs: 1, sm: 2 },
          }}
        >
          {isMobile && (
            <IconButton
              aria-label="Open navigation menu"
              edge="start"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuRounded />
            </IconButton>
          )}
          <Typography
            component={RouterLink}
            to="/"
            variant="h6"
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: { xs: '1rem', sm: '1.25rem' },
              fontWeight: 700,
              whiteSpace: 'nowrap',
              mr: 'auto',
            }}
          >
            Punguta cu 2 bani
          </Typography>
          {!isMobile && <DesktopNavigation />}
          <Button
            variant="contained"
            startIcon={!isMobile ? <AddRounded /> : undefined}
            aria-label="Add transaction"
            onClick={() => setAddDialogOpen(true)}
            sx={{ minWidth: { xs: 40, sm: 64 }, px: { xs: 1, sm: 2 } }}
          >
            {isMobile ? <AddRounded /> : 'Add transaction'}
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={closeDrawer}
        slotProps={{ paper: { sx: { width: 280 } } }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            Punguta cu 2 bani
          </Typography>
          <MobileNavigation onNavigate={closeDrawer} />
        </Box>
      </Drawer>
      <Container
        component="main"
        id="main-content"
        maxWidth="lg"
        sx={{ py: { xs: 4, md: 6 }, minHeight: 'calc(100vh - 64px)' }}
      >
        {storageError && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            This browser is not letting the app save data (storage may be
            blocked or full). You can keep working, but changes will be lost
            when you close this tab.
          </Alert>
        )}
        <Outlet context={{ openAddDialog: () => setAddDialogOpen(true) }} />
      </Container>
      <Dialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="add-transaction-title"
      >
        <DialogTitle id="add-transaction-title">Add transaction</DialogTitle>
        <DialogContent dividers>
          {addDialogOpen && (
            <Suspense
              fallback={
                <CircularProgress aria-label="Loading transaction form" />
              }
            >
              <TransactionForm
                onSubmit={handleAddTransaction}
                onCancel={() => setAddDialogOpen(false)}
              />
            </Suspense>
          )}
        </DialogContent>
      </Dialog>
      <Snackbar
        key={toast?.id}
        open={Boolean(toast)}
        autoHideDuration={toast?.action ? 8000 : 5000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={(_, reason) => {
          if (reason !== 'clickaway') {
            clearToast();
          }
        }}
      >
        {toast && (
          <Alert
            severity={toast.severity}
            variant="filled"
            onClose={clearToast}
            action={
              toast.action ? (
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => {
                    clearToast();
                    toast.action.onAction();
                  }}
                >
                  {toast.action.label}
                </Button>
              ) : undefined
            }
            sx={{ width: '100%', alignItems: 'center' }}
          >
            {toast.message}
          </Alert>
        )}
      </Snackbar>
    </>
  );
}
