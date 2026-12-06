import { createTheme } from '@mui/material/styles';

const colors = {
  black: '#080705',
  charcoalBlue: '#40434E',
  winePlum: '#702632',
  burntRose: '#912F40',
  porcelain: '#FFFEFA',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.winePlum,
      dark: colors.winePlum,
      light: 'rgba(145, 47, 64, 0.12)',
      contrastText: colors.porcelain,
    },
    secondary: {
      main: colors.burntRose,
      dark: colors.winePlum,
      contrastText: colors.porcelain,
    },
    success: {
      main: colors.charcoalBlue,
      dark: colors.charcoalBlue,
      contrastText: colors.porcelain,
    },
    error: {
      main: colors.burntRose,
      dark: colors.winePlum,
      contrastText: colors.porcelain,
    },
    background: {
      default: colors.porcelain,
      paper: colors.porcelain,
    },
    text: {
      primary: colors.black,
      secondary: colors.charcoalBlue,
    },
    divider: 'rgba(64, 67, 78, 0.18)',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Segoe UI", Arial, sans-serif',
    h1: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 500,
      lineHeight: 1.15,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(64, 67, 78, 0.18)',
        },
      },
    },
  },
});

export default theme;
