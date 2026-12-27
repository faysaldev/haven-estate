import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import StatusPage from "@/src/components/Common/StatusPage";

const tones = {
  good: "bg-emerald-50 text-emerald-600",
  warn: "bg-amber-50 text-amber-600",
  plain: "bg-haven-mist text-haven-action",
};

/** What a buyer sees after leaving Stripe: the result, the details, then what to do next. */
export default function Outcome({ icon: Icon, tone, spin, title, text, actions, children }: {
  icon: LucideIcon; tone: keyof typeof tones; spin?: boolean;
  title: string; text: ReactNode; actions?: ReactNode; children?: ReactNode;
}) {
  return (
    <StatusPage>
      <div role="status">
        <span className={`mx-auto grid size-20 place-items-center rounded-full ${tones[tone]}`}>
          <Icon className={`size-10 ${spin ? "motion-safe:animate-spin" : ""}`} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl font-medium tracking-tighter text-haven-navy sm:text-4xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-haven-muted">{text}</p>
      </div>
      {children && <div className="mx-auto mt-8 max-w-lg space-y-3 text-left">{children}</div>}
      {actions && <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">{actions}</div>}
    </StatusPage>
  );
}
