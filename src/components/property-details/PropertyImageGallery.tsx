"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "../ui/dialog";
import styles from "../home/home.module.css";
import type { Property } from "@/src/utils/properties";

function Photo({
  src,
  alt,
  sizes,
  contain = false,
  preload = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  contain?: boolean;
  preload?: boolean;
}) {
  const [failed, setFailed] = useState("");
  if (src === failed)
    return (
      <span className="absolute inset-0 grid place-items-center bg-haven-mist text-xs text-haven-muted">
        Photo unavailable
      </span>
    );
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      loading={preload ? undefined : "eager"}
      onError={() => setFailed(src)}
      className={contain ? "object-contain" : "object-cover"}
    />
  );
}

export function PropertyImageGallery({ property }: { property: Property }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(0);
  const photos = property.images?.length ? property.images : property.image ? [property.image] : [];
  const count = photos.length;
  if (!count) return <div className="haven-empty">No photos available</div>;
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const thumbs = (modal = false) => (
    <div
      data-motion={modal ? undefined : "thumbs"}
      className={
        modal
          ? "flex max-w-full gap-3 overflow-x-auto p-1"
          : "flex gap-2 overflow-x-auto px-1 py-2.5 sm:gap-3"
      }
    >
      {photos.map((src, i) => (
        <button
          key={i}
          type="button"
          aria-label={"Select photo " + (i + 1)}
          aria-pressed={index === i}
          onClick={() => setIndex(i)}
          className="relative h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl opacity-75 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-glass-blue aria-pressed:ring-offset-2 sm:h-20 sm:w-28"
        >
          <Photo src={src} alt="" sizes="112px" />
        </button>
      ))}
    </div>
  );
  const controls = count > 1 && (
    <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-6">
      {[-1, 1].map((d) => (
        <button
          key={d}
          className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full bg-white text-haven-navy shadow-sm hover:bg-haven-navy hover:text-white"
          aria-label={d < 0 ? "Previous image" : "Next image"}
          onClick={() => step(d)}
        >
          {d < 0 ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
        </button>
      ))}
    </div>
  );
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const distance = touch.current - e.changedTouches[0].clientX;
      if (Math.abs(distance) > 50) step(Math.sign(distance));
    },
  };
  const counter = (
    <span
      aria-live="polite"
      className="rounded-full bg-haven-navy/75 px-3 py-2 text-sm text-white backdrop-blur-md"
    >
      {index + 1} / {count}
    </span>
  );
  return (
    <Dialog>
      <div
        {...swipe}
        data-motion="gallery"
        className={
          styles.frame +
          " relative h-[clamp(310px,39vw,720px)] overflow-hidden rounded-3xl bg-haven-mist"
        }
      >
        <DialogTrigger
          className="absolute inset-0 size-full cursor-zoom-in"
          aria-label="View all photos"
        >
          <span className={styles.doorway + " absolute inset-0"}>
            <Photo
              key={photos[index]}
              src={photos[index]}
              alt={property.title}
              sizes="92vw"
              preload={index === 0}
            />
          </span>
          <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm text-haven-navy">
            <Expand size={16} />
            View all photos
          </span>
        </DialogTrigger>
        <div className="pointer-events-none absolute bottom-6 left-4">{counter}</div>
        {controls}
      </div>
      {count > 1 && thumbs()}
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="h-dvh grid-cols-[minmax(0,1fr)] max-w-none! grid-rows-[auto_minmax(0,1fr)_auto] gap-3 rounded-none border-0 bg-[#07192c] p-3 text-white sm:p-5"
      >
        <div className="flex min-w-0 items-center justify-between gap-4">
          <DialogTitle className="min-w-0 flex-1 truncate">{property.title}</DialogTitle>
          {counter}
          <DialogClose
            aria-label="Close gallery"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/15"
          >
            <X />
          </DialogClose>
        </div>
        <div {...swipe} className="relative min-w-0">
          <Photo
            src={photos[index]}
            alt={property.title + " – photo " + (index + 1)}
            sizes="100vw"
            contain
          />
          {controls}
        </div>
        <div className="flex min-w-0 justify-center">{thumbs(true)}</div>
      </DialogContent>
    </Dialog>
  );
}
