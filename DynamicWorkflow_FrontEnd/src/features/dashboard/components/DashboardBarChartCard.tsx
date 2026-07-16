import { alpha, Box, Card, CardContent, Chip, Stack, Typography, useTheme } from '@mui/material'
import type { DashboardChartBar } from '../../../shared/models/workflow'

interface DashboardBarChartCardProps {
  totalHistory: number
  items: DashboardChartBar[]
}

/**
 * Visualización de actividad semanal con barras.
 */
export function DashboardBarChartCard({ totalHistory, items }: DashboardBarChartCardProps) {
  const theme = useTheme()
  const maxBarValue = Math.max(...items.map((item) => item.value), 1)

  return (
    <Card
      sx={{
        background: `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.18)}, ${alpha(theme.palette.background.paper, 0.98)})`,
      }}
    >
      <CardContent>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} mb={3}>
          <Box>
            <Typography variant="h6">Gráfico de barras</Typography>
            <Typography variant="body2" color="text.secondary">
              Actividad de historial agrupada por día de la semana.
            </Typography>
          </Box>
          <Chip label={`Eventos: ${totalHistory}`} color="primary" variant="outlined" />
        </Stack>

        <Stack direction="row" alignItems="flex-end" spacing={2} sx={{ minHeight: 280 }}>
          {items.map((item) => {
            const height = `${Math.max((item.value / maxBarValue) * 220, item.value ? 24 : 8)}px`

            return (
              <Stack key={item.label} spacing={1} alignItems="center" sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {item.value}
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    maxWidth: 72,
                    height,
                    borderRadius: 3,
                    background: `linear-gradient(180deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
                    boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.28)}`,
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  {item.label}
                </Typography>
              </Stack>
            )
          })}
        </Stack>
      </CardContent>
    </Card>
  )
}
