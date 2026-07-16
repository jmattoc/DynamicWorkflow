import { Card, CardContent, Stack, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Administración de usuarios del entorno SDU ADMIN.
 */
export function WorkflowUsersPage() {
  return (
    <Stack spacing={2}>
      <PageHeader title="Workflow Users" description="Gestión de identidad operativa y accesos." />
      <Card>
        <CardContent>
          <Typography>
            Integración prevista con directorio corporativo para sincronización de usuarios y equipos.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
