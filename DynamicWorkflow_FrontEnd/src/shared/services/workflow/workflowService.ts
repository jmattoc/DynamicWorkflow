import dayjs from 'dayjs'
import { httpClient } from '../http/httpClient'
import type { Edge, Node } from 'reactflow'
import type {
  DashboardActivityItem,
  DashboardChartSlice,
  DashboardExecutionItem,
  DashboardMetrics,
  DashboardWorkflowItem,
  MonitoringNode,
  WorkflowDetail,
  WorkflowHistoryEvent,
  WorkflowMonitoringMetrics,
  WorkflowSummary,
} from '../../models/workflow'
import type { DesignerNodeData } from '../../../features/workflow/designer/store/designerStore'

interface BackendWorkflow {
  id: number
  moduleId: number
  name: string
  description: string
  isActive: boolean
  createdBy: number
  createdAt: string
  modifiedBy: number | null
  modifiedAt: string | null
}

interface DesignerDraftPayload {
  workflowId: number
  snapshot: {
    nodes: Node<DesignerNodeData>[]
    edges: Edge[]
  }
}

interface DesignerDraftResult {
  persistedAt: string
  mode: 'api'
}

interface DesignerDraftEnvelope {
  workflowId: number
  snapshot: {
    nodes: Node<DesignerNodeData>[]
    edges: Edge[]
  }
  persistedAt: string
  mode: 'api'
}

const toWorkflowDetail = (workflow: BackendWorkflow): WorkflowDetail => ({
  id: workflow.id,
  moduleId: workflow.moduleId,
  name: workflow.name,
  description: workflow.description,
  isActive: workflow.isActive,
  createdBy: workflow.createdBy,
  createdAt: workflow.createdAt,
  modifiedBy: workflow.modifiedBy,
  modifiedAt: workflow.modifiedAt,
})

interface BackendInstance {
  id: number
  entityType: string
  entityKey: string
  displayName: string
  payloadJson: string
  isActive: boolean
  createdBy: number
  createdAt: string
  modifiedBy: number | null
  modifiedAt: string | null
}

interface BackendHistory {
  id: number
  entityId: number
  workflowId: number
  workflowStageId: number
  workflowNodeId: number | null
  startedAt: string
  finishedAt: string | null
  stepStatus: string
  assignedTo: number
  notes: string
  createdBy: number
  createdAt: string
  modifiedBy: number | null
  modifiedAt: string | null
  stepReasonId: number | null
}

interface BackendAction {
  id: number
  workflowTransitionId: number
  actionTypeId: number
  parametersJson: string
  executionOrder: number
  isActive: boolean
  createdBy: number
  createdAt: string
}

const trendLabels = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab']

const completedStatuses = ['completed', 'finalized', 'finished', 'done', 'approved']
const errorStatuses = ['error', 'failed', 'fail', 'rejected', 'rechaz', 'cancel']
const warningStatuses = ['pending', 'waiting', 'review', 'progress', 'process']

const parseStatus = (status: string | null | undefined) => (status ?? '').toLowerCase()

const isCompletedStatus = (status: string | null | undefined) =>
  completedStatuses.some((item) => parseStatus(status).includes(item))

const isErrorStatus = (status: string | null | undefined) =>
  errorStatuses.some((item) => parseStatus(status).includes(item))

const getToneFromStatus = (
  status: string | null | undefined,
): DashboardActivityItem['tone'] => {
  if (isErrorStatus(status)) {
    return 'error'
  }

  if (isCompletedStatus(status)) {
    return 'success'
  }

  if (warningStatuses.some((item) => parseStatus(status).includes(item))) {
    return 'warning'
  }

  return 'info'
}

