import { Card, CardContent, Stack, Typography } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Catálogo de variables globales y de instancia.
 */
export function WorkflowVariablesPage() {
  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Variables"
        description="Definición y gobierno de variables de proceso."
      />
      <Card>
        <CardContent>
          <Typography>
            Este módulo administra variables de contexto, payloads y metadatos de SLA por workflow.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
