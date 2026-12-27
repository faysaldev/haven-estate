"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Building, Building2, Check, House, ImagePlus, Loader2, Plus, Trees, XIcon } from "lucide-react";
import { toast } from "sonner";
import { Choice, field } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useGetAgentsQuery } from "@/src/redux/features/Admin/Generals/generalApi";
import { useGetProjectsQuery } from "@/src/redux/features/Admin/Projects/projectsApi";
import { useCreatePropertiesMutation, useUpdatePropertiesMutation } from "@/src/redux/features/Admin/Properties/propertiesApi";
import { apiError } from "@/src/utils/apiError";
import { availabilityLabels, type Property } from "@/src/utils/properties";

const steps = ["Basics", "Type", "Images", "Description"];
const types = [["house", "House", House], ["apartment", "Apartment", Building2], ["condo", "Condo", Building], ["land", "Land", Trees]] as const;
const MAX_IMAGES = 8;

const start = (property?: Property) => ({
  title: property?.title ?? "",
  price: String(property?.price ?? ""),
  status: property?.status ?? "sale",
  location: property?.location ?? "",
  area: String(property?.area ?? ""),
  type: property?.type ?? "house",
  bedrooms: String(property?.bedrooms ?? ""),
  bathrooms: String(property?.bathrooms ?? ""),
  availability: property?.availability ?? "available",
  description: property?.description ?? "",
  agent: property?.agent?._id ?? "",
  project: property?.project?._id ?? "none",
  unitNumber: property?.unitNumber ?? "",
});
type Values = ReturnType<typeof start>;

export function PropertyDialog({ open, property, onClose }: { open: boolean; property?: Property; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        // A stray click outside must not throw away a half-filled form.
        onInteractOutside={(event) => event.preventDefault()}
        className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-2xl border-haven-navy/10 bg-white p-0 sm:max-w-2xl"
      >
        <PropertySteps property={property} onDone={onClose} />
      </DialogContent>
    </Dialog>
  );
}

