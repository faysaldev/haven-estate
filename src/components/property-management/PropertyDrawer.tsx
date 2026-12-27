import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Facts, Section } from "@/src/components/dashboard/inquiries";
import { ContactLinks } from "@/src/components/leads/fields";
import { AvailabilityBadge } from "@/src/components/Property/AvailabilityBadge";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import type { Property } from "@/src/utils/properties";

export function PropertyDrawer({ property, open, onClose, onEdit, onDelete }: {
  property?: Property; open: boolean; onClose: () => void; onEdit: () => void; onDelete: () => void;
}) {
  if (!property) return null;
  return (
    <Drawer
      title={property.title} subtitle={property.location} open={open} onClose={onClose}
      footer={
        <>
          <Button variant="outline" className="mr-auto" asChild>
            <a href={"/listings/" + property._id} target="_blank"><ExternalLink /> Public page</a>
          </Button>
          <Button variant="outline" className="text-red-700 hover:bg-red-50 hover:text-red-700" onClick={onDelete}><Trash2 /> Delete</Button>
          <Button onClick={onEdit}><Pencil /> Edit</Button>
        </>
      }
    >
      <Gallery key={property._id} images={property.images} title={property.title} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-2xl font-semibold">
          ${property.price.toLocaleString()}
          {property.status === "rent" && <span className="text-base font-normal text-haven-muted"> per month</span>}
        </p>
        <div className="flex gap-2">
          <Badge variant="outline" className="border-haven-navy/20 bg-haven-mist text-haven-navy">{property.status === "sale" ? "For sale" : "For rent"}</Badge>
          <AvailabilityBadge value={property.availability} />
        </div>
      </div>
      <Facts
        items={[
          ["Type", <span key="type" className="capitalize">{property.type}</span>],
          ["Area", property.area.toLocaleString() + " sq ft"],
          ...(property.type === "land" ? [] : [
            ["Bedrooms", property.bedrooms ?? "Not set"], ["Bathrooms", property.bathrooms ?? "Not set"],
          ] as [string, React.ReactNode][]),
          ["Project", property.project?.name ?? "None"],
          ["Unit number", property.unitNumber || "None"],
          ["Views", (property.views ?? 0).toLocaleString()],
        ]}
      />
      <Section title="Description"><p className="text-sm leading-relaxed whitespace-pre-line wrap-anywhere">{property.description}</p></Section>
      {property.features.length > 0 && (
        <Section title="Features">
          <ul className="flex flex-wrap gap-2">
            {property.features.map((name) => <li key={name} className="rounded-full bg-haven-action/10 px-3 py-1 text-sm wrap-anywhere">{name}</li>)}
          </ul>
        </Section>
      )}
      <Section title="Agent">
        {property.agent ? (
          <div className="space-y-1.5">
            <p className="font-semibold wrap-anywhere">{property.agent.name}</p>
            <ContactLinks email={property.agent.email} phone={property.agent.number} />
          </div>
        ) : <p className="text-sm text-haven-muted">No agent. Edit the property to choose one.</p>}
      </Section>
    </Drawer>
  );
}

function Gallery({ images, title }: { images: string[]; title: string }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-haven-mist">
        <Image src={images[shown] ?? images[0] ?? "/cta.jpg"} alt={title} fill sizes="(max-width: 640px) 100vw, 576px" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-0.5">
          {images.map((url, at) => (
            <button
              key={url} aria-label={`Show image ${at + 1} of ${images.length}`} aria-pressed={at === shown} onClick={() => setShown(at)}
              className="relative h-14 w-18 shrink-0 overflow-hidden rounded-lg opacity-70 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-haven-action"
            >
              <Image src={url} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
