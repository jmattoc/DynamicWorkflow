import { Card, CardContent, Divider, Stack, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Salud e información de sistema SDU ADMIN.
 */
export function WorkflowSystemPage() {
  return (
    <Stack spacing={2}>
      <PageHeader title="System" description="Estado de infraestructura y capacidades habilitadas." />
      <Card>
        <CardContent>
          <Typography variant="body2">Version frontend: 1.0.0</Typography>
          <Typography variant="body2">API target: DynamicWorkflow</Typography>
          <Typography variant="body2">Environment: Enterprise</Typography>
          <Divider sx={{ my: 1.5 }} />
          <Typography variant="caption" color="text.secondary">
            Preparado para integración con observabilidad y métricas técnicas del backend.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
