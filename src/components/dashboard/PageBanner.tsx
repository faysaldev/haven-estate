import type { LucideIcon } from "lucide-react";
import { Bone, Loading } from "@/src/components/ui/skeleton";

interface PageBannerProps {
  icon: LucideIcon;
  title: string;
  description: string;
  count?: { label: string; value?: number };
  /** Holds the counter's place until its number arrives. */
  loading?: boolean;
}

export function PageBanner({ icon: Icon, title, description, count, loading }: PageBannerProps) {
  return (
    <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">{title}</h1>
            <p className="text-white/95 mt-1">{description}</p>
          </div>
        </div>
        {count && (count.value !== undefined || loading) && (
          <div className="self-start md:self-auto px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p className="text-xs text-white/90">{count.label}</p>
            {count.value === undefined ? <Bone className="my-1 h-6 w-12 bg-white/25" /> : <p className="text-2xl font-bold">{count.value}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

/** What a page shows before its data is there: the skeleton of that data, or an error to try again. */
export function PageState({ loading, skeleton, message, onRetry }: {
  loading: boolean; skeleton: React.ReactNode; message: string; onRetry: () => void;
}) {
  if (loading) return <Loading>{skeleton}</Loading>;
  return (
    <div role="alert" className="bg-white rounded-2xl border border-haven-navy/10 p-16 text-center text-haven-muted">
      <p>{message}</p>
      <button className="mt-3 underline underline-offset-4 text-haven-navy" onClick={onRetry}>Try again</button>
    </div>
  );
}
