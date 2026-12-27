import type { MetadataRoute } from "next";
import { apiBase } from "@/lib/session";
import { siteUrl } from "@/lib/seo";

// Always lists the current properties. The API keeps them in its own cache.
export const dynamic = "force-dynamic";

async function getProperties() {
  const found = new Map<string, string | undefined>();
  try {
    for (let page = 1; ; page++) {
      const response = await fetch(new URL(`properties?page=${page}&limit=100`, apiBase()), { cache: "no-store" });
      if (!response.ok) break;
      const { data } = await response.json();
      if (!Array.isArray(data?.data) || !data.data.length) break;
      const before = found.size;
      for (const { _id, updatedAt, createdAt } of data.data) {
        if (typeof _id === "string") found.set(_id, updatedAt ?? createdAt);
      }
      if (found.size === before || !(page < data.pagination?.totalPages)) break;
    }
  } catch {
    // Static pages and already loaded listings remain available if the API is offline.
  }
  return [...found];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...["", "/listings", "/about", "/contact", "/privacy-policy", "/terms-conditions"].map((path) => ({ url: siteUrl + path })),
    ...(await getProperties()).map(([id, lastModified]) => ({ url: `${siteUrl}/listings/${id}`, lastModified })),
  ];
}
