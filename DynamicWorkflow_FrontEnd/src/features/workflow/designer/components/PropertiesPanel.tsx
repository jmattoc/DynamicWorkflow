import { useEffect } from 'react'
import { Box, Card, CardContent, InputAdornment, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { useDesignerStore, type DesignerNodeData } from '../store/designerStore'
import { useDebounce } from '../../../../shared/hooks/useDebounce'

interface PropertiesPanelProps {
  readOnly?: boolean
}

const notAvailableLabel = 'No disponible'

const getDisplayValue = (value: number | string | null | undefined) => {
  if (typeof value === 'number') {
    return Number.isNaN(value) ? notAvailableLabel : String(value)
  }

  if (!value || value.trim() === '' || value.trim() === '-') {
    return notAvailableLabel
  }

  return value
}

const isValidColor = (value: string | null | undefined) =>
  Boolean(value && value.trim() !== '' && value.trim() !== '-' && value !== notAvailableLabel)

const nodeTypeOptions = [
  'Inicio',
  'Fin',
  'Actividad',
  'Decision',
  'Subproceso',
  'Correo',
  'Webhook',
  'SQL',
  'API REST',
  'Timer',
  'Script',
  'IA',
]

interface ReadOnlyFieldProps {
  label: string
  value: number | string | null | undefined
  multiline?: boolean
  colorPreview?: boolean
}

function ReadOnlyField({ label, value, multiline = false, colorPreview = false }: ReadOnlyFieldProps) {
  const displayValue = getDisplayValue(value)

  return (
    <TextField
      label={label}
      size="small"
      multiline={multiline}
      minRows={multiline ? 2 : undefined}
      value={displayValue}
      InputProps={{
        readOnly: true,
        startAdornment:
          colorPreview && typeof value === 'string' && isValidColor(value) ? (
            <InputAdornment position="start">
              <Box
                sx={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: value,
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              />
            </InputAdornment>
          ) : undefined,
      }}
      fullWidth
    />
  )
}

/**
 * Inspector lateral de propiedades del nodo seleccionado.
 */
export function PropertiesPanel({ readOnly = false }: PropertiesPanelProps) {
  const selectedNodeId = useDesignerStore((state) => state.selectedNodeId)
  const selectedNode = useDesignerStore((state) =>
    state.nodes.find((node) => node.id === state.selectedNodeId),
  )
  const updateSelectedNode = useDesignerStore((state) => state.updateSelectedNode)

  const { register, watch, reset } = useForm<DesignerNodeData>({
    defaultValues: selectedNode?.data,
  })

  useEffect(() => {
    reset(selectedNode?.data)
  }, [reset, selectedNode?.data])

  const values = watch()
  const debouncedValues = useDebounce(values, 250)

  useEffect(() => {
    if (!readOnly && selectedNodeId && debouncedValues) {
      updateSelectedNode(debouncedValues)
    }
  }, [debouncedValues, readOnly, selectedNodeId, updateSelectedNode])

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" mb={2}>
          Properties
        </Typography>

        {!selectedNode ? (
          <Typography variant="body2" color="text.secondary">
            Selecciona un nodo para inspeccionar sus propiedades.
          </Typography>
        ) : readOnly ? (
          <Stack spacing={1.25}>
            <ReadOnlyField label="Nombre" value={selectedNode.data.label} />
            <ReadOnlyField label="Descripción" value={selectedNode.data.description} multiline />
            <ReadOnlyField label="Tipo" value={selectedNode.data.nodeType} />
            <ReadOnlyField label="Color" value={selectedNode.data.color} colorPreview />
            <ReadOnlyField label="Icono" value={selectedNode.data.icon} />
            <ReadOnlyField label="Roles" value={selectedNode.data.roles} multiline />
            <ReadOnlyField label="Variables" value={selectedNode.data.variables} multiline />
            <ReadOnlyField label="Condiciones" value={selectedNode.data.conditions} multiline />
            <ReadOnlyField label="Acciones" value={selectedNode.data.actions} multiline />
            <ReadOnlyField label="SLA" value={selectedNode.data.sla} />
            <ReadOnlyField label="Timeout" value={selectedNode.data.timeout} />
            <ReadOnlyField label="Observaciones" value={selectedNode.data.observations} multiline />
          </Stack>
        ) : (
          <Stack spacing={1.25}>
            <TextField label="Nombre" size="small" InputProps={{ readOnly }} {...register('label')} />
            <TextField label="Descripción" size="small" multiline minRows={2} InputProps={{ readOnly }} {...register('description')} />
            <TextField label="Tipo" size="small" select InputProps={{ readOnly }} {...register('nodeType')}>
              {nodeTypeOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <TextField label="Color" size="small" InputProps={{ readOnly }} {...register('color')} />
            <TextField label="Icono" size="small" InputProps={{ readOnly }} {...register('icon')} />
            <TextField label="Roles" size="small" InputProps={{ readOnly }} {...register('roles')} />
            <TextField label="Variables" size="small" multiline minRows={2} InputProps={{ readOnly }} {...register('variables')} />
            <TextField label="Condiciones" size="small" multiline minRows={2} InputProps={{ readOnly }} {...register('conditions')} />
            <TextField label="Acciones" size="small" multiline minRows={2} InputProps={{ readOnly }} {...register('actions')} />
            <TextField label="Timeout (min)" size="small" type="number" InputProps={{ readOnly }} {...register('timeout', { valueAsNumber: true })} />
            <TextField label="SLA (min)" size="small" type="number" InputProps={{ readOnly }} {...register('sla', { valueAsNumber: true })} />
            <TextField label="Observaciones" size="small" multiline minRows={3} InputProps={{ readOnly }} {...register('observations')} />
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}
