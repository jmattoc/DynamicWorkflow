import { alpha, Avatar, Box, Card, CardContent, Chip, Divider, Stack, Typography, useTheme } from '@mui/material'
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined'
import StopOutlinedIcon from '@mui/icons-material/StopOutlined'
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined'
import CallSplitOutlinedIcon from '@mui/icons-material/CallSplitOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import WebhookOutlinedIcon from '@mui/icons-material/WebhookOutlined'
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined'
import ApiOutlinedIcon from '@mui/icons-material/ApiOutlined'
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined'
import TerminalOutlinedIcon from '@mui/icons-material/TerminalOutlined'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined'
import { resolveMuiIcon } from '../../../../shared/services/resolveMuiIcon'

const PlayArrowIcon = resolveMuiIcon(PlayArrowOutlinedIcon)
const StopIcon = resolveMuiIcon(StopOutlinedIcon)
const TaskIcon = resolveMuiIcon(TaskOutlinedIcon)
const CallSplitIcon = resolveMuiIcon(CallSplitOutlinedIcon)
const AccountTreeIcon = resolveMuiIcon(AccountTreeOutlinedIcon)
const EmailIcon = resolveMuiIcon(EmailOutlinedIcon)
const WebhookIcon = resolveMuiIcon(WebhookOutlinedIcon)
const StorageIcon = resolveMuiIcon(StorageOutlinedIcon)
const ApiIcon = resolveMuiIcon(ApiOutlinedIcon)
const TimerIcon = resolveMuiIcon(TimerOutlinedIcon)
const TerminalIcon = resolveMuiIcon(TerminalOutlinedIcon)
const AutoAwesomeIcon = resolveMuiIcon(AutoAwesomeOutlinedIcon)

interface PaletteItem {
  label: string
  hint: string
  icon: typeof PlayArrowIcon
}

interface PaletteCategory {
  title: string
  description: string
  items: PaletteItem[]
}

const paletteCategories: PaletteCategory[] = [
  {
    title: 'Proceso',
    description: 'Componentes base para el flujo principal.',
    items: [
      { label: 'Inicio', hint: 'Punto de entrada', icon: PlayArrowIcon },
      { label: 'Fin', hint: 'Punto de cierre', icon: StopIcon },
      { label: 'Actividad', hint: 'Tarea operativa', icon: TaskIcon },
      { label: 'Decision', hint: 'Rama condicional', icon: CallSplitIcon },
      { label: 'Subproceso', hint: 'Proceso encapsulado', icon: AccountTreeIcon },
    ],
  },
  {
    title: 'Integracion',
    description: 'Conectores hacia servicios y sistemas externos.',
    items: [
      { label: 'Correo', hint: 'Envio de mail', icon: EmailIcon },
      { label: 'Webhook', hint: 'Llamada saliente', icon: WebhookIcon },
      { label: 'SQL', hint: 'Operacion de base de datos', icon: StorageIcon },
      { label: 'API REST', hint: 'Consumo de servicio', icon: ApiIcon },
    ],
  },
  {
    title: 'Automatizacion',
    description: 'Acciones programadas o inteligentes.',
    items: [
      { label: 'Timer', hint: 'Espera o temporizador', icon: TimerIcon },
      { label: 'Script', hint: 'Logica personalizada', icon: TerminalIcon },
      { label: 'IA', hint: 'Automatizacion asistida', icon: AutoAwesomeIcon },
    ],
  },
]

/**
 * Catálogo de nodos drag-and-drop para el diseñador.
 */
export function NodePalette() {
  const theme = useTheme()

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack spacing={2}>
          <Box>
            <Typography variant="subtitle1" mb={0.5}>
              Bizagi Palette
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Arrastra componentes al canvas para construir el workflow.
            </Typography>
          </Box>

          {paletteCategories.map((category, categoryIndex) => (
            <Stack key={category.title} spacing={1.2}>
              {categoryIndex > 0 ? <Divider /> : null}

              <Box>
                <Stack direction="row" spacing={1} alignItems="center" mb={0.35}>
                  <Typography variant="subtitle2">{category.title}</Typography>
                  <Chip size="small" label={category.items.length} variant="outlined" />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  {category.description}
                </Typography>
              </Box>

              <Stack spacing={1}>
                {category.items.map((item) => {
                  const Icon = item.icon

                  return (
                    <Box
                      key={item.label}
                      draggable
                      onDragStart={(event) => {
                        event.dataTransfer.setData('application/reactflow', item.label)
                        event.dataTransfer.effectAllowed = 'move'
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.2,
                        p: 1.15,
                        borderRadius: 2.5,
                        cursor: 'grab',
                        border: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                        backgroundColor: alpha(theme.palette.background.paper, 0.52),
                        transition: 'transform 160ms ease, border-color 160ms ease, background-color 160ms ease',
                        '&:hover': {
                          transform: 'translateX(2px)',
                          borderColor: alpha(theme.palette.primary.main, 0.35),
                          backgroundColor: alpha(theme.palette.primary.main, 0.08),
                        },
                      }}
                    >
                      <Avatar
                        variant="rounded"
                        sx={{
                          width: 34,
                          height: 34,
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          color: 'primary.main',
                        }}
                      >
                        <Icon fontSize="small" />
                      </Avatar>

                      <Stack spacing={0.1} sx={{ minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={600}>
                          {item.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.hint}
                        </Typography>
                      </Stack>
                    </Box>
                  )
                })}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}
