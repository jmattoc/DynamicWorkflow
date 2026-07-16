import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined'
import type { ElementType } from 'react'
import {
  alpha,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
} from '@mui/material'
import { useUiStore } from '../shared/store/uiStore'

const NotificationsIcon = ((NotificationsOutlinedIcon as unknown as { default?: ElementType })
  .default ?? NotificationsOutlinedIcon) as ElementType

const notifications = [
  '3 instancias con SLA en riesgo.',
  'Nuevo plugin disponible: OCR v2.',
  'Nodo Webhook con reintentos agotados.',
]

/**
 * Bandeja lateral de notificaciones operativas.
 */
export function NotificationCenter() {
  const theme = useTheme()
  const notificationsOpen = useUiStore((state) => state.notificationsOpen)
  const setNotificationsOpen = useUiStore((state) => state.setNotificationsOpen)

  return (
    <>
      <IconButton
        color="inherit"
        onClick={() => setNotificationsOpen(true)}
        sx={{
          border: `1px solid ${alpha(theme.palette.divider, 0.85)}`,
          bgcolor: alpha(theme.palette.background.paper, 0.52),
        }}
      >
        <Badge color="error" badgeContent={notifications.length}>
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Drawer
        anchor="right"
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      >
        <Box sx={{ width: 380, p: 2.5 }}>
          <Typography variant="h6" mb={1}>
            Notification Center
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Eventos relevantes del motor de workflow.
          </Typography>
          <Divider sx={{ mb: 1 }} />
          <List>
            {notifications.map((item) => (
              <ListItem
                key={item}
                sx={{
                  mb: 1,
                  borderRadius: 2.5,
                  border: `1px solid ${alpha(theme.palette.divider, 0.82)}`,
                  backgroundColor: alpha(theme.palette.background.paper, 0.54),
                }}
              >
                <ListItemIcon>
                  <NotificationsIcon color="primary" />
                </ListItemIcon>
                <ListItemText primary={item} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}
