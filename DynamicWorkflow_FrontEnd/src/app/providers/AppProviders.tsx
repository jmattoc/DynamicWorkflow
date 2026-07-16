import type { PropsWithChildren } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CssBaseline, GlobalStyles, ThemeProvider, alpha } from '@mui/material'
import { BrowserRouter } from 'react-router-dom'
import { useMemo } from 'react'
import { getAppTheme } from '../../theme/theme'
import { useUiStore } from '../../shared/store/uiStore'

/**
 * Configura providers globales de SDU ADMIN.
 */
export function AppProviders({ children }: PropsWithChildren) {
  const darkMode = useUiStore((state) => state.darkMode)

  const queryClient = useMemo(() => new QueryClient(), [])
  const theme = useMemo(() => getAppTheme(darkMode), [darkMode])

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            '#root': {
              minHeight: '100vh',
              width: '100%',
            },
            body: {
              minHeight: '100vh',
            },
            '.app-shell-pattern': {
              position: 'fixed',
              inset: 0,
              pointerEvents: 'none',
              backgroundImage: `linear-gradient(${alpha(theme.palette.primary.main, 0.06)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.05)} 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.32), transparent 88%)',
              zIndex: 0,
            },
          }}
        />
        <BrowserRouter>{children}</BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
