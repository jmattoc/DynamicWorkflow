import { Alert, Card, CardContent, Stack, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Vista ejecutiva de instancias de workflow.
 */
export function WorkflowInstancesPage() {
  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Instances"
        description="Seguimiento de instancias activas y su avance por etapa."
      />
      <Card>
        <CardContent>
          <Alert severity="info">
            Esta vista está preparada para conectarse al endpoint de instancias de DynamicWorkflow.
          </Alert>
          <Typography mt={2}>
            Aquí se integrarán colas activas, filtros operativos y detalle por instancia.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
