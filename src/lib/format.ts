import { format } from 'date-fns'

export function formatDate(ms?: number | null) {
  return ms ? format(ms, 'yyyy-MM-dd') : '-'
}

export function formatDateTime(ms?: number | null) {
  return ms ? format(ms, 'yyyy-MM-dd HH:mm') : '-'
}
