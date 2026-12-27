"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, RefreshCw, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";

// The API accepts the same files.
const isImage = ({ name, type, size }: File) =>
  ["image/jpeg", "image/png"].includes(type) && /\.(jpe?g|png)$/i.test(name) && size <= 10 * 1024 * 1024;

/** Choose images or drop them on the box. Only usable images reach `onImages`. */
export function Dropzone({ id, multiple, note, className, children, onImages }: {
  id?: string; multiple?: boolean; note?: string; className?: string; children?: React.ReactNode; onImages: (images: File[]) => void;
}) {
  const [over, setOver] = useState(false);

  // A file dropped beside the box would otherwise open in the tab and lose the form.
  useEffect(() => {
    const ignore = (event: DragEvent) => { if (event.dataTransfer?.types.includes("Files")) event.preventDefault(); };
    window.addEventListener("dragover", ignore);
    window.addEventListener("drop", ignore);
    return () => {
      window.removeEventListener("dragover", ignore);
      window.removeEventListener("drop", ignore);
    };
  }, []);

  const add = (files: File[]) => {
    const images = files.filter(isImage);
    if (images.length < files.length) toast.error("Only JPG and PNG images up to 10 MB can be added.");
    else if (!multiple && images.length > 1) toast.info("Only the first image is used.");
    if (images.length) onImages(multiple ? images : images.slice(0, 1));
  };

  return (
    <label
      data-over={over || undefined}
      className={cn(
        "flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-haven-navy/20 bg-haven-mist/50 p-8 text-center transition-colors",
        "hover:border-haven-action hover:bg-haven-mist focus-within:border-haven-action focus-within:ring-2 focus-within:ring-glass-blue/20",
        over && "border-haven-action bg-haven-action/10",
        className,
      )}
      onDragOver={(event) => { event.preventDefault(); setOver(true); }}
      onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(event) => { event.preventDefault(); setOver(false); add(Array.from(event.dataTransfer.files)); }}
    >
      {children ?? (
        <>
          <ImagePlus className="mb-2 size-8 text-haven-action" />
          <span className="font-semibold text-haven-navy">
            {over ? "Drop to add" : multiple ? "Choose images or drop them here" : "Choose an image or drop it here"}
          </span>
          <span className="text-sm text-haven-muted">JPG or PNG, up to 10 MB{multiple && " each"}.{note && " " + note}</span>
        </>
      )}
      <input
        id={id} type="file" multiple={multiple} accept="image/jpeg,image/png" className="sr-only"
        onChange={(event) => { add(Array.from(event.target.files ?? [])); event.target.value = ""; }}
      />
    </label>
  );
}

const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1024 / 1024).toFixed(1) + " MB";

/** One image with a preview. `saved` is the image already stored, if any. */
export function ImageField({ id, saved, disabled, onChange }: {
  id: string; saved?: string; disabled?: boolean; onChange: (file?: File) => void;
}) {
  const [chosen, setChosen] = useState<{ file: File; url: string }>();
  const preview = useRef<string>(undefined);
  useEffect(() => () => { if (preview.current) URL.revokeObjectURL(preview.current); }, []);

  const choose = (file?: File) => {
    if (preview.current) URL.revokeObjectURL(preview.current);
    preview.current = file && URL.createObjectURL(file);
    setChosen(file && { file, url: preview.current! });
    onChange(file);
  };

  const shown = chosen?.url ?? saved;
  if (!shown) return <Dropzone id={id} onImages={([file]) => choose(file)} />;
  return (
    <div className="overflow-hidden rounded-xl border border-haven-navy/10">
      <Dropzone
        id={id} onImages={([file]) => choose(file)}
        className={cn("group relative block h-48 rounded-none border-0 p-0 focus-within:ring-inset", disabled && "pointer-events-none")}
      >
        <Image src={shown} alt="Cover image" fill sizes="(max-width: 640px) 100vw, 640px" className="object-cover" />
        <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-haven-navy shadow-sm transition-colors group-hover:bg-haven-action group-hover:text-white group-data-over:bg-haven-action group-data-over:text-white">
          <RefreshCw className="size-4" /> Replace
        </span>
      </Dropzone>
      <div className="flex min-h-14 items-center justify-between gap-3 bg-haven-mist px-4 py-2 text-sm">
        <p className="min-w-0 truncate text-haven-navy">
          {chosen ? <>{chosen.file.name} <span className="text-haven-muted">· {fileSize(chosen.file.size)}</span></> : "Current cover image"}
        </p>
        {chosen && (
          <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={() => choose()}>
            {saved ? <><Undo2 /> Keep Current</> : <><Trash2 /> Remove</>}
          </Button>
        )}
      </div>
    </div>
  );
}
