import { flexRender, useTable, type ColumnDef, type RowData } from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { gridFeatures } from '@/lib/grid'
import { Button } from '../ui/button'
import { ArrowLeftRight, Columns, SlidersHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from 'cn'

// const features = tableFeatures({})

type Props<TData extends RowData> = {
  data: TData[]
  columns: ColumnDef<typeof gridFeatures, TData, unknown>[]
  onRowClick?: (row: TData) => void

  fullSearch?: boolean
  onFullSearchChange?: (value: boolean) => void
}

export default function DataGrid<TData extends RowData>({
  data,
  columns,
  onRowClick,
  fullSearch,
  onFullSearchChange,
}: Props<TData>) {
  const table = useTable({ features: gridFeatures, columns, data })

  return (
    <div className="mt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">총</span>
          <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-700 tabular-nums ring-1 ring-indigo-600/15 ring-inset">
            {data.length}건
          </span>
          {/* {isFiltered && (
                    <span className="text-xs text-slate-400">
                        (필터 적용됨 · 전체 111건 중)
                    </span>
                    )} */}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('열 너비가 기본값으로 초기화되었습니다.')}
          >
            <Columns className="h-3.5 w-3.5 text-slate-400" /> 열 너비 초기화
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('열 순서가 기본값으로 초기화되었습니다.')}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" /> 열 순서 초기화
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const next = !fullSearch
              onFullSearchChange?.(next)
              toast.success(
                next
                  ? '전체검색 모드가 활성화되었습니다. (기간 제한 없이 검색)'
                  : '전체검색 모드가 해제되었습니다.',
              )
            }}
          >
            <SlidersHorizontal
              className={cn('size-3.5', fullSearch ? 'text-primary' : 'text-slate-400')}
            />
            전체검색
            <span
              className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider transition-colors ${
                fullSearch ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {fullSearch ? 'ON' : 'OFF'}
            </span>
          </Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableHead key={h.id}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              onClick={() => onRowClick?.(row.original)}
              className={onRowClick && 'cursor-pointer'}
            >
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
