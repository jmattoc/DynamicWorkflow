import { useQuery } from '@tanstack/react-query'
import { Grid, Stack, Typography } from '@mui/material'
import SettingsEthernetOutlinedIcon from '@mui/icons-material/SettingsEthernetOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import { resolveMuiIcon } from '../../../shared/services/resolveMuiIcon'
import { MetricCard } from '../../../components/common/MetricCard'
import { PageHeader } from '../../../components/common/PageHeader'
import { DashboardActivityFeed } from '../components/DashboardActivityFeed'
import { DashboardBarChartCard } from '../components/DashboardBarChartCard'
import { DashboardExecutionTableCard } from '../components/DashboardExecutionTableCard'
import { DashboardPieCard } from '../components/DashboardPieCard'
import { DashboardWorkflowTableCard } from '../components/DashboardWorkflowTableCard'
import { workflowService } from '../../../shared/services/workflow/workflowService'

const SettingsEthernetIcon = resolveMuiIcon(SettingsEthernetOutlinedIcon)
const Inventory2Icon = resolveMuiIcon(Inventory2OutlinedIcon)
const HistoryIcon = resolveMuiIcon(HistoryOutlinedIcon)
const TaskAltIcon = resolveMuiIcon(TaskAltOutlinedIcon)

/**
 * Dashboard ejecutivo con KPIs y visualización operacional.
 */
export function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: workflowService.getDashboardMetrics,
    refetchInterval: 20_000,
  })

  if (isLoading || !data) {
    return <Typography>Cargando métricas...</Typography>
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Dashboard"
        description="Centro de control operacional con visibilidad inmediata sobre workflows, ejecuciones y actividad reciente."
        badge="Azure-style overview"
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={4} xl={3}>
          <MetricCard
            title="Total Workflows"
            value={data.totalWorkflows}
            hint="Definiciones registradas"
            icon={<SettingsEthernetIcon color="primary" />}
          />
        </Grid>
        <Grid item xs={12} md={4} xl={3}>
          <MetricCard
            title="Total Instancias"
            value={data.totalInstances}
            hint="Entidades procesadas"
            icon={<Inventory2Icon color="info" />}
          />
        </Grid>
        <Grid item xs={12} md={4} xl={3}>
          <MetricCard
            title="Total Historial"
            value={data.totalHistory}
            hint="Eventos registrados"
            icon={<HistoryIcon color="secondary" />}
          />
        </Grid>
        <Grid item xs={12} md={4} xl={3}>
          <MetricCard
            title="Total Acciones"
            value={data.totalActions}
            hint="Acciones configuradas"
            icon={<TaskAltIcon color="success" />}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} xl={8}>
          <DashboardBarChartCard totalHistory={data.totalHistory} items={data.barChart} />
        </Grid>

        <Grid item xs={12} xl={4}>
          <DashboardPieCard items={data.pieChart} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} xl={5}>
          <DashboardWorkflowTableCard items={data.latestWorkflows} />
        </Grid>

        <Grid item xs={12} xl={7}>
          <DashboardExecutionTableCard items={data.latestExecutions} />
        </Grid>
      </Grid>

      <DashboardActivityFeed items={data.recentActivity} />
    </Stack>
  )
}
