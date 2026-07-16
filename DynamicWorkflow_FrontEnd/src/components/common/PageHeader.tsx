import { alpha, Box, Chip, Stack, Typography, useTheme } from '@mui/material'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description: string
  actions?: ReactNode
  badge?: string
}

/**
 * Encabezado reutilizable para pantallas de negocio.
 */
export function PageHeader({ title, description, actions, badge }: PageHeaderProps) {
  const theme = useTheme()

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', md: 'center' }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <Box>
        <Typography
          variant="caption"
          sx={{
            display: 'inline-flex',
            mb: 1.2,
            px: 1.1,
            py: 0.4,
            borderRadius: 999,
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            color: 'primary.main',
            fontWeight: 700,
            letterSpacing: 0.45,
          }}
        >
          TGESTIONA ENTERPRISE
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h4">{title}</Typography>
          {badge ? <Chip size="small" color="primary" label={badge} /> : null}
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.65, maxWidth: 760 }}>
          {description}
        </Typography>
      </Box>
      {actions}
    </Stack>
  )
}
