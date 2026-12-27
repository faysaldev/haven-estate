"use client";

import { useEffect, useEffectEvent, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ContactLinks } from "@/src/components/leads/fields";
import { Badge } from "@/src/components/ui/badge";
import type { Listing } from "@/src/types/inquiry.type";

const green = "bg-emerald-50 text-emerald-700 border-emerald-200", red = "bg-red-50 text-red-700 border-red-200",
  amber = "bg-amber-50 text-amber-800 border-amber-200", blue = "bg-blue-50 text-blue-700 border-blue-200",
  plain = "bg-haven-mist text-haven-navy border-haven-navy/20";
const statuses: Record<string, [string, string]> = {
  Scheduled: ["Scheduled", blue], Completed: ["Completed", green], Cancelled: ["Cancelled", red],
  unread: ["New", amber], read: ["Read", blue], responded: ["Responded", green], archived: ["Archived", plain],
  pending: ["Pending", amber], confirmed: ["Confirmed", blue], completed: ["Completed", green], cancelled: ["Cancelled", red],
};

export function InquiryStatus({ status }: { status: string }) {
  const [label, color] = statuses[status] ?? [status, plain];
  return <Badge variant="outline" className={color}>{label}</Badge>;
}

// Remembers the open row, so a drawer keeps its details while it closes or when a filter hides the row.
export function useOpenRow<T extends { _id: string }>(rows?: T[]) {
  const [isOpen, setOpen] = useState(false);
  const [last, setLast] = useState<T>();
  return {
    isOpen,
    row: last && (rows?.find((row) => row._id === last._id) ?? last),
    open: (row: T) => { setLast(row); setOpen(true); },
    close: () => setOpen(false),
    patch: (changes: Partial<T>) => setLast((row) => row && { ...row, ...changes }),
  };
}

/** A notification links here with ?open=<id>. Loads that item, which may not be on this page of the list, and opens it. */
export function useLinkedItem<T>(load: (id: string) => { unwrap: () => Promise<T> }, onOpen: (row: T) => void) {
  const id = useSearchParams().get("open");
  const pathname = usePathname();
  const router = useRouter();
  const open = useEffectEvent(async (id: string, isCurrent: () => boolean) => {
    try {
      const row = await load(id).unwrap();
      if (isCurrent()) onOpen(row);
    } catch {
      if (isCurrent()) toast.error("Could not open this. It may have been deleted, or is no longer yours.");
    }
    // Clear the address, so the same notification can open it again.
    if (isCurrent()) router.replace(pathname, { scroll: false });
  });
  useEffect(() => {
    if (!id) return;
    let current = true;
    void open(id, () => current);
    return () => { current = false; };
  }, [id]);
}

// The whole row opens the drawer. The name is a real button, so the keyboard can open it too.
export function OpenRow({ name, note, onOpen, children }: {
  name: string; note?: string; onOpen: () => void; children: React.ReactNode;
}) {
  return (
    <tr className="cursor-pointer transition-colors hover:bg-haven-mist/60" onClick={onOpen}>
      <td className="min-w-40">
        <button className="text-left font-semibold wrap-anywhere hover:underline" onClick={(event) => { event.stopPropagation(); onOpen(); }}>
          {name}
        </button>
        {note && <p className="text-haven-muted wrap-anywhere">{note}</p>}
      </td>
      {children}
    </tr>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-medium text-haven-muted">{title}</h3>
      {children}
    </section>
  );
}

export function Facts({ items }: { items: [label: string, value: React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-xl bg-haven-mist p-3">
          <dt className="text-xs text-haven-muted">{label}</dt>
          <dd className="mt-0.5 text-sm font-medium text-haven-navy wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Person({ title = "Contact", name, email, phone }: { title?: string; name: string; email?: string; phone?: string }) {
  return (
    <Section title={title}>
      <div className="space-y-1.5">
        <p className="font-semibold wrap-anywhere">{name}</p>
        <ContactLinks email={email} phone={phone} />
      </div>
    </Section>
  );
}

export function ListingSummary({ listing }: { listing: Listing | null }) {
  if (!listing) return <p className="rounded-xl bg-haven-mist p-3 text-sm text-haven-muted">This property was deleted.</p>;
  return (
    <a href={"/listings/" + listing._id} target="_blank" className="flex items-center gap-4 rounded-xl bg-haven-mist p-3 transition-colors hover:bg-haven-action/10">
      <Image src={listing.images?.[0] || "/cta.jpg"} alt="" width={96} height={72} className="h-16 w-20 shrink-0 rounded-lg object-cover" />
      <span className="min-w-0 text-sm wrap-anywhere">
        <span className="block font-semibold text-haven-navy">{listing.title}</span>
        <span className="block text-haven-muted">{listing.location}</span>
        {listing.price !== undefined && (
          <span className="block text-haven-muted">${listing.price.toLocaleString()}{listing.status === "rent" && "/month"}</span>
        )}
      </span>
    </a>
  );
}
