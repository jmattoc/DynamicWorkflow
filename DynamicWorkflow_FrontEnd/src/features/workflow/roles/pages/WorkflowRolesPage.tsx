import { Card, CardContent, Chip, Stack } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Gestión de roles para gobernanza de transiciones.
 */
export function WorkflowRolesPage() {
  const roles = ['Administrador', 'Supervisor', 'Operador', 'Auditor', 'Invitado']

  return (
    <Stack spacing={2}>
      <PageHeader title="Workflow Roles" description="Modelo de autorización por etapa y acción." />
      <Card>
        <CardContent>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {roles.map((role) => (
              <Chip key={role} label={role} color="secondary" variant="outlined" />
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
