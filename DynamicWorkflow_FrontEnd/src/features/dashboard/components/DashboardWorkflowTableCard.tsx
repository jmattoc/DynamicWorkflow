import { Card, CardContent, Chip, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import type { DashboardWorkflowItem } from '../../../shared/models/workflow'
import { formatDateTime } from '../../../shared/utils/dateTime'

interface DashboardWorkflowTableCardProps {
  items: DashboardWorkflowItem[]
}

/**
 * Tabla de últimos workflows registrados.
 */
export function DashboardWorkflowTableCard({ items }: DashboardWorkflowTableCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Últimos Workflows</Typography>
          <Chip label={`${items.length} items`} size="small" variant="outlined" />
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Workflow</TableCell>
              <TableCell>Módulo</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Actualizado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((workflow) => (
              <TableRow key={workflow.id} hover>
                <TableCell>
                  <Stack spacing={0.25}>
                    <Typography variant="body2" fontWeight={600}>
                      {workflow.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {workflow.id}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>{workflow.module}</TableCell>
                <TableCell>
                  <Chip
                    label={workflow.status}
                    size="small"
                    color={workflow.status === 'Published' ? 'success' : 'default'}
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>{formatDateTime(workflow.updatedAt, 'DD/MM HH:mm')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
