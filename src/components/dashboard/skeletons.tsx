import { scheduleHeads, Table } from "@/src/components/finance/parts";
import { panel } from "@/src/components/leads/fields";
import { Bone, times } from "@/src/components/ui/skeleton";

// Each one has the shape and size of the content it stands in for, so nothing jumps when the data arrives.
// Show them through PageState or Loading, which announce them to screen readers.

/** A list where every row is its own card: leads, customers, follow-ups, deals and staff. */
export function CardListSkeleton({ avatar, rows = 5 }: { avatar?: boolean; rows?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {times(rows, (i) => (
        <div key={i} className={panel + " flex flex-col gap-4 p-5 xl:flex-row xl:items-center"}>
          <div className="flex min-w-0 flex-1 items-center gap-4">
            {avatar && <Bone className="size-12 shrink-0 rounded-full" />}
            <div className="min-w-0 flex-1 space-y-2.5">
              <Bone className="w-40" />
              <Bone className="h-3.5 w-64" />
            </div>
          </div>
          <div className="space-y-2.5 xl:w-56">
            <Bone className="h-3.5 w-44" />
            <Bone className="h-3.5 w-32" />
          </div>
          <Bone className="h-9 w-28 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** The real title and headings, with grey cells. */
export function TableSkeleton({ title, heads, rows = 6, notes = true }: { title: string; heads: string[]; rows?: number; notes?: boolean }) {
  return (
    <Table title={title} heads={heads} empty="">
      {times(rows, (i) => (
        <tr key={i}>
          {heads.map((head, cell) => (
            <td key={head} className={cell ? "" : "min-w-40"}>
              <Bone className={"my-0.5 " + (cell ? "w-20" : "w-32")} />
              {!cell && notes && <Bone className="mt-1.5 h-3.5 w-40" />}
            </td>
          ))}
        </tr>
      ))}
    </Table>
  );
}

/** Rows with an icon, inside a panel that is already there. */
export function RowsSkeleton({ rows = 3, action }: { rows?: number; action?: boolean }) {
  return (
    <div className="divide-y divide-haven-navy/10">
      {times(rows, (i) => (
        <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
          <Bone className="size-11 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 space-y-2">
            <Bone className="w-40" />
            <Bone className="h-3.5 w-56" />
          </div>
          {action && <Bone className="h-8 w-20 rounded-full" />}
        </div>
      ))}
    </div>
  );
}

export function NotificationsSkeleton({ small, rows = small ? 4 : 6 }: { small?: boolean; rows?: number }) {
  return (
    <div className={(small ? "" : panel + " ") + "divide-y divide-haven-navy/10 overflow-hidden"}>
      {times(rows, (i) => (
        <div key={i} className={"flex items-start " + (small ? "gap-3 px-4 py-3" : "gap-4 p-4 sm:px-6")}>
          <Bone className={"shrink-0 rounded-xl " + (small ? "size-9" : "size-11")} />
          <div className="min-w-0 flex-1 space-y-2 py-0.5">
            <Bone className="h-3.5 w-40" />
            <Bone className="h-3.5 w-full max-w-md" />
            <Bone className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProjectsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {times(6, (i) => (
        <div key={i} className={panel + " overflow-hidden"}>
          <Bone className="h-44 w-full rounded-none" />
          <div className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2.5">
                <Bone className="h-5 w-40" />
                <Bone className="h-3.5 w-28" />
              </div>
              <Bone className="h-8 w-20" />
            </div>
            <div className="space-y-3">
              <Bone className="h-3.5 w-48" />
              <Bone className="h-2 w-full rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-2">{times(3, (n) => <Bone key={n} className="h-16 rounded-xl" />)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PropertiesSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6">
      {times(4, (i) => (
        <div key={i} className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:p-6">
          <Bone className="h-48 w-full shrink-0 rounded-lg sm:h-32 sm:w-48" />
          <div className="min-w-0 flex-1 space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-2.5">
                <Bone className="h-5 w-56" />
                <Bone className="w-36" />
                <Bone className="h-5 w-24 rounded-full" />
              </div>
              <Bone className="h-8 w-20" />
            </div>
            <Bone className="h-7 w-36" />
            <Bone className="h-3.5 w-64" />
            <Bone className="h-3.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FiguresSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {times(4, (i) => (
        <div key={i} className={panel + " space-y-3 p-5"}>
          <Bone className="h-3.5 w-20" />
          <Bone className="h-6 w-36" />
          <Bone className="h-3.5 w-28" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <section className={panel + " space-y-6 p-5 sm:p-6"}>
      <div className="space-y-3">
        <Bone className="h-5 w-40" />
        <Bone className="h-3.5 w-48" />
      </div>
      <div className="flex h-64 items-end gap-3 border-b border-haven-navy/10 sm:gap-6">
        {[45, 70, 35, 85, 55, 95, 60, 40, 75, 50, 65, 30].map((height, i) => (
          <span key={i} className="flex-1" style={{ height: height + "%" }}><Bone className="h-full rounded-b-none" /></span>
        ))}
      </div>
    </section>
  );
}

export function SoldProjectsSkeleton() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {times(4, (i) => (
        <div key={i} className={panel + " space-y-5 p-5 sm:p-6"}>
          <div className="space-y-2.5">
            <Bone className="h-5 w-48" />
            <Bone className="h-3.5 w-64" />
          </div>
          <Bone className="h-2 w-full rounded-full" />
          <div className="grid grid-cols-2 gap-4">
            {times(4, (n) => <div key={n} className="space-y-2"><Bone className="h-3.5 w-16" /><Bone className="w-28" /></div>)}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The month or week grid, with the same number of days as the real one. */
export function CalendarSkeleton({ days, week }: { days: number; week: boolean }) {
  return (
    <div className={panel + " overflow-hidden"}>
      <div className="grid grid-cols-7 border-b border-haven-navy/10 bg-haven-mist text-center text-xs font-medium text-haven-muted">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => <span key={name} className="py-2.5">{name}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-px bg-haven-navy/10">
        {times(days, (i) => (
          <div key={i} className={"min-w-0 space-y-2 bg-white p-1 sm:p-2 " + (week ? "min-h-40 sm:min-h-96" : "min-h-20 sm:min-h-32")}>
            <Bone className="size-7 rounded-full" />
            {i % 3 === 1 && <Bone className="h-5 w-full" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeadCardsSkeleton() {
  return (
    <div className="space-y-3">
      {times(3, (i) => (
        <div key={i} className="space-y-3 rounded-xl border border-haven-navy/10 bg-white p-4">
          <Bone className="w-32" />
          <Bone className="h-3.5 w-28" />
          <Bone className="h-3.5 w-40" />
          <Bone className="h-9 w-full rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** The panel with a name and buttons at the top of a lead or a deal. */
function HeaderSkeleton({ actions }: { actions?: boolean }) {
  return (
    <div className={panel + " flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center"}>
      <div className="min-w-0 flex-1 space-y-3">
        <div className="flex items-center gap-3"><Bone className="h-7 w-52" /><Bone className="h-5 w-20 rounded-full" /></div>
        <Bone className="h-3.5 w-64" />
      </div>
      {actions && <div className="flex gap-3"><Bone className="h-9 w-36 rounded-full" /><Bone className="h-9 w-36 rounded-full" /></div>}
    </div>
  );
}

const PairsSkeleton = ({ rows }: { rows: number }) => (
  <div className="space-y-4">
    {times(rows, (i) => <div key={i} className="flex justify-between gap-4"><Bone className="h-3.5 w-20" /><Bone className="h-3.5 w-32" /></div>)}
  </div>
);

export function LeadSkeleton() {
  return (
    <div className="space-y-6">
      <HeaderSkeleton actions />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <div className={panel + " space-y-6 p-5 sm:p-6"}>
          <Bone className="h-5 w-28" />
          <Bone className="h-16 w-full rounded-xl" />
          <RowsSkeleton rows={4} />
        </div>
        <div className="space-y-6 max-xl:order-first">
          <div className={panel + " space-y-4 p-5"}><Bone className="h-5 w-28" /><Bone className="h-20 w-full rounded-xl" /></div>
          <div className={panel + " space-y-5 p-5"}><Bone className="h-5 w-20" /><PairsSkeleton rows={4} /></div>
        </div>
      </div>
    </div>
  );
}

export function DealSkeleton({ payments }: { payments: string[] }) {
  return (
    <div className="space-y-6">
      <HeaderSkeleton actions />
      <FiguresSkeleton />
      <div className={panel + " p-5"}><Bone className="h-2 w-full rounded-full" /></div>
      <TableSkeleton title="Installments" heads={scheduleHeads} notes={false} />
      <TableSkeleton title="Payments" heads={payments} rows={3} notes={false} />
    </div>
  );
}

/** The totals and the chart of Finance, then its tables. */
export function FinanceSkeleton({ title, heads, header }: { title: string; heads: string[]; header?: boolean }) {
  return (
    <div className={header ? "space-y-6" : "space-y-8"}>
      {header && <HeaderSkeleton />}
      <FiguresSkeleton />
      <ChartSkeleton />
      <TableSkeleton title={title} heads={heads} notes={false} />
    </div>
  );
}

export function FactsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {times(8, (i) => <div key={i} className="space-y-2 rounded-xl bg-haven-mist p-3"><Bone className="h-3 w-16" /><Bone className="h-3.5 w-28" /></div>)}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className={panel + " space-y-6 p-5 sm:p-6"}>
      <div className="space-y-2.5"><Bone className="h-5 w-32" /><Bone className="h-3.5 w-20" /></div>
      {times(3, (i) => <div key={i} className="space-y-2.5"><Bone className="h-3.5 w-24" /><Bone className="h-10 w-full rounded-xl" /></div>)}
      <Bone className="ml-auto h-9 w-32 rounded-full" />
    </div>
  );
}

export function ReceiptSkeleton() {
  return (
    <div className={panel + " space-y-8 p-6 sm:p-10"}>
      <div className="flex flex-wrap items-start justify-between gap-4"><Bone className="h-12 w-48" /><Bone className="h-10 w-36" /></div>
      <div className="space-y-3"><Bone className="h-3.5 w-28" /><Bone className="h-8 w-44" /></div>
      <div className="border-t border-haven-navy/10 pt-6"><PairsSkeleton rows={7} /></div>
    </div>
  );
}

/** A buyer's bookings, viewings and requests. */
export function BuyerListSkeleton() {
  return (
    <div className="divide-y divide-haven-action/10">
      {times(4, (i) => (
        <div key={i} className="flex flex-col gap-4 p-6 xl:flex-row xl:items-center">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <Bone className="size-12 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2.5 pt-1">
              <Bone className="h-5 w-56" />
              <Bone className="h-3.5 w-40" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 xl:gap-6">
            <Bone className="h-3.5 w-24" />
            <Bone className="h-6 w-20 rounded-full" />
            <Bone className="h-9 w-24 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ActivitySkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-4">
      {times(rows, (i) => (
        <div key={i} className="flex items-start gap-4 rounded-xl bg-haven-mist p-4">
          <Bone className="size-10 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 space-y-2 py-0.5"><Bone className="w-40" /><Bone className="h-3.5 w-56" /></div>
          <Bone className="h-3 w-12" />
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="haven-banner rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <Bone className="w-28 bg-white/20" />
            <Bone className="h-9 w-72 bg-white/20" />
            <Bone className="h-10 w-80 bg-white/20 md:h-5" />
          </div>
          <Bone className="h-15 w-full rounded-xl bg-white/20 md:w-48" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {times(4, (i) => (
          <div key={i} className={panel + " flex items-start justify-between p-6"}>
            <div className="min-w-0 flex-1 space-y-3.5">
              <Bone className="h-3.5 w-28" />
              <Bone className="h-7 w-16" />
              <Bone className="h-3.5 w-28" />
              <Bone className="h-3 w-36" />
            </div>
            <Bone className="size-15 shrink-0 rounded-2xl" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {["Recent Activity", "Top Properties by Views"].map((title) => (
          <div key={title} className={panel + " overflow-hidden"}>
            <div className="flex items-center gap-3 border-b border-haven-navy/10 bg-haven-mist p-6">
              <Bone className="size-9 rounded-xl" />
              <p className="font-sans text-xl font-semibold text-haven-navy">{title}</p>
            </div>
            <div className="p-6"><ActivitySkeleton /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
