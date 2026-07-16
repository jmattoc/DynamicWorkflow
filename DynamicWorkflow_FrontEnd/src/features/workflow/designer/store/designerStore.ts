import { create } from 'zustand'
import dagre from 'dagre'
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Position,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  type XYPosition,
} from 'reactflow'

export interface DesignerNodeData {
  label: string
  description: string
  nodeType: string
  color: string
  icon: string
  roles: string
  conditions: string
  actions: string
  variables: string
  timeout: number
  sla: number
  observations: string
  manualPosition?: boolean
}

const getReactFlowNodeType = (nodeType: string) => {
  const normalizedType = nodeType.trim().toLowerCase()

  if (normalizedType === 'inicio') {
    return 'input'
  }

  if (normalizedType === 'fin') {
    return 'output'
  }

  return 'default'
}

const nodeWidth = 240
const nodeHeight = 92

const getDagreLayout = (nodes: Node<DesignerNodeData>[], edges: Edge[]) => {
  const graph = new dagre.graphlib.Graph()

  graph.setGraph({
    rankdir: 'LR',
    nodesep: 70,
    ranksep: 120,
    marginx: 30,
    marginy: 30,
    acyclicer: 'greedy',
    ranker: 'network-simplex',
  })
  graph.setDefaultEdgeLabel(() => ({}))

  nodes.forEach((node) => {
    graph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  })

  edges.forEach((edge) => {
    graph.setEdge(edge.source, edge.target)
  })

  dagre.layout(graph)

  return nodes.map((node) => {
    if (node.data.manualPosition) {
      return node
    }

    const position = graph.node(node.id)
    return {
      ...node,
      position: {
        x: position.x - nodeWidth / 2,
        y: position.y - nodeHeight / 2,
      },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
    }
  })
}

interface DesignerSnapshot {
  nodes: Node<DesignerNodeData>[]
  edges: Edge[]
}

interface DesignerState {
  nodes: Node<DesignerNodeData>[]
  edges: Edge[]
  selectedNodeId: string | null
  selectedEdgeId: string | null
  clipboard: Node<DesignerNodeData> | null
  history: DesignerSnapshot[]
  future: DesignerSnapshot[]
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  selectNode: (nodeId: string | null) => void
  selectEdge: (edgeId: string | null) => void
  clearSelection: () => void
  addNode: (nodeType: string, position: XYPosition) => void
  updateSelectedNode: (patch: Partial<DesignerNodeData>) => void
  deleteSelectedElement: () => void
  duplicateSelectedNode: () => void
  copySelectedNode: () => void
  pasteNode: () => void
  undo: () => void
  redo: () => void
  autoLayout: () => void
  serialize: () => DesignerSnapshot
  hydrate: (snapshot: DesignerSnapshot) => void
}

const defaultNodeData = (nodeType: string): DesignerNodeData => ({
  label: nodeType,
  description: '',
  nodeType,
  color: '#2D8CFF',
  icon: 'hub',
  roles: 'Supervisor',
  conditions: '',
  actions: '',
  variables: '',
  timeout: 30,
  sla: 120,
  observations: '',
})

const initialState: DesignerSnapshot = {
  nodes: [],
  edges: [],
}

const cloneSnapshot = (snapshot: DesignerSnapshot): DesignerSnapshot => ({
  nodes: structuredClone(snapshot.nodes),
  edges: structuredClone(snapshot.edges),
})

const pushHistory = (state: DesignerState): Pick<DesignerState, 'history' | 'future'> => ({
  history: [...state.history, cloneSnapshot({ nodes: state.nodes, edges: state.edges })],
  future: [],
})

/**
 * Store del diseñador con edición, historial y portapapeles de nodos.
 */
