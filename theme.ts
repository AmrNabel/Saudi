import { createTheme, responsiveFontSizes } from '@mui/material/styles'

const baseTheme = createTheme({
  typography: {
    // Match Figma export font stack (Poppins / Inter / others as fallbacks)
    fontFamily:
      '"Poppins", "Inter", "Somar", "Bricolage Grotesque", "Tajawal", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 700,
      fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
      letterSpacing: '-0.06em'
    },
    h2: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 700,
      fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
      letterSpacing: '-0.04em'
    },
    h3: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 600,
      fontSize: 'clamp(1.5rem, 3vw + 0.75rem, 2.25rem)', // 36px base, responsive
      letterSpacing: '-0.03em'
    },
    h4: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 600,
      fontSize: 'clamp(1.25rem, 2.5vw + 0.5rem, 1.75rem)' // 28px base
    },
    h5: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 500,
      fontSize: 'clamp(1.125rem, 2vw + 0.5rem, 1.5rem)' // 24px base
    },
    h6: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 500,
      fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.25rem)' // 20px base
    },
    body1: {
      fontFamily: '"Poppins", sans-serif',
      fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base
      fontWeight: 400
    },
    body2: {
      fontFamily: '"Poppins", sans-serif',
      fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1.125rem)', // 18px base
      fontWeight: 400
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontFamily: '"Poppins", sans-serif'
    }
  },
  palette: {
    // Use green & gold tones from the Figma HTML
    primary: {
      light: '#A5D9BD',
      main: '#2a8357',
      dark: '#1d5c3d',
      contrastText: '#ffffff'
    },
    secondary: {
      light: '#f5e2a9',
      main: '#deb448',
      dark: '#b08d31',
      contrastText: '#000000'
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff'
    },
    text: {
      primary: '#000000',
      secondary: 'rgba(119,119,119,0.8)'
    }
  },
  shape: {
    // Many cards in the design use 24px rounding
    borderRadius: 24
  },
  shadows: [
    'none',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)',
    '0 4px 4px rgba(0,0,0,0.16)'
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '24.195px',
          padding: '12px 28px'
        },
        containedPrimary: {
          boxShadow: '0 4px 4px rgba(0,0,0,0.16)'
        },
        containedSecondary: {
          boxShadow: '0 4px 4px rgba(0,0,0,0.16)'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '24.195px',
          boxShadow: '0 4px 4px rgba(0,0,0,0.16)'
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          boxShadow: 'none'
        }
      }
    }
  }
})

const theme = responsiveFontSizes(baseTheme)

export default theme
