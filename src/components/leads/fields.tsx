"use client";

import { useRef } from "react";
import Link from "next/link";
import { Mail, Phone, Search } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { stageLabels, type Stage } from "@/src/types/lead.type";
import { Bone, Loading } from "@/src/components/ui/skeleton";

export const field = "border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue";
export const panel = "bg-white rounded-2xl border border-haven-navy/10";
// Other people add leads too, so show current data each time a screen opens.
export const fresh = { refetchOnMountOrArgChange: true };

const stageColors: Record<Stage, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-haven-mist text-haven-navy border-haven-navy/20",
  follow_up: "bg-cyan-50 text-cyan-800 border-cyan-200",
  viewing: "bg-purple-50 text-purple-700 border-purple-200",
  negotiation: "bg-amber-50 text-amber-800 border-amber-200",
  won: "bg-emerald-50 text-emerald-700 border-emerald-200",
  lost: "bg-red-50 text-red-700 border-red-200",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return <Badge variant="outline" className={stageColors[stage]}>{stageLabels[stage]}</Badge>;
}

export function Choice({ label, value, options, onChange, disabled, className = "" }: {
  label: string;
  value: string;
  options: Record<string, string | undefined>;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger aria-label={label} className={"min-w-40 bg-white border-haven-navy/20 " + className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-80 bg-white border-haven-navy/20">
        {Object.entries(options).map(([key, text]) => (
          <SelectItem key={key} value={key}>{text}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function SearchBox({ label, value, onSearch }: { label: string; value: string; onSearch: (text: string) => void }) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  return (
    <div className="relative min-w-60 flex-1 sm:max-w-sm">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-haven-muted" />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        defaultValue={value}
        maxLength={100}
        className={field + " pl-10"}
        onChange={(event) => {
          const text = event.target.value.trim();
          clearTimeout(timer.current);
          timer.current = setTimeout(() => onSearch(text), 350);
        }}
      />
    </div>
  );
}

export function FormDialog({ title, open, onClose, children, wide }: {
  wide?: boolean; title: string; open: boolean; onClose: () => void; children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className={"max-h-[90dvh] overflow-y-auto rounded-2xl border border-haven-navy/10 bg-white " + (wide ? "sm:max-w-2xl" : "")}
      >
        <DialogHeader className="border-b border-haven-navy/10 pb-4">
          <DialogTitle className="text-xl font-sans text-haven-navy">{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export function ContactLinks({ email, phone }: { email?: string; phone?: string }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-haven-muted wrap-anywhere">
      {phone && (
        <a href={"tel:" + phone.replace(/[^+\d]/g, "")} className="flex items-center gap-1.5 hover:text-haven-navy">
          <Phone className="size-3.5 shrink-0" /> {phone}
        </a>
      )}
      {email && (
        <a href={"mailto:" + email} className="flex items-center gap-1.5 hover:text-haven-navy">
          <Mail className="size-3.5 shrink-0" /> {email}
        </a>
      )}
    </div>
  );
}

export function LeadLink({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <Link href={"/admin/leads/" + id} className="font-semibold text-haven-navy wrap-anywhere hover:underline">
      {children}
    </Link>
  );
}

export interface Option { id: string; label: string; note?: string }

export function Picker({ label, chosen, options, loading, onSearch, onChoose }: {
  label: string; chosen?: Option; options: Option[]; loading: boolean; onSearch: (text: string) => void; onChoose: (option?: Option) => void;
}) {
  if (chosen) return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-haven-navy">{label}</p>
      <div className="flex items-center justify-between gap-3 rounded-xl bg-haven-mist p-3 text-sm text-haven-navy">
        <span className="wrap-anywhere">{chosen.label} {chosen.note && <span className="text-haven-muted">· {chosen.note}</span>}</span>
        <Button type="button" size="sm" variant="outline" onClick={() => onChoose(undefined)}>Change</Button>
      </div>
    </div>
  );
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-haven-navy">{label} *</p>
      <SearchBox label={"Search " + label.toLowerCase()} value="" onSearch={onSearch} />
      <ul className="max-h-40 divide-y divide-haven-navy/10 overflow-y-auto rounded-xl border border-haven-navy/10">
        {!options.length && (loading
          ? <li className="p-3"><Loading className="space-y-4 py-0.5">{["w-52", "w-40", "w-60"].map((width) => <Bone key={width} className={width} />)}</Loading></li>
          : <li className="p-3 text-sm text-haven-muted">Nothing found.</li>)}
        {options.map((option) => (
          <li key={option.id}>
            <button type="button" className="w-full p-3 text-left text-sm text-haven-navy wrap-anywhere hover:bg-haven-mist" onClick={() => onChoose(option)}>
              {option.label} {option.note && <span className="text-haven-muted">· {option.note}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
