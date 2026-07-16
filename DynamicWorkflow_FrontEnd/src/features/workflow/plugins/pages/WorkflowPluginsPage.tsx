import { Card, CardContent, List, ListItem, ListItemText, Stack } from '@mui/material'
import { PageHeader } from '../../../../components/common/PageHeader'

/**
 * Gestión de plugins del motor workflow.
 */
export function WorkflowPluginsPage() {
  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Plugins"
        description="Registro de extensiones y conectores empresariales."
      />
      <Card>
        <CardContent>
          <List>
            <ListItem>
              <ListItemText primary="Plugin OCR" secondary="Versión 2.1.3 - Activo" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Conector SAP" secondary="Versión 1.4.9 - Activo" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Webhook Gateway" secondary="Versión 3.0.1 - En revisión" />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </Stack>
  )
}
