"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import styles from "./home.module.css";
import { categories } from "./categories";

export function CategoryLinks() {
  return <div className={styles.filters}>
    {categories.map(({ name, type }) => <Link href={`/listings?type=${type}`} key={type}>{name}</Link>)}
  </div>;
}

function SearchForm() {
  const router = useRouter();
  const params = useSearchParams();
  return (
    <form role="search" className={styles.searchForm} onSubmit={e => {
      e.preventDefault();
      const query = String(new FormData(e.currentTarget).get("search") ?? "").trim();
      router.push(query ? `/listings?search=${encodeURIComponent(query)}` : "/listings");
    }}>
      <Search size={19} aria-hidden />
      <input type="search" name="search" aria-label="Search by location, property type, or keyword" placeholder="Location, type or keyword" value={params.get("search") ?? ""} onChange={e => {
        const url = new URL(window.location.href);
        if (e.target.value) url.searchParams.set("search", e.target.value);
        else url.searchParams.delete("search");
        window.history.replaceState(null, "", url);
      }} />
      <button type="submit" className={styles.button}>Search</button>
    </form>
  );
}

export function PropertySearch() {
  return <Suspense fallback={<div className="h-14" />}><SearchForm /></Suspense>;
}
