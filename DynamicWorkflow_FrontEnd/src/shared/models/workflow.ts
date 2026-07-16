export interface DashboardMetrics {
  totalWorkflows: number
  totalInstances: number
  totalHistory: number
  totalActions: number
  latestWorkflows: DashboardWorkflowItem[]
  latestExecutions: DashboardExecutionItem[]
  recentActivity: DashboardActivityItem[]
  barChart: DashboardChartBar[]
  pieChart: DashboardChartSlice[]
}

export interface DashboardWorkflowItem {
  id: string
  name: string
  status: 'Draft' | 'Published'
  module: string
  updatedAt: string
}

export interface DashboardExecutionItem {
  id: string
  workflowName: string
  status: string
  entityReference: string
  startedAt: string
  finishedAt: string | null
}

export interface DashboardActivityItem {
  id: string
  title: string
  description: string
  timestamp: string
  tone: 'info' | 'success' | 'warning' | 'error'
}

export interface DashboardChartBar {
  label: string
  value: number
}

export interface DashboardChartSlice {
  label: string
  value: number
  color: string
}

export interface WorkflowSummary {
  id: string
  name: string
  module: string
  status: 'Draft' | 'Published' | 'Deprecated'
  updatedAt: string
  owner: string
}

export interface WorkflowDetail {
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

export interface MonitoringNode {
  id: string
  name: string
  state: 'active' | 'completed' | 'error'
  lastEvent: string
}

export interface WorkflowMonitoringMetrics {
  activeInstances: number
  completedInstances: number
  errors: number
  averageDurationMinutes: number
  lastExecution: string | null
  instances: WorkflowMonitoringInstance[]
}

export interface WorkflowMonitoringInstance {
  id: string
  name: string
  state: 'active' | 'completed' | 'error'
  createdAt: string
  lastExecution: string
  durationMinutes: number
}

export interface WorkflowHistoryEvent {
  id: string
  user: string
  type: string
  node: string
  action: string
  comment: string
  durationMinutes: number
  createdAt: string
}
