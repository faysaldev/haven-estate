import { cn } from "@/lib/utils";

/** One grey block that stands in for a piece of content. */
export const Bone = ({ className }: { className?: string }) => (
  <span className={cn("block h-4 max-w-full rounded-md bg-haven-deep/10 motion-safe:animate-pulse", className)} />
);

/** Wraps a skeleton. Screen readers hear "Loading…" once, and nothing inside can be focused. */
export function Loading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    // "relative" keeps the hidden text inside areas that scroll sideways.
    <div role="status" className="relative">
      <span className="sr-only">Loading…</span>
      <div inert className={className}>{children}</div>
    </div>
  );
}

export const times = (count: number, render: (index: number) => React.ReactNode) => Array.from({ length: count }, (_, index) => render(index));
