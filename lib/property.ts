import { cache } from "react";
import { apiBase } from "@/lib/session";
import type { Property } from "@/src/utils/properties";

/** Reads a listing on the server, without counting a view. Null means it does not exist, undefined that the API gave no answer. */
export const getProperty = cache(async (id: string): Promise<Property | null | undefined> => {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  try {
    const response = await fetch(new URL(`properties/${id}?countView=false`, apiBase()), { cache: "no-store" });
    if (response.status === 404) return null;
    if (response.ok) return (await response.json()).data ?? undefined;
  } catch {
    // The page loads it again in the browser.
  }
  return undefined;
});

export interface ListingsPage {
  data: Property[];
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}
const filters = ["page", "search", "type", "status", "availability", "minPrice", "maxPrice"];

/** The first listings for a search, so the page arrives with them instead of loading them afterwards. */
export async function getListings(params: Record<string, string | string[] | undefined>): Promise<ListingsPage | undefined> {
  try {
    const url = new URL("properties?limit=9", apiBase());
    for (const key of filters) {
      const value = params[key];
      if (typeof value === "string" && value) url.searchParams.set(key, value);
    }
    const response = await fetch(url, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (response.ok) return (await response.json()).data;
  } catch {
    // The page loads them again in the browser.
  }
  return undefined;
}
