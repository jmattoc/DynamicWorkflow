import dayjs from 'dayjs'

/**
 * Formatea fecha y hora para tablas y vistas operativas.
 */
export function formatDateTime(value: string | null | undefined, pattern = 'DD/MM/YYYY HH:mm') {
  if (!value) {
    return 'No disponible'
  }

  return dayjs(value).format(pattern)
}

/**
 * Formatea únicamente la fecha.
 */
export function formatDate(value: string | null | undefined, pattern = 'DD/MM/YYYY') {
  if (!value) {
    return 'No disponible'
  }

  return dayjs(value).format(pattern)
}

/**
 * Formatea únicamente la hora.
 */
export function formatTime(value: string | null | undefined, pattern = 'HH:mm:ss') {
  if (!value) {
    return 'No disponible'
  }

  return dayjs(value).format(pattern)
}
