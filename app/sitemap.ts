import type { MetadataRoute } from "next";
import { apiBase } from "@/lib/session";
import { siteUrl } from "@/lib/seo";

// Built again every hour, also when the API was offline the last time.
export const revalidate = 3600;

async function getProperties() {
  const found = new Map<string, string | undefined>();
  try {
    for (let page = 1; ; page++) {
      const response = await fetch(new URL(`properties?page=${page}&limit=100`, apiBase()), { next: { revalidate: 3600 } });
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
