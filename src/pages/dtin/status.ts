import type { StatusTone } from '@/components/common/StatusBadge'
import type { DtinStatus } from '@/types/dtin'

export const DTIN_STATUS: Record<DtinStatus, { label: string; tone: StatusTone }> = {
  PLAN: { label: '예정', tone: 'violet' },
  STANDBY: { label: '대기', tone: 'amber' },
  WORK: { label: '작업중', tone: 'blue' },
  COMPLETED: { label: '입고완료', tone: 'green' },
  CANCELED: { label: '취소', tone: 'rose' },
  UNKNOW: { label: '알 수 없음', tone: 'rose' },
}
