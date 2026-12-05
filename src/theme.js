import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#A94F2B',
      dark: '#78371F',
      light: '#F3E2D9',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#315E4A',
    },
    background: {
      default: '#F7F4ED',
      paper: '#FFFEFA',
    },
    text: {
      primary: '#24231F',
      secondary: '#555148',
    },
    divider: '#E5DFD3',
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
          border: '1px solid #E5DFD3',
        },
      },
    },
  },
});

export default theme;
