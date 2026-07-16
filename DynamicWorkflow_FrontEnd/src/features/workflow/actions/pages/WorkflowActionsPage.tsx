import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Vista de catálogo de acciones ejecutables en flujos.
 */
export function WorkflowActionsPage() {
  const actions = ['Aprobar', 'Rechazar', 'Escalar', 'Notificar', 'Ejecutar SQL']

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Actions"
        description="Administración de acciones reutilizables para nodos y transiciones."
      />
      <Card>
        <CardContent>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {actions.map((action) => (
              <Chip key={action} label={action} color="primary" variant="outlined" />
            ))}
          </Stack>
          <Typography mt={2} color="text.secondary">
            Las acciones se integran con plugins, roles y reglas de transición.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
