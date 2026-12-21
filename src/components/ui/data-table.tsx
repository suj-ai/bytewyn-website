"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TableRowSkeleton } from "@/components/loaders/skeletons"
import { BrandLottie } from "@/components/lottie/brand-lottie"

/**
 * DataTable — TanStack Table v8 on brand table primitives.
 * Sorting, global search, faceted filter slot, selection, pagination,
 * an animated empty state and geometry-matched loading rows (zero CLS).
 */
type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  loading?: boolean
  /** Rows to render as skeletons while loading — match your page size. */
  loadingRows?: number
  searchPlaceholder?: string
  /** Extra filter controls rendered next to search (receive the table). */
  toolbar?: (table: ReturnType<typeof useReactTable<TData>>) => React.ReactNode
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: React.ReactNode
  pageSize?: number
  className?: string
}

export function DataTable<TData, TValue>({
  columns,
  data,
  loading = false,
  loadingRows,
  searchPlaceholder = "Search…",
  toolbar,
  emptyTitle = "Nothing here yet",
  emptyDescription = "Try a different search or clear your filters.",
  emptyAction,
  pageSize = 5,
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  })

  const rows = table.getRowModel().rows
  const visibleColumns = table.getVisibleLeafColumns().length
  const filtered = table.getFilteredRowModel().rows.length
  const selected = table.getFilteredSelectedRowModel().rows.length
  const { pageIndex } = table.getState().pagination

  return (
    <div data-slot="data-table" className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Search table"
            className="h-10 pl-10"
            disabled={loading}
          />
        </div>
        {toolbar?.(table)}
        <p className="ml-auto text-[13px] text-muted-foreground" aria-live="polite">
          {loading ? (
            "Loading…"
          ) : (
            <>
              <data value={filtered} className="tabular-nums">{filtered}</data> {filtered === 1 ? "result" : "results"}
              {selected > 0 && (
                <>
                  {" · "}
                  <data value={selected} className="tabular-nums">{selected}</data> selected
                </>
              )}
            </>
          )}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card" aria-busy={loading}>
        <Table>
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    data-numeric={(header.column.columnDef.meta as { numeric?: boolean } | undefined)?.numeric || undefined}
                    aria-sort={
                      header.column.getIsSorted() === "asc"
                        ? "ascending"
                        : header.column.getIsSorted() === "desc"
                          ? "descending"
                          : header.column.getCanSort()
                            ? "none"
                            : undefined
                    }
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRowSkeleton rows={loadingRows ?? pageSize} columns={visibleColumns} />
            ) : rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      data-numeric={(cell.column.columnDef.meta as { numeric?: boolean } | undefined)?.numeric || undefined}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={visibleColumns} className="h-auto py-10">
                  <div className="mx-auto flex max-w-sm flex-col items-center gap-2 text-center whitespace-normal">
                    <BrandLottie name="empty-state" className="h-28 w-36" loop aria-hidden />
                    <p className="font-display text-base font-bold text-foreground">{emptyTitle}</p>
                    <p className="text-sm text-muted-foreground">{emptyDescription}</p>
                    {emptyAction && <div className="mt-2">{emptyAction}</div>}
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] text-muted-foreground">
          Page <span className="tabular-nums font-medium text-foreground">{table.getPageCount() ? pageIndex + 1 : 0}</span> of{" "}
          <span className="tabular-nums font-medium text-foreground">{table.getPageCount()}</span>
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage() || loading}>
            <ChevronLeft aria-hidden="true" />
            Previous
          </Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage() || loading}>
            Next
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  )
}

/** Sortable column header button with a stable-width direction icon. */
export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: {
  column: Column<TData, TValue>
  title: string
  className?: string
}) {
  if (!column.getCanSort()) return <span className={className}>{title}</span>
  const dir = column.getIsSorted()
  return (
    <button
      type="button"
      onClick={() => column.toggleSorting(dir === "asc")}
      className={cn(
        "press -mx-2 inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] font-semibold",
        "transition-colors duration-fast hover:bg-accent hover:text-foreground",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring",
        dir && "text-foreground",
        className
      )}
    >
      {title}
      <span className="grid size-3.5 place-items-center [&>*]:[grid-area:1/1]" aria-hidden="true">
        <ArrowUpDown className={cn("size-3.5 transition-opacity duration-fast", dir ? "opacity-0" : "opacity-60")} />
        <ArrowUp className={cn("size-3.5 transition-opacity duration-fast", dir === "asc" ? "opacity-100" : "opacity-0")} />
        <ArrowDown className={cn("size-3.5 transition-opacity duration-fast", dir === "desc" ? "opacity-100" : "opacity-0")} />
      </span>
    </button>
  )
}
