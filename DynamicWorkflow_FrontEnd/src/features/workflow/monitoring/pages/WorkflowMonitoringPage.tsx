import { useQuery } from '@tanstack/react-query'
import {
  alpha,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from '@mui/material'
import SettingsEthernetOutlinedIcon from '@mui/icons-material/SettingsEthernetOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined'
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined'
import { MetricCard } from '../../../../components/common/MetricCard'
import { PageHeader } from '../../../../components/common/PageHeader'
import { resolveMuiIcon } from '../../../../shared/services/resolveMuiIcon'
import { workflowService } from '../../../../shared/services/workflow/workflowService'
import { formatDate, formatDateTime, formatTime } from '../../../../shared/utils/dateTime'

const ActiveIcon = resolveMuiIcon(SettingsEthernetOutlinedIcon)
const InstanceIcon = resolveMuiIcon(Inventory2OutlinedIcon)
const ErrorIcon = resolveMuiIcon(ErrorOutlineOutlinedIcon)
const TimeIcon = resolveMuiIcon(ScheduleOutlinedIcon)

/**
 * Monitoreo en tiempo real de instancias basado exclusivamente en GET /instances.
 */
export function WorkflowMonitoringPage() {
  const theme = useTheme()
  const { data, isFetching } = useQuery({
    queryKey: ['workflow-monitoring'],
    queryFn: workflowService.getWorkflowMonitoringMetrics,
    refetchInterval: 30_000,
  })

  if (!data) {
    return <Typography>Cargando monitoreo...</Typography>
  }

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Monitoring"
        description="Supervisión operativa de instancias con actualización automática cada 30 segundos."
        badge={isFetching ? 'Refreshing...' : 'Live'}
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={6} xl={3}>
          <MetricCard
            title="Instancias Activas"
            value={data.activeInstances}
            hint="Actualmente en proceso"
            icon={<ActiveIcon color="warning" />}
          />
        </Grid>
        <Grid item xs={12} md={6} xl={3}>
          <MetricCard
            title="Instancias Finalizadas"
            value={data.completedInstances}
            hint="Sin actividad pendiente"
            icon={<InstanceIcon color="success" />}
          />
        </Grid>
        <Grid item xs={12} md={6} xl={3}>
          <MetricCard
            title="Errores"
            value={data.errors}
            hint="Detectados desde payload o estado"
            icon={<ErrorIcon color="error" />}
          />
        </Grid>
        <Grid item xs={12} md={6} xl={3}>
          <MetricCard
            title="Duración promedio"
            value={`${data.averageDurationMinutes} min`}
            hint="Diferencia entre creación y última ejecución"
            icon={<TimeIcon color="info" />}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} xl={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" mb={0.75}>
                Última ejecución
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Instancia más reciente identificada desde GET /instances.
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="h4" fontWeight={700}>
                {data.lastExecution ? formatTime(data.lastExecution) : 'Sin registros'}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                {data.lastExecution
                  ? formatDate(data.lastExecution)
                  : 'No hay instancias disponibles'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} xl={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Estado de instancias</Typography>
                <Chip label={`${data.instances.length} registros`} size="small" variant="outlined" />
              </Stack>

              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Instancia</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Creación</TableCell>
                    <TableCell>Última ejecución</TableCell>
                    <TableCell>Duración</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.instances.map((instance) => (
                    <TableRow key={instance.id} hover>
                      <TableCell>
                        <Stack spacing={0.2}>
                          <Typography variant="body2" fontWeight={600}>
                            {instance.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {instance.id}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={instance.state}
                          color={
                            instance.state === 'active'
                              ? 'warning'
                              : instance.state === 'completed'
                                ? 'success'
                                : 'error'
                          }
                          variant="outlined"
                          sx={{
                            backgroundColor: alpha(
                              instance.state === 'active'
                                ? theme.palette.warning.main
                                : instance.state === 'completed'
                                  ? theme.palette.success.main
                                  : theme.palette.error.main,
                              0.08,
                            ),
                          }}
                        />
                      </TableCell>
                      <TableCell>{formatDateTime(instance.createdAt)}</TableCell>
                      <TableCell>{formatDateTime(instance.lastExecution)}</TableCell>
                      <TableCell>{instance.durationMinutes} min</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}
