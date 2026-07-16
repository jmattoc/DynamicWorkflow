import { useCallback, useMemo, useState } from 'react'
import {
  Alert,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  IconButton,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Tooltip,
} from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import {
  DataGrid,
  type GridColDef,
  type GridRenderCellParams,
  type GridRowParams,
} from '@mui/x-data-grid'
import { PageHeader } from '../../../../components/common/PageHeader'
import { resolveMuiIcon } from '../../../../shared/services/resolveMuiIcon'
import type { WorkflowSummary } from '../../../../shared/models/workflow'
import { workflowService } from '../../../../shared/services/workflow/workflowService'
import { formatDateTime } from '../../../../shared/utils/dateTime'

const EditIcon = resolveMuiIcon(EditOutlinedIcon)
const DeleteIcon = resolveMuiIcon(DeleteOutlineOutlinedIcon)
const CopyIcon = resolveMuiIcon(ContentCopyOutlinedIcon)
const OpenIcon = resolveMuiIcon(OpenInNewOutlinedIcon)
const SearchIcon = resolveMuiIcon(SearchOutlinedIcon)

/**
 * Explorer con filtros, búsqueda, ordenamiento, agrupación y paginación.
 */
export function WorkflowExplorerPage() {
  const navigate = useNavigate()
  const { data = [] } = useQuery({
    queryKey: ['workflows-explorer'],
    queryFn: workflowService.getWorkflows,
  })

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')
  const [moduleFilter, setModuleFilter] = useState('ALL')
  const [deleteTarget, setDeleteTarget] = useState<WorkflowSummary | null>(null)

  const rows = useMemo(() => {
    return data.filter((row) => {
      const searchValue = search.toLowerCase()
      const bySearch =
        row.name.toLowerCase().includes(searchValue) ||
        row.id.toLowerCase().includes(searchValue) ||
        row.module.toLowerCase().includes(searchValue) ||
        row.owner.toLowerCase().includes(searchValue)
      const byStatus = status === 'ALL' || row.status === status
      const byModule = moduleFilter === 'ALL' || row.module === moduleFilter
      return bySearch && byStatus && byModule
    })
  }, [data, moduleFilter, search, status])

  const groupedByStatus = useMemo(
    () =>
      rows.reduce<Record<string, number>>((acc, item) => {
        acc[item.status] = (acc[item.status] ?? 0) + 1
        return acc
      }, {}),
    [rows],
  )

  const moduleOptions = useMemo(
    () => ['ALL', ...new Set(data.map((item) => item.module))],
    [data],
  )

  const goToDesigner = useCallback((workflowId: string, mode: 'edit' | 'duplicate' = 'edit') => {
    navigate(`/workflow/designer?workflowId=${encodeURIComponent(workflowId)}&mode=${mode}`)
  }, [navigate])

  const columns = useMemo<GridColDef<WorkflowSummary>[]>(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        minWidth: 110,
      },
      {
        field: 'name',
        headerName: 'Workflow',
        flex: 1.3,
        minWidth: 220,
      },
      {
        field: 'module',
        headerName: 'Módulo',
        flex: 1,
        minWidth: 150,
      },
      {
        field: 'status',
        headerName: 'Estado',
        minWidth: 140,
        renderCell: (params: GridRenderCellParams<WorkflowSummary, WorkflowSummary['status']>) => (
          <Chip
            size="small"
            label={params.value}
            color={params.value === 'Published' ? 'success' : 'default'}
            variant="outlined"
          />
        ),
      },
      {
        field: 'updatedAt',
        headerName: 'Actualización',
        minWidth: 180,
        valueFormatter: (value) => formatDateTime(value as string),
      },
      {
        field: 'owner',
        headerName: 'Owner',
        minWidth: 140,
      },
      {
        field: 'actions',
        headerName: 'Acciones',
        sortable: false,
        filterable: false,
        width: 160,
        align: 'right',
        headerAlign: 'right',
        renderCell: (params: GridRenderCellParams<WorkflowSummary>) => (
          <Stack direction="row" spacing={0.5}>
            <Tooltip title="Editar">
              <IconButton
                size="small"
                onClick={(event) => {
                  event.stopPropagation()
                  goToDesigner(params.row.id, 'edit')
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Duplicar">
              <IconButton
                size="small"
                onClick={(event) => {
                  event.stopPropagation()
                  goToDesigner(params.row.id, 'duplicate')
                }}
              >
                <CopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Eliminar">
              <IconButton
                size="small"
                color="error"
                onClick={(event) => {
                  event.stopPropagation()
                  setDeleteTarget(params.row)
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ],
    [goToDesigner],
  )

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow Explorer"
        description="Catálogo corporativo de workflows con capacidades de análisis operacional."
      />

      <Card>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} mb={2}>
            <TextField
              fullWidth
              label="Búsqueda"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: <SearchIcon fontSize="small" color="action" />,
              }}
            />
            <Select value={status} onChange={(event) => setStatus(event.target.value)} size="small">
              <MenuItem value="ALL">Todos</MenuItem>
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </Select>
            <Select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)} size="small">
              {moduleOptions.map((item) => (
                <MenuItem key={item} value={item}>
                  {item === 'ALL' ? 'Todos los módulos' : item}
                </MenuItem>
              ))}
            </Select>
          </Stack>

          <Stack direction="row" spacing={1} mb={2}>
            {Object.entries(groupedByStatus).map(([group, total]) => (
              <Chip key={group} label={`${group}: ${total}`} color="primary" variant="outlined" />
            ))}
          </Stack>

          <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            disableRowSelectionOnClick
            pageSizeOptions={[5, 10, 20]}
            initialState={{
              sorting: {
                sortModel: [{ field: 'updatedAt', sort: 'desc' }],
              },
              pagination: {
                paginationModel: { pageSize: 10, page: 0 },
              },
            }}
            onRowClick={(params: GridRowParams<WorkflowSummary>) => {
              goToDesigner(params.row.id, 'edit')
            }}
            sx={{
              border: 0,
              '& .MuiDataGrid-row': {
                cursor: 'pointer',
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: 'rgba(45, 140, 255, 0.08)',
              },
            }}
          />

          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={1} mt={2}>
            <Typography variant="caption" color="text.secondary">
              Haz clic en una fila para abrir Workflow Designer.
            </Typography>
            <Button
              size="small"
              variant="outlined"
              startIcon={<OpenIcon fontSize="small" />}
              onClick={() => navigate('/workflow/designer')}
            >
              Abrir Designer
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Eliminar workflow</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            La API actual solo expone GET /workflows. No existe un endpoint DELETE disponible para completar esta acción.
          </Alert>
          <Typography variant="body2" color="text.secondary">
            Se detectó el workflow {deleteTarget?.name}. La acción está visible en la interfaz, pero no puede ejecutarse sin soporte backend.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
