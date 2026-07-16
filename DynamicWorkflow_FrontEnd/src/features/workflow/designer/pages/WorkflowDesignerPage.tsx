import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  type Connection,
  type Edge,
  Background,
  type EdgeMouseHandler,
  Controls,
  MiniMap,
  MarkerType,
  type Node,
  ReactFlow,
  ReactFlowProvider,
  type ReactFlowInstance,
} from 'reactflow'
import 'reactflow/dist/style.css'
import {
  Alert,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import CenterFocusStrongOutlinedIcon from '@mui/icons-material/CenterFocusStrongOutlined'
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined'
import RedoOutlinedIcon from '@mui/icons-material/RedoOutlined'
import AutoFixHighOutlinedIcon from '@mui/icons-material/AutoFixHighOutlined'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../../../../components/common/PageHeader'
import { resolveMuiIcon } from '../../../../shared/services/resolveMuiIcon'
import { useDebounce } from '../../../../shared/hooks/useDebounce'
import { NodePalette } from '../components/NodePalette'
import { PropertiesPanel } from '../components/PropertiesPanel'
import type { WorkflowDetail } from '../../../../shared/models/workflow'
import { workflowService } from '../../../../shared/services/workflow/workflowService'
import { useDesignerStore, type DesignerNodeData } from '../store/designerStore'

const AutoFitIcon = resolveMuiIcon(CenterFocusStrongOutlinedIcon)
const AutoOrganizeIcon = resolveMuiIcon(AutoFixHighOutlinedIcon)
const UndoIcon = resolveMuiIcon(UndoOutlinedIcon)
const RedoIcon = resolveMuiIcon(RedoOutlinedIcon)
const DeleteIcon = resolveMuiIcon(DeleteOutlineOutlinedIcon)
const DuplicateIcon = resolveMuiIcon(FileCopyOutlinedIcon)
const InfoIcon = resolveMuiIcon(InfoOutlinedIcon)
const TreeIcon = resolveMuiIcon(AccountTreeOutlinedIcon)
const ScheduleIcon = resolveMuiIcon(ScheduleOutlinedIcon)
const CheckIcon = resolveMuiIcon(CheckCircleOutlineOutlinedIcon)

const buildNodeData = (
  label: string,
  description: string,
  color: string,
  extra?: Partial<DesignerNodeData>,
): DesignerNodeData => ({
  label,
  description,
  nodeType: extra?.nodeType ?? label,
  color,
  icon: 'workflow',
  roles: extra?.roles ?? '-',
  conditions: extra?.conditions ?? '-',
  actions: extra?.actions ?? '-',
  variables: extra?.variables ?? '-',
  timeout: extra?.timeout ?? 0,
  sla: extra?.sla ?? 0,
  observations: extra?.observations ?? '',
  manualPosition: extra?.manualPosition ?? false,
})

const buildDiagramFromWorkflow = (
  workflow: WorkflowDetail,
): { nodes: Node<DesignerNodeData>[]; edges: Edge[] } => {
  const timestampLabel = workflow.modifiedAt ?? workflow.createdAt
  const statusLabel = workflow.isActive ? 'Published' : 'Draft'

  const nodes: Node<DesignerNodeData>[] = [
    {
      id: `wf-${workflow.id}-start`,
      type: 'input',
      position: { x: 60, y: 170 },
      data: buildNodeData(
        workflow.name,
        workflow.description || 'Workflow sin descripción registrada.',
        '#2D8CFF',
        {
          nodeType: 'Inicio',
          roles: `Created by ${workflow.createdBy}`,
          variables: `WorkflowId=${workflow.id}`,
          observations: 'Nodo inicial generado desde el workflow base.',
        },
      ),
    },
    {
      id: `wf-${workflow.id}-module`,
      type: 'default',
      position: { x: 340, y: 60 },
      data: buildNodeData(
        `Módulo ${workflow.moduleId}`,
        'Segmentación funcional del workflow dentro del motor.',
        '#1EC8A5',
        {
          nodeType: 'Subproceso',
          conditions: `ModuleId=${workflow.moduleId}`,
          observations: 'Representa la agrupación funcional del workflow.',
        },
      ),
    },
    {
      id: `wf-${workflow.id}-status`,
      type: 'default',
      position: { x: 340, y: 280 },
      data: buildNodeData(
        `Estado ${statusLabel}`,
        workflow.isActive
          ? 'Workflow activo y disponible en el catálogo.'
          : 'Workflow inactivo o en preparación.',
        workflow.isActive ? '#36D17D' : '#FFB54A',
        {
          nodeType: 'Decision',
          actions: statusLabel,
          observations: 'El estado actual condiciona el comportamiento operativo.',
        },
      ),
    },
    {
      id: `wf-${workflow.id}-audit`,
      type: 'default',
      position: { x: 660, y: 170 },
      data: buildNodeData(
        'Auditoría',
        `Último cambio registrado: ${timestampLabel}`,
        '#4DB7FF',
        {
          nodeType: 'Actividad',
          roles: `Modified by ${workflow.modifiedBy ?? workflow.createdBy}`,
          variables: `CreatedAt=${workflow.createdAt}`,
          observations: 'Nodo de auditoría construido desde metadatos del workflow.',
        },
      ),
    },
    {
      id: `wf-${workflow.id}-output`,
      type: 'output',
      position: { x: 960, y: 170 },
      data: buildNodeData(
        `Workflow ${workflow.id}`,
        'Representación generada automáticamente desde la API.',
        '#7A8AA0',
        {
          nodeType: 'Fin',
          actions: 'Readonly diagram',
          observations: 'Cierre visual del grafo generado.',
        },
      ),
    },
  ]

  const edges: Edge[] = [
    {
      id: `e-${workflow.id}-start-module`,
      source: `wf-${workflow.id}-start`,
      target: `wf-${workflow.id}-module`,
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: `e-${workflow.id}-start-status`,
      source: `wf-${workflow.id}-start`,
      target: `wf-${workflow.id}-status`,
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: `e-${workflow.id}-module-audit`,
      source: `wf-${workflow.id}-module`,
      target: `wf-${workflow.id}-audit`,
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: `e-${workflow.id}-status-audit`,
      source: `wf-${workflow.id}-status`,
      target: `wf-${workflow.id}-audit`,
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: `e-${workflow.id}-audit-output`,
      source: `wf-${workflow.id}-audit`,
      target: `wf-${workflow.id}-output`,
      markerEnd: { type: MarkerType.ArrowClosed },
    },
  ]

  return { nodes, edges }
}

type AutoSaveStatus = 'idle' | 'saving' | 'saved' | 'error'

function DesignerCanvas() {
  const reactFlowRef = useRef<ReactFlowInstance | null>(null)

  const nodes = useDesignerStore((state) => state.nodes)
  const edges = useDesignerStore((state) => state.edges)
  const onNodesChange = useDesignerStore((state) => state.onNodesChange)
  const onEdgesChange = useDesignerStore((state) => state.onEdgesChange)
  const onConnect = useDesignerStore((state) => state.onConnect)
  const selectNode = useDesignerStore((state) => state.selectNode)
  const selectEdge = useDesignerStore((state) => state.selectEdge)
  const clearSelection = useDesignerStore((state) => state.clearSelection)
  const addNode = useDesignerStore((state) => state.addNode)
  const undo = useDesignerStore((state) => state.undo)
  const redo = useDesignerStore((state) => state.redo)
  const autoLayout = useDesignerStore((state) => state.autoLayout)
  const deleteSelectedElement = useDesignerStore((state) => state.deleteSelectedElement)
  const duplicateSelectedNode = useDesignerStore((state) => state.duplicateSelectedNode)

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const nodeType = event.dataTransfer.getData('application/reactflow')
      if (!nodeType || !reactFlowRef.current) {
        return
      }

      const position = reactFlowRef.current.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })

      addNode(nodeType, position)
    },
    [addNode],
  )

  const handleConnect = useCallback(
    (connection: Connection) => {
      onConnect(connection)
    },
    [onConnect],
  )

  const handleEdgeClick = useCallback<EdgeMouseHandler>(
    (_, edge) => {
      selectEdge(edge.id)
    },
    [selectEdge],
  )

  const autoFit = () => {
    reactFlowRef.current?.fitView({ duration: 500, padding: 0.18 })
  }

  return (
    <Stack spacing={2} sx={{ height: '100%' }}>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        <Button startIcon={<UndoIcon />} onClick={undo} variant="outlined">
          Undo
        </Button>
        <Button startIcon={<RedoIcon />} onClick={redo} variant="outlined">
          Redo
        </Button>
        <Button startIcon={<DuplicateIcon />} onClick={duplicateSelectedNode} variant="outlined">
          Duplicar
        </Button>
        <Button startIcon={<DeleteIcon />} onClick={deleteSelectedElement} color="error" variant="outlined">
          Eliminar
        </Button>
        <Button startIcon={<AutoOrganizeIcon />} onClick={autoLayout} variant="outlined">
          Auto Organizar
        </Button>
        <Button startIcon={<AutoFitIcon />} onClick={autoFit} variant="contained">
          AutoFit
        </Button>
      </Stack>

      <Card sx={{ flex: 1, minHeight: 620 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={handleConnect}
          onNodeClick={(_, node) => selectNode(node.id)}
          onEdgeClick={handleEdgeClick}
          onPaneClick={clearSelection}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodesDraggable
          nodesConnectable
          elementsSelectable
          panOnDrag
          zoomOnScroll
          zoomOnPinch
          snapToGrid
          snapGrid={[16, 16]}
          fitView
          onInit={(instance) => {
            reactFlowRef.current = instance
            window.setTimeout(() => {
              instance.fitView({ duration: 500, padding: 0.18 })
            }, 0)
          }}
        >
          <MiniMap />
          <Controls />
          <Background gap={16} size={1} />
        </ReactFlow>
      </Card>
    </Stack>
  )
}

/**
 * Superficie principal de diseño con React Flow y paneles de edición.
 */
export function WorkflowDesignerPage() {
  const [searchParams] = useSearchParams()
  const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>('idle')
  const [saveError, setSaveError] = useState<string | null>(null)
  const workflowIdParam = searchParams.get('workflowId')
  const workflowId = useMemo(() => {
    const numeric = workflowIdParam?.match(/\d+/)?.[0]
    return numeric ? Number(numeric) : null
  }, [workflowIdParam])

  const hydrate = useDesignerStore((state) => state.hydrate)
  const nodes = useDesignerStore((state) => state.nodes)
  const edges = useDesignerStore((state) => state.edges)
  const snapshot = useMemo(() => ({ nodes, edges }), [nodes, edges])
  const debouncedSnapshot = useDebounce(snapshot, 500)
  const initializedRef = useRef(false)
  const skipNextAutosaveRef = useRef(true)
  const lastPersistedRef = useRef('')

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['workflow-designer-detail', workflowId],
    queryFn: () => workflowService.getWorkflowById(workflowId as number),
    enabled: workflowId !== null,
  })

  useEffect(() => {
    if (workflowId === null) {
      hydrate({ nodes: [], edges: [] })
      initializedRef.current = true
      skipNextAutosaveRef.current = true
      lastPersistedRef.current = JSON.stringify({ nodes: [], edges: [] })
      setAutoSaveStatus('idle')
      return
    }

    if (!data) {
      return
    }

    let disposed = false

    const loadDraft = async () => {
      const draft = await workflowService.getDesignerDraft(workflowId)
      if (disposed) {
        return
      }

      const nextSnapshot = draft?.snapshot ?? buildDiagramFromWorkflow(data)
      hydrate(nextSnapshot)
      initializedRef.current = true
      skipNextAutosaveRef.current = true
      lastPersistedRef.current = JSON.stringify(nextSnapshot)
      setAutoSaveStatus(draft ? 'saved' : 'idle')
      setSaveError(null)
    }

    void loadDraft()

    return () => {
      disposed = true
    }
  }, [data, hydrate, workflowId])

  const serializedSnapshot = useMemo(() => JSON.stringify(snapshot), [snapshot])
  const debouncedSerializedSnapshot = useMemo(() => JSON.stringify(debouncedSnapshot), [debouncedSnapshot])

  useEffect(() => {
    if (!initializedRef.current || workflowId === null || skipNextAutosaveRef.current) {
      return
    }

    if (serializedSnapshot !== lastPersistedRef.current) {
      setAutoSaveStatus('saving')
      setSaveError(null)
    }
  }, [serializedSnapshot, workflowId])

  useEffect(() => {
    if (!initializedRef.current || workflowId === null) {
      return
    }

    if (skipNextAutosaveRef.current) {
      skipNextAutosaveRef.current = false
      return
    }

    if (debouncedSerializedSnapshot === lastPersistedRef.current) {
      return
    }

    let disposed = false

    const persist = async () => {
      try {
        await workflowService.saveDesigner({
          workflowId,
          snapshot: debouncedSnapshot,
        })

        if (disposed) {
          return
        }

        lastPersistedRef.current = debouncedSerializedSnapshot
        setAutoSaveStatus('saved')
      } catch (persistError) {
        if (disposed) {
          return
        }

        setAutoSaveStatus('error')
        setSaveError(
          persistError instanceof Error ? persistError.message : 'No fue posible guardar el borrador.',
        )
      }
    }

    void persist()

    return () => {
      disposed = true
    }
  }, [debouncedSerializedSnapshot, debouncedSnapshot, workflowId])

  const autoSaveBadge =
    autoSaveStatus === 'saving'
      ? 'Guardando...'
      : autoSaveStatus === 'saved'
        ? 'Guardado.'
        : autoSaveStatus === 'error'
          ? 'Error.'
          : 'Edición local'

  return (
    <Stack spacing={2} sx={{ height: 'calc(100vh - 150px)' }}>
      <PageHeader
        title="Workflow Designer"
        description="Diagrama generado automáticamente a partir del detalle del workflow obtenido desde la API."
        badge={autoSaveBadge}
      />

      <Grid container spacing={2} sx={{ flex: 1, minHeight: 0 }}>
        <Grid item xs={12} lg={3} xl={2.5} sx={{ minHeight: 500 }}>
          <Stack spacing={2} sx={{ height: '100%' }}>
            <Card>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <InfoIcon color="primary" />
                    <Typography variant="subtitle1">Workflow Source</Typography>
                  </Stack>

                  {!workflowId ? (
                    <Alert severity="info">
                      Abre esta vista desde Workflow Explorer para enviar un workflowId válido.
                    </Alert>
                  ) : isLoading ? (
                    <Typography variant="body2" color="text.secondary">
                      Cargando workflow {workflowId}...
                    </Typography>
                  ) : isError ? (
                    <Alert severity="error">
                      No fue posible cargar el workflow solicitado.
                      {error instanceof Error ? ` ${error.message}` : ''}
                    </Alert>
                  ) : data ? (
                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <TreeIcon fontSize="small" color="info" />
                        <Typography variant="body2">Workflow {data.id}</Typography>
                      </Stack>
                      <Typography variant="h6">{data.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {data.description || 'Sin descripción registrada.'}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CheckIcon fontSize="small" color={data.isActive ? 'success' : 'warning'} />
                        <Typography variant="body2">
                          {data.isActive ? 'Publicado' : 'Borrador'}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <ScheduleIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          {data.modifiedAt ?? data.createdAt}
                        </Typography>
                      </Stack>
                      {autoSaveStatus === 'error' && saveError ? (
                        <Alert severity="error">{saveError}</Alert>
                      ) : (
                        <Alert severity="info">
                          El diseñador persiste cambios en borrador local mientras la API no soporte edición.
                        </Alert>
                      )}
                    </Stack>
                  ) : null}
                </Stack>
              </CardContent>
            </Card>

            <NodePalette />
          </Stack>
        </Grid>

        <Grid item xs={12} lg={6} xl={7} sx={{ minHeight: 500 }}>
          <ReactFlowProvider>
            <DesignerCanvas />
          </ReactFlowProvider>
        </Grid>

        <Grid item xs={12} lg={3} xl={2.5} sx={{ minHeight: 500 }}>
          <PropertiesPanel />
        </Grid>
      </Grid>
    </Stack>
  )
}
