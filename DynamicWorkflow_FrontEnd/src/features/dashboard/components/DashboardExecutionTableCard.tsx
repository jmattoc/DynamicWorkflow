import { Card, CardContent, Chip, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import type { DashboardExecutionItem } from '../../../shared/models/workflow'
import { formatDateTime } from '../../../shared/utils/dateTime'

interface DashboardExecutionTableCardProps {
  items: DashboardExecutionItem[]
}

/**
 * Tabla de últimas ejecuciones observadas.
 */
export function DashboardExecutionTableCard({ items }: DashboardExecutionTableCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Últimas Ejecuciones</Typography>
          <Chip label={`${items.length} ejecuciones`} size="small" variant="outlined" />
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Workflow</TableCell>
              <TableCell>Entidad</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Inicio</TableCell>
              <TableCell>Fin</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((execution) => (
              <TableRow key={execution.id} hover>
                <TableCell>
                  <Stack spacing={0.25}>
                    <Typography variant="body2" fontWeight={600}>
                      {execution.workflowName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {execution.id}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>{execution.entityReference}</TableCell>
                <TableCell>
                  <Chip label={execution.status} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{formatDateTime(execution.startedAt, 'DD/MM HH:mm')}</TableCell>
                <TableCell>
                  {execution.finishedAt ? formatDateTime(execution.finishedAt, 'DD/MM HH:mm') : 'En curso'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
