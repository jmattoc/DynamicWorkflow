import { Card, CardContent, FormControlLabel, Stack, Switch, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Configuración funcional global de plataforma.
 */
export function WorkflowSettingsPage() {
  return (
    <Stack spacing={2}>
      <PageHeader
        title="Configuration"
        description="Parámetros globales de ejecución, notificación y seguridad."
      />
      <Card>
        <CardContent>
          <Stack>
            <FormControlLabel control={<Switch defaultChecked />} label="Activar autosave en diseñador" />
            <FormControlLabel control={<Switch defaultChecked />} label="Habilitar auditoría extendida" />
            <FormControlLabel control={<Switch />} label="Modo mantenimiento" />
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Parámetros listos para ser persistidos vía API DynamicWorkflow.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
