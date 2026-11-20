import CopyCell from '@/components/common/CopyCell'
import StatusBadge from '@/components/common/StatusBadge'
import type { gridFeatures } from '@/lib/grid'
import type { DtinItem } from '@/types/dtin'
import { createColumnHelper } from '@tanstack/react-table'
import { DTIN_STATUS } from './status'
import { CountryFlag } from '@/components/common/CountryFlag'
import { formatDateTime } from '@/lib/format'

const col = createColumnHelper<typeof gridFeatures, DtinItem>()

export const dtinColumns = col.columns([
  col.accessor('ganNo', {
    header: '주문번호',
    cell: (info) => <CopyCell value={info.getValue()} label="주문번호" />,
  }),
  col.accessor('dataId', {
    header: '접수번호',
    cell: (info) => <CopyCell value={info.getValue()} label="접수번호" />,
  }),
  col.accessor('status', {
    header: '입고상태',
    cell: (info) => {
      const s = DTIN_STATUS[info.getValue()]
      return <StatusBadge label={s.label} tone={s.tone} />
    },
  }),
  col.accessor('cntyCd', {
    header: '국가',
    cell: (info) => {
      const c = info.getValue()
      return c ? <CountryFlag code={c} /> : '-'
    },
  }),
  col.accessor('wmsLinkName', {
    header: 'WMS LINK',
  }),
  col.accessor('reqDt', {
    header: '입고 접수일',
    cell: (info) => formatDateTime(info.getValue()),
  }),
  col.accessor('arvDt', {
    header: '창고 도착일',
    cell: (info) => formatDateTime(info.getValue()),
  }),
  col.accessor('dataRegDt', {
    header: '입고 완료일',
    cell: (info) => formatDateTime(info.getValue()),
  }),
])
