import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { DashboardPage } from '../features/dashboard/pages/DashboardPage'
import { WorkflowDesignerPage } from '../features/workflow/designer/pages/WorkflowDesignerPage'
import { WorkflowExplorerPage } from '../features/workflow/explorer/pages/WorkflowExplorerPage'
import { WorkflowInstancesPage } from '../features/workflow/instances/pages/WorkflowInstancesPage'
import { WorkflowHistoryPage } from '../features/workflow/history/pages/WorkflowHistoryPage'
import { WorkflowActionsPage } from '../features/workflow/actions/pages/WorkflowActionsPage'
import { WorkflowPluginsPage } from '../features/workflow/plugins/pages/WorkflowPluginsPage'
import { WorkflowVariablesPage } from '../features/workflow/variables/pages/WorkflowVariablesPage'
import { WorkflowRolesPage } from '../features/workflow/roles/pages/WorkflowRolesPage'
import { WorkflowUsersPage } from '../features/workflow/users/pages/WorkflowUsersPage'
import { WorkflowMonitoringPage } from '../features/workflow/monitoring/pages/WorkflowMonitoringPage'
import { WorkflowLogsPage } from '../features/workflow/logs/pages/WorkflowLogsPage'
import { WorkflowSettingsPage } from '../features/workflow/settings/pages/WorkflowSettingsPage'
import { WorkflowSystemPage } from '../features/workflow/system/pages/WorkflowSystemPage'

/**
 * Define rutas de navegación de SDU ADMIN.
 */
export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/workflow/designer" element={<WorkflowDesignerPage />} />
        <Route path="/workflow/explorer" element={<WorkflowExplorerPage />} />
        <Route path="/workflow/instances" element={<WorkflowInstancesPage />} />
        <Route path="/workflow/history" element={<WorkflowHistoryPage />} />
        <Route path="/workflow/actions" element={<WorkflowActionsPage />} />
        <Route path="/workflow/plugins" element={<WorkflowPluginsPage />} />
        <Route path="/workflow/variables" element={<WorkflowVariablesPage />} />
        <Route path="/workflow/roles" element={<WorkflowRolesPage />} />
        <Route path="/workflow/users" element={<WorkflowUsersPage />} />
        <Route path="/workflow/monitoring" element={<WorkflowMonitoringPage />} />
        <Route path="/workflow/logs" element={<WorkflowLogsPage />} />
        <Route path="/configuration" element={<WorkflowSettingsPage />} />
        <Route path="/system" element={<WorkflowSystemPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
