import { alpha, Avatar, Box, Card, CardContent, Chip, Divider, LinearProgress, List, ListItem, ListItemAvatar, ListItemText, Stack, Typography, useTheme } from '@mui/material'
import type { DashboardActivityItem } from '../../../shared/models/workflow'
import { formatDateTime } from '../../../shared/utils/dateTime'

interface DashboardActivityFeedProps {
  items: DashboardActivityItem[]
}

/**
 * Feed de actividad reciente del dashboard.
 */
export function DashboardActivityFeed({ items }: DashboardActivityFeedProps) {
  const theme = useTheme()

  return (
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Actividad reciente</Typography>
          <Chip label="Live feed" color="primary" variant="outlined" />
        </Stack>

        <List sx={{ p: 0 }}>
          {items.map((activity, index) => (
            <Box key={activity.id}>
              <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                <ListItemAvatar>
                  <Avatar
                    sx={{
                      bgcolor:
                        activity.tone === 'success'
                          ? alpha(theme.palette.success.main, 0.18)
                          : activity.tone === 'warning'
                            ? alpha(theme.palette.warning.main, 0.18)
                            : activity.tone === 'error'
                              ? alpha(theme.palette.error.main, 0.18)
                              : alpha(theme.palette.info.main, 0.18),
                      color:
                        activity.tone === 'success'
                          ? 'success.main'
                          : activity.tone === 'warning'
                            ? 'warning.main'
                            : activity.tone === 'error'
                              ? 'error.main'
                              : 'info.main',
                    }}
                  >
                    {activity.title.charAt(0)}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={activity.title}
                  secondary={
                    <Stack spacing={0.75} mt={0.5}>
                      <Typography variant="body2" color="text.primary">
                        {activity.description}
                      </Typography>
                      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} alignItems={{ xs: 'flex-start', md: 'center' }}>
                        <Chip size="small" label={activity.tone} variant="outlined" />
                        <Typography variant="caption" color="text.secondary">
                          {formatDateTime(activity.timestamp, 'DD/MM/YYYY HH:mm:ss')}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={
                          activity.tone === 'success'
                            ? 100
                            : activity.tone === 'warning'
                              ? 68
                              : activity.tone === 'error'
                                ? 24
                                : 52
                        }
                        color={
                          activity.tone === 'success'
                            ? 'success'
                            : activity.tone === 'warning'
                              ? 'warning'
                              : activity.tone === 'error'
                                ? 'error'
                                : 'info'
                        }
                      />
                    </Stack>
                  }
                />
              </ListItem>
              {index < items.length - 1 ? <Divider component="li" /> : null}
            </Box>
          ))}
        </List>
      </CardContent>
    </Card>
  )
}
