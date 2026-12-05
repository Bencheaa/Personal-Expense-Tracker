import { useState } from 'react';
import {
  BarChartRounded,
  DashboardRounded,
  MenuRounded,
  ReceiptLongRounded,
} from '@mui/icons-material';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink, NavLink, Outlet, useLocation } from 'react-router-dom';

const navigation = [
  { label: 'Dashboard', to: '/', Icon: DashboardRounded },
  { label: 'Transactions', to: '/transactions', Icon: ReceiptLongRounded },
  { label: 'Monthly summary', to: '/summary', Icon: BarChartRounded },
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const closeDrawer = () => setDrawerOpen(false);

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
        <Toolbar sx={{ gap: { xs: 1, md: 3 } }}>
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
              fontWeight: 700,
              whiteSpace: 'nowrap',
              mr: 'auto',
            }}
          >
            Punguta cu 2 bani
          </Typography>
          {!isMobile && <DesktopNavigation />}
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
        <Outlet />
      </Container>
    </>
  );
}
