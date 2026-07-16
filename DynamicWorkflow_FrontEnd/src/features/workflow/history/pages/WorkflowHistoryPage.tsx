import { useQuery } from '@tanstack/react-query'
import {
  alpha,
  Avatar,
  Box,
  Chip,
  Divider,
  Stack,
  Typography,
  useTheme,
} from '@mui/material'
import Timeline from '@mui/lab/Timeline'
import TimelineConnector from '@mui/lab/TimelineConnector'
import TimelineContent from '@mui/lab/TimelineContent'
import TimelineDot from '@mui/lab/TimelineDot'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined'
import ModeCommentOutlinedIcon from '@mui/icons-material/ModeCommentOutlined'
import { PageHeader } from '../../../../components/common/PageHeader'
import { resolveMuiIcon } from '../../../../shared/services/resolveMuiIcon'
import { workflowService } from '../../../../shared/services/workflow/workflowService'
import { formatDate, formatTime } from '../../../../shared/utils/dateTime'

const PersonIcon = resolveMuiIcon(PersonOutlineOutlinedIcon)
const TimelineIcon = resolveMuiIcon(TimelineOutlinedIcon)
const CommentIcon = resolveMuiIcon(ModeCommentOutlinedIcon)

const getEventColor = (value: string) => {
  const normalized = value.toLowerCase()

  if (normalized.includes('error') || normalized.includes('fail') || normalized.includes('rechaz')) {
    return 'error'
  }

  if (normalized.includes('approved') || normalized.includes('completed') || normalized.includes('done')) {
    return 'success'
  }

  if (normalized.includes('pending') || normalized.includes('progress') || normalized.includes('review')) {
    return 'warning'
  }

  return 'info'
}

/**
 * Línea de tiempo de historial con auditoría, comentarios y duración.
 */
export function WorkflowHistoryPage() {
  const theme = useTheme()
  const { data = [] } = useQuery({
    queryKey: ['workflow-history'],
    queryFn: workflowService.getWorkflowHistory,
  })

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Workflow History"
        description="Trazabilidad completa de ejecuciones, auditoría y colaboración."
      />

      <Timeline position="alternate" sx={{ m: 0, p: 0 }}>
        {data.map((event, index) => {
          const color = getEventColor(event.action)

          return (
            <TimelineItem key={event.id}>
              <TimelineOppositeContent sx={{ flex: 0.28, py: 2.5 }} color="text.secondary">
                <Typography variant="body2" fontWeight={600}>
                  {formatDate(event.createdAt)}
                </Typography>
                <Typography variant="caption">
                  {formatTime(event.createdAt)}
                </Typography>
              </TimelineOppositeContent>

              <TimelineSeparator>
                <TimelineDot color={color} variant="outlined" sx={{ boxShadow: `0 0 0 6px ${alpha(theme.palette[color].main, 0.12)}` }}>
                  <TimelineIcon fontSize="small" />
                </TimelineDot>
                {index < data.length - 1 ? <TimelineConnector /> : null}
              </TimelineSeparator>

              <TimelineContent sx={{ py: 0.5, px: 2 }}>
                <Box
                  sx={{
                    p: 2.25,
                    borderRadius: 3,
                    border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
                    background: `linear-gradient(180deg, ${alpha(theme.palette.background.paper, 0.98)}, ${alpha(theme.palette.primary.main, 0.05)})`,
                    boxShadow: `0 16px 34px ${alpha(theme.palette.common.black, 0.18)}`,
                  }}
                >
                  <Stack spacing={1.5}>
                    <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={1.5}>
                      <Stack spacing={0.75}>
                        <Typography variant="h6">{event.node}</Typography>
                        <Stack direction="row" spacing={1} alignItems="center" useFlexGap flexWrap="wrap">
                          <Chip size="small" label={event.action} color={color} variant="outlined" />
                          <Chip size="small" label={`Duración ${event.durationMinutes} min`} variant="outlined" />
                        </Stack>
                      </Stack>
                      <Chip size="small" label={event.id} variant="outlined" />
                    </Stack>

                    <Divider />

                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                      <Stack direction="row" spacing={1.25} alignItems="flex-start" sx={{ flex: 1 }}>
                        <Avatar sx={{ width: 34, height: 34, bgcolor: alpha(theme.palette.info.main, 0.14), color: 'info.main' }}>
                          <PersonIcon fontSize="small" />
                        </Avatar>
                        <Stack spacing={0.2}>
                          <Typography variant="caption" color="text.secondary">
                            Usuario
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {event.user}
                          </Typography>
                        </Stack>
                      </Stack>

                      <Stack direction="row" spacing={1.25} alignItems="flex-start" sx={{ flex: 2 }}>
                        <Avatar sx={{ width: 34, height: 34, bgcolor: alpha(theme.palette.secondary.main, 0.14), color: 'secondary.main' }}>
                          <CommentIcon fontSize="small" />
                        </Avatar>
                        <Stack spacing={0.2}>
                          <Typography variant="caption" color="text.secondary">
                            Comentarios
                          </Typography>
                          <Typography variant="body2">{event.comment}</Typography>
                        </Stack>
                      </Stack>
                    </Stack>

                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        Tipo de evento: {event.type}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Registro operativo del motor
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </TimelineContent>
            </TimelineItem>
          )
        })}
      </Timeline>
    </Stack>
  )
}
