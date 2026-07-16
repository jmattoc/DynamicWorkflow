import { alpha, createTheme } from '@mui/material/styles'

const lightPalette = {
  primary: '#0F6CBD',
  secondary: '#007A6C',
  accent: '#3B82F6',
  success: '#16825D',
  warning: '#B87200',
  error: '#C23934',
  info: '#2563EB',
  background: '#F4F7FB',
  surface: '#FFFFFF',
  surfaceAlt: '#ECF2FA',
  border: '#D5DFEC',
  textPrimary: '#122033',
  textSecondary: '#556579',
}

const darkPalette = {
  primary: '#4EA1FF',
  secondary: '#31BFA5',
  accent: '#7CB7FF',
  success: '#37D39A',
  warning: '#FFB34D',
  error: '#FF7B72',
  info: '#66B7FF',
  background: '#07111F',
  surface: '#0E1A2B',
  surfaceAlt: '#142338',
  border: '#20324B',
  textPrimary: '#E8EEF7',
  textSecondary: '#93A4BB',
}

/**
 * Genera un tema oscuro enterprise inspirado en Azure Portal.
 */
export const getAppTheme = (darkMode: boolean) => {
  const tokens = darkMode ? darkPalette : lightPalette

  return createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: tokens.primary,
        light: tokens.accent,
        dark: darkMode ? '#2A6FB8' : '#0A4F8C',
      },
      secondary: {
        main: tokens.secondary,
      },
      success: {
        main: tokens.success,
      },
      warning: {
        main: tokens.warning,
      },
      error: {
        main: tokens.error,
      },
      info: {
        main: tokens.info,
      },
      text: {
        primary: tokens.textPrimary,
        secondary: tokens.textSecondary,
      },
      divider: alpha(tokens.border, darkMode ? 0.9 : 0.82),
      background: darkMode
        ? {
            default: tokens.background,
            paper: tokens.surface,
          }
        : {
            default: tokens.background,
            paper: tokens.surface,
          },
    },
    typography: {
      fontFamily: 'Inter, Segoe UI, sans-serif',
      h3: {
        fontWeight: 700,
        letterSpacing: -0.8,
      },
      h4: {
        fontWeight: 700,
        letterSpacing: -0.4,
        fontSize: '1.85rem',
      },
      h6: {
        fontWeight: 700,
        letterSpacing: -0.15,
      },
      subtitle1: {
        fontWeight: 600,
        letterSpacing: -0.1,
      },
      body1: {
        lineHeight: 1.65,
      },
      body2: {
        lineHeight: 1.6,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        letterSpacing: 0.1,
      },
    },
    shape: {
      borderRadius: 18,
    },
    shadows: [
      'none',
      `0 8px 24px ${alpha('#030712', darkMode ? 0.4 : 0.06)}`,
      `0 10px 30px ${alpha('#030712', darkMode ? 0.45 : 0.08)}`,
      `0 14px 38px ${alpha('#030712', darkMode ? 0.48 : 0.1)}`,
      `0 18px 44px ${alpha('#030712', darkMode ? 0.52 : 0.12)}`,
      `0 20px 50px ${alpha('#030712', darkMode ? 0.56 : 0.14)}`,
      `0 24px 56px ${alpha('#030712', darkMode ? 0.58 : 0.15)}`,
      `0 28px 64px ${alpha('#030712', darkMode ? 0.6 : 0.16)}`,
      `0 30px 72px ${alpha('#030712', darkMode ? 0.62 : 0.18)}`,
      `0 34px 80px ${alpha('#030712', darkMode ? 0.64 : 0.2)}`,
      `0 38px 88px ${alpha('#030712', darkMode ? 0.66 : 0.22)}`,
      `0 42px 96px ${alpha('#030712', darkMode ? 0.68 : 0.24)}`,
      `0 46px 104px ${alpha('#030712', darkMode ? 0.7 : 0.26)}`,
      `0 50px 112px ${alpha('#030712', darkMode ? 0.72 : 0.28)}`,
      `0 54px 120px ${alpha('#030712', darkMode ? 0.74 : 0.3)}`,
      `0 58px 128px ${alpha('#030712', darkMode ? 0.76 : 0.32)}`,
      `0 62px 136px ${alpha('#030712', darkMode ? 0.78 : 0.34)}`,
      `0 66px 144px ${alpha('#030712', darkMode ? 0.8 : 0.36)}`,
      `0 70px 152px ${alpha('#030712', darkMode ? 0.82 : 0.38)}`,
      `0 74px 160px ${alpha('#030712', darkMode ? 0.84 : 0.4)}`,
      `0 78px 168px ${alpha('#030712', darkMode ? 0.86 : 0.42)}`,
      `0 82px 176px ${alpha('#030712', darkMode ? 0.88 : 0.44)}`,
      `0 86px 184px ${alpha('#030712', darkMode ? 0.9 : 0.46)}`,
      `0 90px 192px ${alpha('#030712', darkMode ? 0.92 : 0.48)}`,
      `0 94px 200px ${alpha('#030712', darkMode ? 0.94 : 0.5)}`,
    ],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            background:
              darkMode
                ? `radial-gradient(circle at 12% 16%, ${alpha(tokens.primary, 0.18)}, transparent 28%), radial-gradient(circle at 88% 80%, ${alpha(tokens.secondary, 0.12)}, transparent 24%), linear-gradient(180deg, #08101C 0%, ${tokens.background} 38%, #08101C 100%)`
                : `radial-gradient(circle at 14% 12%, ${alpha(tokens.primary, 0.12)}, transparent 26%), radial-gradient(circle at 86% 18%, ${alpha(tokens.secondary, 0.09)}, transparent 20%), linear-gradient(180deg, #F9FBFE 0%, ${tokens.background} 42%, #EAF1F9 100%)`,
            color: tokens.textPrimary,
          },
          '::selection': {
            backgroundColor: alpha(tokens.primary, 0.26),
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            position: 'relative',
            overflow: 'hidden',
            background:
              darkMode
                ? `linear-gradient(180deg, ${alpha(tokens.surfaceAlt, 0.94)}, ${alpha(tokens.surface, 0.98)})`
                : `linear-gradient(180deg, ${alpha('#FFFFFF', 0.94)}, ${alpha(tokens.surfaceAlt, 0.86)})`,
            border: `1px solid ${alpha(tokens.border, darkMode ? 0.78 : 0.92)}`,
            backdropFilter: 'blur(18px)',
            boxShadow: `0 20px 48px ${alpha('#020617', darkMode ? 0.32 : 0.1)}`,
            transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
            '&:hover': {
              transform: 'translateY(-1px)',
              boxShadow: `0 24px 56px ${alpha('#020617', darkMode ? 0.4 : 0.14)}`,
              borderColor: alpha(tokens.primary, darkMode ? 0.4 : 0.3),
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: alpha(tokens.surface, darkMode ? 0.76 : 0.82),
            borderBottom: `1px solid ${alpha(tokens.border, 0.85)}`,
            boxShadow: 'none',
            backdropFilter: 'blur(18px)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            background:
              darkMode
                ? `linear-gradient(180deg, ${alpha('#0B1524', 0.98)}, ${alpha(tokens.surface, 0.98)})`
                : `linear-gradient(180deg, ${alpha('#FFFFFF', 0.98)}, ${alpha(tokens.surfaceAlt, 0.98)})`,
            borderRight: `1px solid ${alpha(tokens.border, 0.85)}`,
            boxShadow: `18px 0 42px ${alpha('#020617', darkMode ? 0.28 : 0.08)}`,
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: {
            minHeight: 76,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundColor: alpha(tokens.surfaceAlt, darkMode ? 0.72 : 0.8),
            transition: 'box-shadow 160ms ease, border-color 160ms ease, background-color 160ms ease',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha(tokens.border, 0.9),
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha(tokens.primary, 0.45),
            },
            '&.Mui-focused': {
              boxShadow: `0 0 0 4px ${alpha(tokens.primary, 0.15)}`,
            },
          },
          input: {
            paddingTop: 12,
            paddingBottom: 12,
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 14,
            paddingInline: 16,
            minHeight: 40,
          },
          containedPrimary: {
            background: `linear-gradient(135deg, ${tokens.primary}, ${tokens.accent})`,
            boxShadow: `0 12px 26px ${alpha(tokens.primary, 0.28)}`,
          },
          outlined: {
            borderColor: alpha(tokens.border, 0.95),
            backgroundColor: alpha(tokens.surfaceAlt, darkMode ? 0.38 : 0.55),
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 600,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            minHeight: 48,
            borderRadius: 14,
            transition: 'background-color 160ms ease, transform 160ms ease',
            '&.Mui-selected': {
              backgroundColor: alpha(tokens.primary, darkMode ? 0.18 : 0.12),
              border: `1px solid ${alpha(tokens.primary, 0.22)}`,
            },
            '&:hover': {
              transform: 'translateX(2px)',
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: alpha(tokens.border, 0.74),
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            fontWeight: 700,
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          switchBase: {
            '&.Mui-checked': {
              color: tokens.primary,
            },
            '&.Mui-checked + .MuiSwitch-track': {
              backgroundColor: alpha(tokens.primary, 0.55),
            },
          },
        },
      },
    },
  })
}