async function getWorkflowsRaw(): Promise<BackendWorkflow[]> {
  try {
    const { data } = await httpClient.get<BackendWorkflow[]>('/workflows')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

async function getInstancesRaw(): Promise<BackendInstance[]> {
  try {
    const { data } = await httpClient.get<BackendInstance[]>('/instances')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

async function getHistoryRaw(): Promise<BackendHistory[]> {
  try {
    const { data } = await httpClient.get<BackendHistory[]>('/history')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

async function getActionsRaw(): Promise<BackendAction[]> {
  try {
    const { data } = await httpClient.get<BackendAction[]>('/actions')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

/**
 * Capa de servicios para workflow usando únicamente endpoints reales del backend.
 */
export const workflowService = {
  async getWorkflowById(workflowId: number): Promise<WorkflowDetail> {
    const { data } = await httpClient.get<BackendWorkflow>(`/workflows/${workflowId}`)
    return toWorkflowDetail(data)
  },

  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const [workflows, instances, history, actions] = await Promise.all([
      getWorkflowsRaw(),
      getInstancesRaw(),
      getHistoryRaw(),
      getActionsRaw(),
    ])

    const completedInstances = history.filter(
      (item) => item.finishedAt || isCompletedStatus(item.stepStatus),
    ).length

    const errors = history.filter((item) => isErrorStatus(item.stepStatus)).length

    const barChart = Array.from({ length: 7 }, (_, dayIndex) => ({
      name: trendLabels[dayIndex],
      value: history.filter((item) => dayjs(item.createdAt).day() === dayIndex).length,
    })).map((item) => ({ label: item.name, value: item.value }))

    const pieChart: DashboardChartSlice[] = [
      {
        label: 'Activas',
        value: instances.filter((item) => item.isActive).length,
        color: '#2D8CFF',
      },
      {
        label: 'Finalizadas',
        value: completedInstances,
        color: '#36D17D',
      },
      {
        label: 'Errores',
        value: errors,
        color: '#F1516F',
      },
    ]

    const latestWorkflows: DashboardWorkflowItem[] = [...workflows]
      .sort(
        (a, b) =>
          dayjs(b.modifiedAt ?? b.createdAt).valueOf() - dayjs(a.modifiedAt ?? a.createdAt).valueOf(),
      )
      .slice(0, 5)
      .map((item) => ({
        id: `WF-${item.id}`,
        name: item.name,
        status: item.isActive ? 'Published' : 'Draft',
        module: `Módulo ${item.moduleId}`,
        updatedAt: item.modifiedAt ?? item.createdAt,
      }))

    const latestExecutions: DashboardExecutionItem[] = [...history]
      .sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf())
      .slice(0, 5)
      .map((item) => ({
        id: `EX-${item.id}`,
        workflowName:
          workflows.find((workflow) => workflow.id === item.workflowId)?.name ??
          `Workflow ${item.workflowId}`,
        status: item.stepStatus,
        entityReference: `Entity ${item.entityId}`,
        startedAt: item.startedAt,
        finishedAt: item.finishedAt,
      }))

    const recentActivity: DashboardActivityItem[] = [...history]
      .sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf())
      .slice(0, 6)
      .map((item) => ({
        id: `ACT-${item.id}`,
        title:
          workflows.find((workflow) => workflow.id === item.workflowId)?.name ??
          `Workflow ${item.workflowId}`,
        description:
          item.notes?.trim() ||
          `Etapa ${item.workflowStageId} para la entidad ${item.entityId}.`,
        timestamp: item.createdAt,
        tone: getToneFromStatus(item.stepStatus),
      }))

    return {
      totalWorkflows: workflows.length,
      totalInstances: instances.length,
      totalHistory: history.length,
      totalActions: actions.length,
      latestWorkflows,
      latestExecutions,
      recentActivity,
      barChart,
      pieChart,
    }
  },

  async getWorkflows(): Promise<WorkflowSummary[]> {
    const workflows = await getWorkflowsRaw()

    return workflows.map((item) => ({
      id: `WF-${item.id}`,
      name: item.name,
      module: `Módulo ${item.moduleId}`,
      status: item.isActive ? 'Published' : 'Draft',
      updatedAt: item.modifiedAt ?? item.createdAt,
      owner: `User ${item.modifiedBy ?? item.createdBy}`,
    }))
  },

  async getMonitoringNodes(): Promise<MonitoringNode[]> {
    const [instances, history] = await Promise.all([getInstancesRaw(), getHistoryRaw()])

    return instances.map((instance) => {
      const latestHistory = history
        .filter((item) => item.entityId === instance.id)
        .sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf())[0]

      const state: MonitoringNode['state'] = latestHistory
        ? isErrorStatus(latestHistory.stepStatus)
          ? 'error'
          : latestHistory.finishedAt || isCompletedStatus(latestHistory.stepStatus)
            ? 'completed'
            : 'active'
        : instance.isActive
          ? 'active'
          : 'completed'

      return {
        id: String(instance.id),
        name: instance.displayName || `${instance.entityType} ${instance.entityKey}`,
        state,
        lastEvent: latestHistory?.createdAt ?? instance.modifiedAt ?? instance.createdAt,
      }
    })
  },

  async getWorkflowMonitoringMetrics(): Promise<WorkflowMonitoringMetrics> {
    const instances = await getInstancesRaw()

    const monitoredInstances = instances.map((instance) => {
      let state: WorkflowMonitoringMetrics['instances'][number]['state'] = 'completed'

      if (instance.isActive) {
        state = 'active'
      } else {
        try {
          const payload = instance.payloadJson ? JSON.parse(instance.payloadJson) : null
          const status = String(payload?.status ?? payload?.state ?? '').toLowerCase()

          if (status.includes('error') || status.includes('fail') || status.includes('reject')) {
            state = 'error'
          }
        } catch {
          state = instance.isActive ? 'active' : 'completed'
        }
      }

      const createdAtValue = dayjs(instance.createdAt)
      const lastExecutionValue = dayjs(instance.modifiedAt ?? instance.createdAt)
      const durationMinutes = Math.max(lastExecutionValue.diff(createdAtValue, 'minute'), 0)

      return {
        id: String(instance.id),
        name: instance.displayName || `${instance.entityType} ${instance.entityKey}`,
        state,
        createdAt: instance.createdAt,
        lastExecution: instance.modifiedAt ?? instance.createdAt,
        durationMinutes,
      }
    })

    const averageDurationMinutes = monitoredInstances.length
      ? monitoredInstances.reduce((sum, item) => sum + item.durationMinutes, 0) /
        monitoredInstances.length
      : 0

    const lastExecution = monitoredInstances.length
      ? [...monitoredInstances]
          .sort((a, b) => dayjs(b.lastExecution).valueOf() - dayjs(a.lastExecution).valueOf())[0]
          .lastExecution
      : null

    return {
      activeInstances: monitoredInstances.filter((item) => item.state === 'active').length,
      completedInstances: monitoredInstances.filter((item) => item.state === 'completed').length,
      errors: monitoredInstances.filter((item) => item.state === 'error').length,
      averageDurationMinutes: Number(averageDurationMinutes.toFixed(1)),
      lastExecution,
      instances: monitoredInstances.sort(
        (a, b) => dayjs(b.lastExecution).valueOf() - dayjs(a.lastExecution).valueOf(),
      ),
    }
  },

  async getWorkflowHistory(): Promise<WorkflowHistoryEvent[]> {
    const history = await getHistoryRaw()

    return history
      .sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf())
      .map((item) => ({
        id: `H-${item.id}`,
        user: `User ${item.assignedTo || item.createdBy}`,
        type: item.stepStatus || 'Evento',
        node: item.workflowNodeId ? `Nodo ${item.workflowNodeId}` : `Etapa ${item.workflowStageId}`,
        action: item.stepStatus || 'Sin acción',
        comment:
          item.notes?.trim() ||
          `Workflow ${item.workflowId} en etapa ${item.workflowStageId}.`,
        durationMinutes: Math.max(
          dayjs(item.finishedAt ?? item.startedAt).diff(dayjs(item.startedAt), 'minute'),
          0,
        ),
        createdAt: item.createdAt,
      }))
  },

  async saveDesigner(payload: DesignerDraftPayload): Promise<DesignerDraftResult> {
    const { data } = await httpClient.put<DesignerDraftResult>(
      `/workflows/${payload.workflowId}/designer-draft`,
      {
        snapshot: payload.snapshot,
      },
    )

    return data
  },

  async getDesignerDraft(workflowId: number): Promise<DesignerDraftEnvelope | null> {
    try {
      const { data } = await httpClient.get<DesignerDraftEnvelope>(
        `/workflows/${workflowId}/designer-draft`,
      )

      return data
    } catch {
      return null
    }
  },
}
