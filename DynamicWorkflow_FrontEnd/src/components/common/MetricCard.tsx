import { alpha, Box, Card, CardContent, Stack, Typography, useTheme } from '@mui/material'
import type { ReactNode } from 'react'

interface MetricCardProps {
  title: string
  value: string | number
  hint: string
  icon: ReactNode
}

/**
 * Card de metricas para dashboard ejecutivo.
 */
export function MetricCard({ title, value, hint, icon }: MetricCardProps) {
  const theme = useTheme()

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2.2}>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '70%' }}>
            {title}
          </Typography>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              display: 'grid',
              placeItems: 'center',
              bgcolor: alpha(theme.palette.primary.main, 0.12),
              color: 'primary.main',
              boxShadow: `inset 0 1px 0 ${alpha('#FFFFFF', 0.12)}`,
            }}
          >
            {icon}
          </Box>
        </Stack>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 0.4 }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {hint}
        </Typography>
      </CardContent>
    </Card>
  )
}
