import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import HubOutlinedIcon from '@mui/icons-material/HubOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import ExtensionOutlinedIcon from '@mui/icons-material/ExtensionOutlined'
import DataObjectOutlinedIcon from '@mui/icons-material/DataObjectOutlined'
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined'
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined'
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined'
import type { SvgIconComponent } from '@mui/icons-material'

export interface NavigationItem {
  label: string
  path: string
  icon: SvgIconComponent
}

/**
 * Menú principal de módulos empresariales.
 */
export const navigationItems: NavigationItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: DashboardOutlinedIcon },
  { label: 'Workflow Designer', path: '/workflow/designer', icon: HubOutlinedIcon },
  { label: 'Workflow Explorer', path: '/workflow/explorer', icon: AccountTreeOutlinedIcon },
  { label: 'Workflow Instances', path: '/workflow/instances', icon: Inventory2OutlinedIcon },
  { label: 'Workflow History', path: '/workflow/history', icon: HistoryOutlinedIcon },
  { label: 'Workflow Actions', path: '/workflow/actions', icon: TaskAltOutlinedIcon },
  { label: 'Workflow Plugins', path: '/workflow/plugins', icon: ExtensionOutlinedIcon },
  { label: 'Workflow Variables', path: '/workflow/variables', icon: DataObjectOutlinedIcon },
  { label: 'Workflow Roles', path: '/workflow/roles', icon: SecurityOutlinedIcon },
  { label: 'Workflow Users', path: '/workflow/users', icon: GroupOutlinedIcon },
  { label: 'Workflow Monitoring', path: '/workflow/monitoring', icon: MonitorHeartOutlinedIcon },
  { label: 'Logs', path: '/workflow/logs', icon: ReceiptLongOutlinedIcon },
  { label: 'Configuration', path: '/configuration', icon: SettingsOutlinedIcon },
  { label: 'System', path: '/system', icon: DnsOutlinedIcon },
]
