import { Box, Toolbar } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { SideBar } from './SideBar'
import { TopBar } from './TopBar'

/**
 * Layout maestro con TopBar, SideBar y región de contenido.
 */
export function MainLayout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
      <Box className="app-shell-pattern" />
      <SideBar />
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, position: 'relative', zIndex: 1 }}>
        <TopBar />
        <Toolbar sx={{ minHeight: '8px !important' }} />
        <Box sx={{ flex: 1, p: { xs: 2, md: 3.5 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
