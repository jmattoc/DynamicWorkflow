import { alpha, Box, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material'
import type { ElementType } from 'react'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import { useNavigate, useLocation } from 'react-router-dom'
import { navigationItems } from './navigation'
import { useUiStore } from '../shared/store/uiStore'

const drawerWidth = 280
const collapsedDrawerWidth = 88

/**
 * Navegación lateral principal con módulos funcionales.
 */
export function SideBar() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))
  const sidebarOpen = useUiStore((state) => state.sidebarOpen)
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen)
  const navigate = useNavigate()
  const location = useLocation()

  const content = (
    <Box sx={{ width: '100%' }}>
      <Toolbar sx={{ px: 2.25, alignItems: 'center' }}>
        <Stack direction="row" spacing={1.2} alignItems="center" sx={{ overflow: 'hidden' }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2.5,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              boxShadow: `0 14px 26px ${alpha(theme.palette.primary.main, 0.25)}`,
              flexShrink: 0,
            }}
          />
          {sidebarOpen ? (
            <Stack spacing={0} sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" noWrap>
                TGESTIONA
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                Workflow Enterprise Suite
              </Typography>
            </Stack>
          ) : null}
        </Stack>
      </Toolbar>
      <Divider />
      <List sx={{ p: 1 }}>
        {navigationItems.map((item) => {
          const Icon = ((item.icon as unknown as { default?: ElementType }).default ?? item.icon ?? HelpOutlineOutlinedIcon) as ElementType
          const selected = location.pathname === item.path
          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path)
                if (isMobile) {
                  setSidebarOpen(false)
                }
              }}
              sx={{
                borderRadius: 2.5,
                mb: 0.5,
                px: sidebarOpen ? 1.2 : 1,
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
              }}
            >
              <ListItemIcon sx={{ minWidth: sidebarOpen ? 38 : 0, justifyContent: 'center' }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              {sidebarOpen ? <ListItemText primary={item.label} /> : null}
            </ListItemButton>
          )
        })}
      </List>
    </Box>
  )

  return isMobile ? (
    <Drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} variant="temporary">
      {content}
    </Drawer>
  ) : (
    <Drawer
      variant="permanent"
      open
      sx={{
        width: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
          overflowX: 'hidden',
          transition: 'width 180ms ease',
          boxSizing: 'border-box',
        },
      }}
    >
      {content}
    </Drawer>
  )
}
