import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { TableCell, TableRow } from "@/components/ui/table"

/**
 * Zero-CLS skeleton presets. Each line uses the SAME typography class as the
 * real text it stands in for: an invisible glyph reserves the exact line box,
 * and the shimmer bar sits inside it. Swap skeleton → content and nothing moves.
 */
export function SkeletonText({
  className,
  width = "100%",
  lines = 1,
  lastLineWidth = "60%",
}: {
  /** Typography classes of the real text (e.g. "text-lg leading-tight"). */
  className?: string
  width?: string
  lines?: number
  lastLineWidth?: string
}) {
  return (
    <span className={cn("block", className)} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="relative block">
          <span className="invisible select-none">X</span>
          <Skeleton
            className="absolute left-0 top-1/2 h-[0.72em] -translate-y-1/2 rounded-[0.25em]"
            style={{ width: i === lines - 1 && lines > 1 ? lastLineWidth : width }}
          />
        </span>
      ))}
    </span>
  )
}

function LoadingStatus({ label }: { label: string }) {
  return (
    <span role="status" className="sr-only">
      {label}
    </span>
  )
}

/** Mirrors <CourseCard>: header (title + 2-line description), progress, footer button. */
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={className} aria-busy="true">
      <LoadingStatus label="Loading course" />
      <CardHeader>
        <div className="flex items-center gap-2">
          <Skeleton className="h-[22px] w-16 rounded-md" />
          <Skeleton className="h-[22px] w-20 rounded-md" />
        </div>
        <SkeletonText className="font-display text-lg font-bold leading-tight" width="72%" />
        <SkeletonText className="text-sm" lines={2} width="100%" lastLineWidth="64%" />
      </CardHeader>
      <CardContent className="grid gap-2">
        <div className="flex justify-between">
          <SkeletonText className="text-[13px]" width="5rem" />
          <SkeletonText className="text-[13px]" width="2.5rem" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-11 w-full rounded-lg" />
      </CardFooter>
    </Card>
  )
}

/** Table rows at the real row height (56px) with varied bar widths. */
export function TableRowSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  const widths = ["70%", "55%", "40%", "62%", "48%", "35%"]
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <TableRow key={r} className="hover:bg-transparent">
          {Array.from({ length: columns }, (_, c) => (
            <TableCell key={c}>
              {c === 0 ? (
                <Skeleton className="size-5 rounded-[6px]" />
              ) : (
                <SkeletonText className="text-sm" width={widths[(r + c) % widths.length]} />
              )}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  )
}

/** Mirrors <ProfileHeader>: 64px avatar, name (H3), meta row, two actions. */
export function ProfileHeaderSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-5", className)} aria-busy="true">
      <LoadingStatus label="Loading profile" />
      <Skeleton className="size-16 rounded-full" />
      <div className="min-w-48 flex-1">
        <SkeletonText className="font-display text-xl font-bold leading-tight" width="11rem" />
        <SkeletonText className="text-sm" width="16rem" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-11 w-28 rounded-lg" />
        <Skeleton className="h-11 w-11 rounded-lg" />
      </div>
    </div>
  )
}

/** Mirrors the dashboard: 4 stat tiles, a chart panel and an activity list. */
export function DashboardGridSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4", className)} aria-busy="true">
      <LoadingStatus label="Loading dashboard" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Card key={i} className="gap-2 py-5">
            <CardContent className="grid gap-1 px-5">
              <SkeletonText className="text-[13px] font-medium" width="60%" />
              <SkeletonText className="font-display text-3xl font-extrabold leading-tight" width="55%" />
              <SkeletonText className="text-xs" width="40%" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card className="gap-4">
          <CardHeader>
            <SkeletonText className="font-display text-lg font-bold leading-tight" width="10rem" />
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end gap-2">
              {[40, 64, 52, 80, 58, 92, 70, 84, 60, 76, 88, 66].map((h, i) => (
                <Skeleton key={i} className="flex-1 rounded-t-md rounded-b-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="gap-4">
          <CardHeader>
            <SkeletonText className="font-display text-lg font-bold leading-tight" width="8rem" />
          </CardHeader>
          <CardContent className="grid gap-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="size-9 shrink-0 rounded-full" />
                <div className="flex-1">
                  <SkeletonText className="text-sm" width="80%" />
                  <SkeletonText className="text-xs" width="45%" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
