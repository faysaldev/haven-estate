"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  Grid2X2,
  List,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import PublicPage from "@/src/components/Common/PublicPage";
import PropertyCard from "@/src/components/Property/PropertyCard";
import { Slider } from "@/src/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/src/components/ui/dialog";
import { useGetPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";
import { categories } from "@/src/components/home/categories";
import type { ListingsPage } from "@/lib/property";
import type { Property } from "@/src/utils/properties";
import styles from "@/src/components/home/home.module.css";
import { useMotion } from "@/src/components/home/useMotion";

const ceiling = 5000000;
const priceLabel = (price: number) =>
  price === ceiling ? "$5M+" : "$" + price.toLocaleString("en-US");
const types = [{ type: "", name: "All types" }, ...categories];
const statuses = [
  ["", "All"],
  ["sale", "For sale"],
  ["rent", "For rent"],
];
const availabilities = [
  ["", "Any"],
  ["available", "Available"],
  ["reserved", "Reserved"],
  ["sold", "Sold"],
  ["rented", "Rented"],
];
const pill = "haven-choice";
const round = "haven-choice size-11 !p-0";

export default function Listings({ initial }: { initial?: ListingsPage }) {
  const params = useSearchParams();
  const [list, setList] = useState(false);
  const search = params.get("search") || "";
  const type = params.get("type") || "";
  const status = params.get("status") || "";
  const availability = params.get("availability") || "";
  const min = Math.max(0, Math.min(ceiling, Number(params.get("minPrice")) || 0));
  const upper = Number(params.get("maxPrice") ?? ceiling);
  const max = Number.isFinite(upper) ? Math.min(ceiling, Math.max(min, upper)) : ceiling;
  const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
  const active = !!(type || status || availability || search || min || max < ceiling);

  function update(changes: Record<string, string | number>, paginate = false) {
    const query = new URLSearchParams(window.location.search);
    if (!paginate) query.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) query.set(key, String(value));
      else query.delete(key);
    }
    const href = query.size ? "/listings?" + query : "/listings";
    if (paginate) {
      window.history.pushState(null, "", href);
      document.getElementById("results")?.scrollIntoView();
    } else window.history.replaceState(null, "", href);
  }
  const reset = () => window.history.replaceState(null, "", "/listings");
  const {
    data: loaded,
    isFetching: fetching,
    isError,
    refetch,
  } = useGetPropertiesQuery({
    page,
    limit: 9,
    search: search || undefined,
    type: type || undefined,
    status: status || undefined,
    availability: availability || undefined,
    minPrice: min || undefined,
    maxPrice: max < ceiling ? max : undefined,
  });
  // The server sends the first results with the page.
  const data: ListingsPage | undefined = loaded ?? initial;
  const isFetching = fetching && (!!loaded || !initial);
  const homes: Property[] = data?.data ?? [];
  const pages = data?.pagination?.totalPages || 1;
  const total = data?.pagination?.totalItems ?? homes.length;
  const root = useRef<HTMLDivElement>(null);
  const shown = homes.map((home) => home._id).join();

  useMotion(root, ({ gsap }) => {
    const [hero] = gsap.utils.toArray<HTMLElement>("[data-motion=hero]");
    const leave = { start: 0, end: () => hero.offsetHeight, scrub: 0.6, invalidateOnRefresh: true };
    gsap.to(hero.querySelector("img"), {
      scale: 1.35,
      transformOrigin: "60% 20%",
      ease: "none",
      scrollTrigger: leave,
    });
  });

  // Results a visitor can already see never move or hide. The ones further down arrive once.
  useMotion(
    root,
    ({ gsap, ScrollTrigger }) => {
      const cards = gsap.utils
        .toArray<HTMLElement>(`.${styles.listing}`)
        .filter((card) => card.getBoundingClientRect().top > window.innerHeight);
      gsap.set(cards, { y: 90, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "clamp(top 96%)",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }),
      });
    },
    shown && shown + list,
  );
  const options = types.map((item) => (
    <button
      type="button"
      key={item.type}
      className={pill}
      aria-pressed={type === item.type}
      onClick={() => update({ type: item.type })}
    >
      {item.name}
    </button>
  ));
  const saleOptions = statuses.map(([value, label]) => (
    <button
      type="button"
      key={label}
      className={pill}
      aria-pressed={status === value}
      onClick={() => update({ status: value })}
    >
      {label}
    </button>
  ));
  return (
    <PublicPage overlay>
      <div ref={root}>
        <section
          data-motion="hero"
          className="relative isolate overflow-hidden bg-haven-deep text-white"
        >
          <Image
            src="/home/residence.webp"
            alt="Modern white apartment building with glass balconies"
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover object-[58%_44%]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#083764]/90 via-haven-deep/40 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-haven-navy/50 to-transparent to-45%" />
          <div className="haven-wrap pb-10 pt-32 sm:pb-14 lg:pt-40">
            <h1 className="haven-title drop-shadow-sm">Properties</h1>
            <form
              role="search"
              className="mt-7 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 text-haven-navy focus-within:ring-4 focus-within:ring-sky-300"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("results")?.scrollIntoView();
              }}
            >
              <Search size={21} className="shrink-0" />
              <input
                type="search"
                aria-label="Search properties"
                placeholder="Location or keyword"
                value={search}
                onChange={(e) => update({ search: e.target.value })}
                className="min-w-0 flex-1 text-base outline-none! shadow-none!"
              />
              <button className={styles.button} aria-label="Show search results">
                <span className="hidden sm:inline">Search</span>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </section>
        <section className="haven-wrap pb-16" id="results" aria-label="Property results">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-haven-navy/15 py-6">
            <div className="flex flex-wrap gap-1 sm:gap-2" role="group" aria-label="Listing status">
              {saleOptions}
            </div>
            <div className="hidden flex-wrap gap-2 lg:flex" role="group" aria-label="Property type">
              {options}
            </div>
            <Dialog>
              <DialogTrigger className={pill}>
                <SlidersHorizontal size={17} />
                Filters
                {(min > 0 || max < ceiling || type || availability) && (
                  <span className="size-2 rounded-full bg-glass-blue" />
                )}
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[90dvh] overflow-y-auto rounded-3xl border-0 bg-white text-haven-navy sm:p-8"
              >
                <DialogTitle className="text-3xl font-medium tracking-tight">Filters</DialogTitle>
                <fieldset>
                  <legend className="mb-3">Listing status</legend>
                  <div className="flex flex-wrap gap-2">{saleOptions}</div>
                </fieldset>
                <fieldset>
                  <legend className="mb-3">Property type</legend>
                  <div className="flex flex-wrap gap-2">{options}</div>
                </fieldset>
                <fieldset>
                  <legend className="mb-3">Availability</legend>
                  <div className="flex flex-wrap gap-2">
                    {availabilities.map(([value, label]) => (
                      <button
                        type="button"
                        key={label}
                        className={pill}
                        aria-pressed={availability === value}
                        onClick={() => update({ availability: value })}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Price range</legend>
                  <Slider
                    className="my-4 px-2"
                    min={0}
                    max={ceiling}
                    step={100000}
                    value={[min, max]}
                    onValueChange={([a, b]) =>
                      update({ minPrice: a, maxPrice: b === ceiling ? "" : String(b) })
                    }
                  />
                  <div className="flex justify-between text-sm">
                    <span>{priceLabel(min)}</span>
                    <span>{priceLabel(max)}</span>
                  </div>
                </fieldset>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <button className="cursor-pointer underline underline-offset-4" onClick={reset}>
                    Reset filters
                  </button>
                  <DialogClose className={styles.button}>Show results</DialogClose>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 py-5">
            <div role="status" className="flex flex-wrap items-center gap-3">
              {isFetching
                ? "Searching…"
                : isError
                  ? ""
                  : total + " " + (total === 1 ? "property" : "properties")}
              {type && <span className="capitalize lg:hidden">{type}</span>}
              {availability && <span className="capitalize">{availability}</span>}
              {!!(min || max < ceiling) && (
                <span>
                  {priceLabel(min)} – {priceLabel(max)}
                </span>
              )}
              {active && (
                <button
                  className="text-sm text-haven-deep underline underline-offset-4"
                  onClick={reset}
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                className={round}
                aria-label="Grid view"
                aria-pressed={!list}
                onClick={() => setList(false)}
              >
                <Grid2X2 size={18} />
              </button>
              <button
                className={round}
                aria-label="List view"
                aria-pressed={list}
                onClick={() => setList(true)}
              >
                <List size={19} />
              </button>
            </div>
          </div>
          {isError ? (
            <div className="haven-empty" role="alert">
              We couldn’t load the properties.
              <button className={styles.button} onClick={() => refetch()}>
                Retry
              </button>
            </div>
          ) : !data && isFetching ? (
            <div className={styles.grid}>
              {[1, 2, 3].map((n) => (
                <div
                  className="aspect-square rounded-3xl bg-haven-mist motion-safe:animate-pulse"
                  key={n}
                />
              ))}
            </div>
          ) : !homes.length ? (
            <div className="haven-empty">
              <h2>No properties found</h2>
              <p>Try another location or a wider price range.</p>
              <button onClick={reset} className={styles.button}>
                Reset filters
              </button>
            </div>
          ) : (
            <div
              aria-busy={isFetching}
              className={styles.results + " " + (list ? styles.rows + " grid gap-5" : styles.grid)}
            >
              {homes.map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
          )}
          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
              <button
                className={round}
                aria-label="Previous page"
                disabled={page === 1}
                onClick={() => update({ page: page - 1 }, true)}
              >
                <ChevronLeft />
              </button>
              {Array.from(new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages]))
                .filter((n) => n > 0 && n <= pages)
                .map((n, i, nums) => (
                  <div key={n} className="flex items-center gap-2">
                    {i > 0 && nums[i - 1] < n - 1 && <span>…</span>}
                    <button
                      className={round}
                      aria-current={page === n ? "page" : undefined}
                      onClick={() => update({ page: n }, true)}
                    >
                      {n}
                    </button>
                  </div>
                ))}
              <button
                className={round}
                aria-label="Next page"
                disabled={page >= pages}
                onClick={() => update({ page: page + 1 }, true)}
              >
                <ChevronRight />
              </button>
            </nav>
          )}
        </section>
      </div>
    </PublicPage>
  );
}
