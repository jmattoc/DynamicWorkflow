import { alpha, Box, Card, CardContent, Stack, Typography, useTheme } from '@mui/material'
import type { DashboardChartSlice } from '../../../shared/models/workflow'

interface DashboardPieCardProps {
  items: DashboardChartSlice[]
}

/**
 * Resumen circular de distribución operacional.
 */
export function DashboardPieCard({ items }: DashboardPieCardProps) {
  const theme = useTheme()
  const total = items.reduce((sum, item) => sum + item.value, 0)

  const gradient = items.length
    ? `conic-gradient(${items
        .reduce<{ color: string; start: number; end: number }[]>((acc, item) => {
          const start = acc.length ? acc[acc.length - 1].end : 0
          const slice = total ? (item.value / total) * 360 : 0
          acc.push({ color: item.color, start, end: start + slice })
          return acc
        }, [])
        .map((item) => `${item.color} ${item.start}deg ${item.end}deg`)
        .join(', ')})`
    : `conic-gradient(${theme.palette.primary.main} 0deg 360deg)`

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" mb={0.5}>
          Gráfico circular
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Distribución operacional de instancias e historial.
        </Typography>

        <Stack alignItems="center" spacing={3}>
          <Box
            sx={{
              position: 'relative',
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: gradient,
              display: 'grid',
              placeItems: 'center',
              boxShadow: `0 18px 36px ${alpha(theme.palette.common.black, 0.24)}`,
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                backgroundColor: 'background.paper',
                display: 'grid',
                placeItems: 'center',
                border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
              }}
            >
              <Stack spacing={0.25} alignItems="center">
                <Typography variant="h5" fontWeight={700}>
                  {total}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Total
                </Typography>
              </Stack>
            </Box>
          </Box>

          <Stack spacing={1.5} sx={{ width: '100%' }}>
            {items.map((item) => (
              <Stack key={item.label} direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: item.color,
                    }}
                  />
                  <Typography variant="body2">{item.label}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {item.value}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}
