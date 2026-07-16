import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Breadcrumbs,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  Switch,
  TextField,
  Toolbar,
  Typography,
  useTheme,
} from '@mui/material'
import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import { useLocation, Link as RouterLink } from 'react-router-dom'
import { useMemo } from 'react'
import type { ElementType } from 'react'
import { useUiStore } from '../shared/store/uiStore'
import { NotificationCenter } from './NotificationCenter'

const MenuIcon = ((MenuOpenOutlinedIcon as unknown as { default?: ElementType }).default ??
  MenuOpenOutlinedIcon) as ElementType
const SearchIcon = ((SearchOutlinedIcon as unknown as { default?: ElementType }).default ??
  SearchOutlinedIcon) as ElementType

/**
 * Barra superior con navegación contextual y utilidades de usuario.
 */
export function TopBar() {
  const theme = useTheme()
  const location = useLocation()
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)
  const darkMode = useUiStore((state) => state.darkMode)
  const toggleDarkMode = useUiStore((state) => state.toggleDarkMode)
  const searchText = useUiStore((state) => state.searchText)
  const setSearchText = useUiStore((state) => state.setSearchText)

  const breadcrumbItems = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean)
    if (!parts.length) {
      return [{ label: 'Dashboard', path: '/dashboard' }]
    }

    return parts.map((part, index) => ({
      label: part
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
      path: `/${parts.slice(0, index + 1).join('/')}`,
    }))
  }, [location.pathname])

  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar sx={{ gap: 2, px: { xs: 2, md: 3 }, borderBottom: '1px solid transparent' }}>
        <IconButton
          color="inherit"
          onClick={toggleSidebar}
          sx={{
            border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
            bgcolor: alpha(theme.palette.background.paper, 0.52),
          }}
        >
          <MenuIcon />
        </IconButton>

        <Stack sx={{ minWidth: 260 }} spacing={0.35}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                boxShadow: `0 0 0 6px ${alpha(theme.palette.primary.main, 0.14)}`,
              }}
            />
            <Typography variant="h6" lineHeight={1.1}>
              SDU ADMIN
            </Typography>
          </Stack>
          <Breadcrumbs sx={{ '& .MuiTypography-root, & .MuiLink-root': { fontSize: 12.5, color: 'text.secondary' } }}>
            {breadcrumbItems.map((item) => (
              <Link
                key={item.path}
                component={RouterLink}
                to={item.path}
                underline="hover"
                color="inherit"
              >
                {item.label}
              </Link>
            ))}
          </Breadcrumbs>
        </Stack>

        <TextField
          size="small"
          placeholder="Search workflows, instances, users..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          sx={{ flex: 1, maxWidth: 620 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{
            px: 1.2,
            py: 0.35,
            borderRadius: 999,
            border: `1px solid ${alpha(theme.palette.divider, 0.85)}`,
            bgcolor: alpha(theme.palette.background.paper, 0.52),
          }}
        >
          <Typography variant="caption">Dark Mode</Typography>
          <Switch checked={darkMode} onChange={toggleDarkMode} />
        </Stack>

        <NotificationCenter />

        <Stack
          direction="row"
          spacing={1.2}
          alignItems="center"
          sx={{
            px: 1,
            py: 0.5,
            borderRadius: 999,
            bgcolor: alpha(theme.palette.background.paper, 0.56),
            border: `1px solid ${alpha(theme.palette.divider, 0.85)}`,
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            }}
          >
            TG
          </Avatar>
          <Stack spacing={0}>
            <Typography variant="body2" fontWeight={700}>
              Tgestiona
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Enterprise Console
            </Typography>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