function PropertySteps({ property, onDone }: { property?: Property; onDone: () => void }) {
  const [original] = useState(() => start(property));
  const [values, setValues] = useState(original);
  const set = (changes: Partial<Values>) => setValues((current) => ({ ...current, ...changes }));
  const [features, setFeatures] = useState(property?.features ?? []);
  const [feature, setFeature] = useState("");
  const [kept, setKept] = useState(property?.images ?? []);
  const [added, setAdded] = useState<{ file: File; url: string }[]>([]);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(property ? steps.length - 1 : 0);
  const formRef = useRef<HTMLFormElement>(null);

  const { data: agents, isError: noAgents, refetch } = useGetAgentsQuery();
  const { data: projects } = useGetProjectsQuery({ page: 1, limit: 200 });
  const [create, { isLoading: creating }] = useCreatePropertiesMutation();
  const [update, { isLoading: updating }] = useUpdatePropertiesMutation();
  const saving = creating || updating;

  const previews = useRef(added);
  useEffect(() => { previews.current = added; }, [added]);
  useEffect(() => () => previews.current.forEach(({ url }) => URL.revokeObjectURL(url)), []);

  // Only the open step is on the page, so every step is also checked here.
  const problem = (at: number) => [
    () => (!values.title.trim() || !values.location.trim() ? "Enter a title and a location."
      : !(Number(values.price) > 0) ? "Enter a price above zero." : !(Number(values.area) > 0) ? "Enter the area in square feet." : ""),
    () => ([values.bedrooms, values.bathrooms].some((count) => Number(count) < 0) ? "Rooms cannot be below zero." : ""),
    () => (kept.length + added.length < 1 ? "Add at least one image." : ""),
    () => (!values.description.trim() ? "Write a description." : !agents?.some(({ _id }) => _id === values.agent) ? "Choose an agent." : ""),
  ][at]();

  const goTo = (target: number) => {
    if (target > step && !formRef.current?.reportValidity()) return false;
    for (let at = 0; at < target; at++) {
      const message = problem(at);
      if (message) {
        toast.error(message);
        setStep(at);
        return false;
      }
    }
    setStep(target);
    setReached((last) => Math.max(last, target));
    return true;
  };

  const addImages = (files: File[]) => {
    const images = files.filter(({ type, size }) => ["image/jpeg", "image/png"].includes(type) && size <= 10 * 1024 * 1024);
    const room = MAX_IMAGES - kept.length - added.length;
    if (images.length < files.length) toast.error("Only JPG and PNG images up to 10 MB can be added.");
    if (images.length > room) toast.error(`A property can have ${MAX_IMAGES} images.`);
    setAdded([...added, ...images.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))]);
  };

  // Text still waiting in the box counts too, so nothing typed is lost.
  const withTyped = () => {
    const text = feature.trim();
    return text && !features.includes(text) ? [...features, text] : features;
  };
  const addFeature = () => { setFeatures(withTyped()); setFeature(""); };

  const save = async () => {
    for (let at = 0; at < steps.length; at++) {
      const message = problem(at);
      if (message) {
        setStep(at);
        return toast.error(message);
      }
    }
    // An edit sends only what changed. Land has no rooms.
    const next = { ...values, ...(values.type === "land" && { bedrooms: "", bathrooms: "" }) };
    const data = new FormData();
    for (const key of Object.keys(next) as (keyof Values)[]) {
      const value = key === "project" && next.project === "none" ? "" : next[key].trim();
      if (property ? next[key] !== original[key] : value) data.append(key, value);
    }
    const list = withTyped();
    if (!property || JSON.stringify(list) !== JSON.stringify(property.features)) data.append("features", JSON.stringify(list));
    if (property && (added.length || kept.length !== property.images.length)) data.append("retainedImages", JSON.stringify(kept));
    for (const { file } of added) data.append("image", file);

    if (property && data.keys().next().done) return onDone();
    try {
      if (property) await update({ id: property._id, data }).unwrap();
      else await create(data).unwrap();
      toast.success(property ? "Property updated" : "Property added");
      onDone();
    } catch (error) {
      toast.error(apiError(error, "Could not save this property. Try again."));
    }
  };

  const text = (key: "title" | "location" | "price" | "area" | "bedrooms" | "bathrooms" | "unitNumber", label: string, props: React.ComponentProps<"input"> = {}) => (
    <div className="space-y-2">
      <Label htmlFor={"property-" + key} className="text-haven-navy">{label}{props.required && " *"}</Label>
      <Input id={"property-" + key} value={values[key]} onChange={(event) => set({ [key]: event.target.value })} className={field} {...props} />
    </div>
  );
  const closed = values.status === "sale" ? "sold" : "rented";
  const last = step === steps.length - 1;

  return (
    <>
      <header className="space-y-5 border-b border-haven-navy/10 p-5 pr-12 sm:p-6 sm:pr-12">
        <DialogTitle className="text-xl font-sans text-haven-navy">{property ? "Edit Property" : "Add New Property"}</DialogTitle>
        <ol className="grid grid-cols-4 gap-2" aria-label="Steps">
          {steps.map((name, at) => (
            <li key={name}>
              <button
                type="button" disabled={at > reached || saving} aria-current={at === step ? "step" : undefined} onClick={() => goTo(at)}
                className="group w-full space-y-2 text-left disabled:cursor-not-allowed"
              >
                <span className={"block h-1.5 rounded-full transition-colors duration-300 " + (at <= step ? "bg-haven-action" : "bg-haven-navy/10")} />
                <span className={"flex items-center gap-1.5 text-xs sm:text-sm " + (at === step ? "font-semibold text-haven-navy" : "text-haven-muted")}>
                  {at < step ? <Check className="size-3.5 shrink-0 text-haven-action" /> : <span className="hidden sm:inline">{at + 1}.</span>}
                  <span className="truncate">{name}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </header>

      <form
        ref={formRef} className="flex min-h-0 flex-1 flex-col"
        onSubmit={(event) => {
          event.preventDefault();
          if (last) save();
          else goTo(step + 1);
        }}
      >
        <div key={step} className="min-h-88 flex-1 space-y-5 overflow-y-auto p-5 animate-in fade-in-0 duration-300 sm:p-6">
          {step === 0 && (
            <>
              {text("title", "Title", { required: true, maxLength: 200, autoFocus: true })}
              <Options
                label="Listed for" name="status" value={values.status} className="grid-cols-2"
                options={[["sale", "For sale"], ["rent", "For rent"]]}
                onChange={(status) => set({
                  status,
                  ...(["sold", "rented"].includes(values.availability) && { availability: status === "sale" ? "sold" : "rented" }),
                })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {text("price", values.status === "rent" ? "Price per month ($)" : "Price ($)", { required: true, type: "number", min: 0, step: "any" })}
                {text("area", "Area (square feet)", { required: true, type: "number", min: 0, step: "any" })}
              </div>
              {text("location", "Location", { required: true, maxLength: 300 })}
            </>
          )}

          {step === 1 && (
            <>
              <Options
                label="Property type" name="type" value={values.type} className="grid-cols-2 sm:grid-cols-4"
                options={types} onChange={(type) => set({ type })}
              />
              {values.type !== "land" && (
                <div className="grid grid-cols-2 gap-5">
                  {text("bedrooms", "Bedrooms", { type: "number", min: 0 })}
                  {text("bathrooms", "Bathrooms", { type: "number", min: 0, step: "any" })}
                </div>
              )}
              <Options
                label="Availability" name="availability" value={values.availability} className="grid-cols-3"
                options={(["available", "reserved", closed] as const).map((key) => [key, availabilityLabels[key]] as const)}
                onChange={(availability) => set({ availability })}
              />
            </>
          )}

          {step === 2 && (
            <>
              <label
                className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-haven-navy/20 bg-haven-mist/50 p-8 text-center transition-colors hover:border-haven-action hover:bg-haven-mist focus-within:border-haven-action"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => { event.preventDefault(); addImages(Array.from(event.dataTransfer.files)); }}
              >
                <ImagePlus className="mb-2 size-8 text-haven-action" />
                <span className="font-semibold text-haven-navy">Choose images or drop them here</span>
                <span className="text-sm text-haven-muted">JPG or PNG, up to 10 MB each. {kept.length + added.length} of {MAX_IMAGES} added.</span>
                <input
                  type="file" multiple accept="image/jpeg,image/png" className="sr-only"
                  onChange={(event) => { addImages(Array.from(event.target.files ?? [])); event.target.value = ""; }}
                />
              </label>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[...kept, ...added.map(({ url }) => url)].map((url, at) => (
                  <li key={url} className="relative">
                    <Image src={url} alt={"Image " + (at + 1)} width={240} height={180} className="aspect-4/3 w-full rounded-xl border border-haven-navy/10 object-cover" />
                    {at === 0 && <span className="absolute bottom-2 left-2 rounded-full bg-haven-navy/85 px-2.5 py-0.5 text-xs text-white">Main image</span>}
                    <button
                      type="button" aria-label={"Remove image " + (at + 1)}
                      className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow-md transition-colors hover:bg-red-600 hover:text-white"
                      onClick={() => {
                        if (at < kept.length) return setKept(kept.filter((image) => image !== url));
                        URL.revokeObjectURL(url);
                        setAdded(added.filter((image) => image.url !== url));
                      }}
                    >
                      <XIcon className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="property-description" className="text-haven-navy">Description *</Label>
                <Textarea
                  id="property-description" required autoFocus value={values.description} className={field + " min-h-28"}
                  onChange={(event) => set({ description: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="property-feature" className="text-haven-navy">Features</Label>
                <div className="flex gap-2">
                  <Input
                    id="property-feature" value={feature} placeholder="For example, Parking" className={field}
                    onChange={(event) => setFeature(event.target.value)}
                    onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addFeature(); } }}
                  />
                  <Button type="button" variant="outline" onClick={addFeature}><Plus /> Add</Button>
                </div>
                {features.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {features.map((name) => (
                      <li key={name} className="flex items-center gap-1.5 rounded-full bg-haven-action/10 py-1 pl-3 pr-1.5 text-sm text-haven-navy wrap-anywhere">
                        {name}
                        <button
                          type="button" aria-label={"Remove " + name} className="rounded-full p-0.5 hover:bg-haven-action/20"
                          onClick={() => setFeatures(features.filter((other) => other !== name))}
                        >
                          <XIcon className="size-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-haven-navy">Agent *</Label>
                {noAgents ? (
                  <p className="text-sm text-red-700">Agents could not be loaded. <button type="button" className="underline" onClick={refetch}>Try again</button></p>
                ) : (
                  <Choice
                    label="Agent" value={values.agent || "none"} className="w-full" onChange={(agent) => set({ agent: agent === "none" ? "" : agent })}
                    options={{
                      ...(!values.agent && { none: "Choose an agent" }),
                      ...Object.fromEntries((agents ?? []).map((agent) => [agent._id, agent.name + " · " + agent.email?.trim()])),
                    }}
                  />
                )}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-haven-navy">Project</Label>
                  <Choice
                    label="Project" value={values.project} className="w-full" onChange={(project) => set({ project })}
                    options={{
                      none: "Not part of a project",
                      ...(property?.project && { [property.project._id]: property.project.name }),
                      ...Object.fromEntries((projects?.data ?? []).map((project) => [project._id, project.name])),
                    }}
                  />
                </div>
                {text("unitNumber", "Unit number", { maxLength: 40, placeholder: "For example, A-502" })}
              </div>
            </>
          )}
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-haven-navy/10 p-5 sm:px-6">
          <Button type="button" variant="outline" className="h-11 rounded-xl px-6" disabled={saving} onClick={() => (step ? setStep(step - 1) : onDone())}>
            {step ? "Back" : "Cancel"}
          </Button>
          <Button key={last ? "save" : "next"} type="submit" className="h-11 rounded-xl px-6" disabled={saving}>
            {saving && <Loader2 className="animate-spin" />}
            {!last ? "Continue" : saving ? "Saving…" : property ? "Save Changes" : "Add Property"}
          </Button>
        </footer>
      </form>
    </>
  );
}

function Options<T extends string>({ label, name, value, options, onChange, className }: {
  label: string; name: string; value: T; className: string; onChange: (value: T) => void;
  options: readonly (readonly [value: T, label: string, icon?: React.ComponentType<{ className?: string }>])[];
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-haven-navy">{label}</legend>
      <div className={"grid gap-3 " + className}>
        {options.map(([key, title, Icon]) => (
          <label
            key={key}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-haven-navy/20 px-3 py-3 text-center text-sm font-medium text-haven-navy transition-colors hover:border-haven-action has-checked:border-haven-action has-checked:bg-haven-action/10 has-focus-visible:ring-2 has-focus-visible:ring-haven-action/50"
          >
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} className="sr-only" />
            {Icon && <Icon className="size-6 text-haven-action" />}
            {title}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