export const useDesignerStore = create<DesignerState>((set, get) => ({
  ...initialState,
  selectedNodeId: null,
  selectedEdgeId: null,
  clipboard: null,
  history: [],
  future: [],

  onNodesChange: (changes) => {
    set((state) => ({
      ...pushHistory(state),
      nodes: applyNodeChanges(changes, state.nodes).map((node) => ({
        ...node,
        data: {
          ...node.data,
          manualPosition:
            node.data.manualPosition ||
            changes.some((change) => change.type === 'position' && change.id === node.id),
        },
      })),
    }))
  },

  onEdgesChange: (changes) => {
    set((state) => ({
      ...pushHistory(state),
      edges: applyEdgeChanges(changes, state.edges),
    }))
  },

  onConnect: (connection) => {
    set((state) => ({
      ...pushHistory(state),
      edges: addEdge(
        {
          ...connection,
          animated: false,
        },
        state.edges,
      ),
    }))
  },

  selectNode: (nodeId) => {
    set({ selectedNodeId: nodeId, selectedEdgeId: null })
  },

  selectEdge: (edgeId) => {
    set({ selectedEdgeId: edgeId, selectedNodeId: null })
  },

  clearSelection: () => {
    set({ selectedNodeId: null, selectedEdgeId: null })
  },

  addNode: (nodeType, position) => {
    set((state) => {
      const id = `${nodeType.toLowerCase()}-${Date.now()}`
      const normalizedType = nodeType.toLowerCase()
      return {
        ...pushHistory(state),
        nodes: [
          ...state.nodes,
          {
            id,
            type: normalizedType === 'inicio' ? 'input' : normalizedType === 'fin' ? 'output' : 'default',
            position,
            data: {
              ...defaultNodeData(nodeType),
              manualPosition: true,
            },
            targetPosition: Position.Left,
            sourcePosition: Position.Right,
          },
        ],
        selectedNodeId: id,
        selectedEdgeId: null,
      }
    })
  },

  updateSelectedNode: (patch) => {
    set((state) => {
      if (!state.selectedNodeId) {
        return state
      }

      return {
        nodes: state.nodes.map((node) =>
          node.id === state.selectedNodeId
            ? {
                ...node,
                type: getReactFlowNodeType(patch.nodeType ?? node.data.nodeType),
                data: { ...node.data, ...patch },
              }
            : node,
        ),
      }
    })
  },

  deleteSelectedElement: () => {
    set((state) => {
      if (state.selectedNodeId) {
        return {
          ...pushHistory(state),
          nodes: state.nodes.filter((node) => node.id !== state.selectedNodeId),
          edges: state.edges.filter(
            (edge) => edge.source !== state.selectedNodeId && edge.target !== state.selectedNodeId,
          ),
          selectedNodeId: null,
          selectedEdgeId: null,
        }
      }

      if (state.selectedEdgeId) {
        return {
          ...pushHistory(state),
          edges: state.edges.filter((edge) => edge.id !== state.selectedEdgeId),
          selectedEdgeId: null,
        }
      }

      return state
    })
  },

  duplicateSelectedNode: () => {
    set((state) => {
      const selected = state.nodes.find((node) => node.id === state.selectedNodeId)
      if (!selected) {
        return state
      }

      const duplicateId = `${selected.id}-copy-${Date.now()}`
      return {
        ...pushHistory(state),
        nodes: [
          ...state.nodes,
          {
            ...selected,
            id: duplicateId,
            position: {
              x: selected.position.x + 50,
              y: selected.position.y + 50,
            },
          },
        ],
        selectedNodeId: duplicateId,
      }
    })
  },

  copySelectedNode: () => {
    set((state) => ({
      clipboard: state.nodes.find((node) => node.id === state.selectedNodeId) ?? null,
    }))
  },

  pasteNode: () => {
    set((state) => {
      if (!state.clipboard) {
        return state
      }

      const id = `${state.clipboard.id}-paste-${Date.now()}`
      return {
        ...pushHistory(state),
        nodes: [
          ...state.nodes,
          {
            ...state.clipboard,
            id,
            position: {
              x: state.clipboard.position.x + 60,
              y: state.clipboard.position.y + 60,
            },
          },
        ],
        selectedNodeId: id,
      }
    })
  },

  undo: () => {
    set((state) => {
      const previous = state.history.at(-1)
      if (!previous) {
        return state
      }

      return {
        nodes: previous.nodes,
        edges: previous.edges,
        history: state.history.slice(0, -1),
        future: [
          cloneSnapshot({ nodes: state.nodes, edges: state.edges }),
          ...state.future,
        ],
        selectedNodeId: null,
        selectedEdgeId: null,
      }
    })
  },

  redo: () => {
    set((state) => {
      const next = state.future[0]
      if (!next) {
        return state
      }

      return {
        nodes: next.nodes,
        edges: next.edges,
        history: [...state.history, cloneSnapshot({ nodes: state.nodes, edges: state.edges })],
        future: state.future.slice(1),
        selectedNodeId: null,
        selectedEdgeId: null,
      }
    })
  },

  autoLayout: () => {
    set((state) => {
      if (!state.nodes.length) {
        return state
      }

      return {
        ...pushHistory(state),
        nodes: getDagreLayout(state.nodes, state.edges),
      }
    })
  },

  serialize: () => ({
    nodes: get().nodes,
    edges: get().edges,
  }),

  hydrate: (snapshot) => {
    set({
      nodes: snapshot.nodes,
      edges: snapshot.edges,
      history: [],
      future: [],
      selectedNodeId: null,
      selectedEdgeId: null,
    })
  },
}))
