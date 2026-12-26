import { apiBase } from "@/lib/session";
import { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

async function getPropertyIds(): Promise<string[]> {
  const ids = new Set<string>();
  try {
    let page = 1;
    while (true) {
      const url = new URL(`properties?page=${page}&limit=100`, apiBase());
      const response = await fetch(url, { next: { revalidate: 3600 } });
      if (!response.ok) break;
      const { data } = await response.json();
      if (!Array.isArray(data?.data) || !data.data.length) break;
      const previousSize = ids.size;
      for (const property of data.data) {
        if (typeof property._id === "string") ids.add(property._id);
      }
      if (ids.size === previousSize || !(page < data.pagination?.totalPages)) break;
      page++;
    }
  } catch {
    // Static pages and already loaded listings remain available if the API is offline.
  }
  return [...ids];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/listings`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Dynamic property pages
  const propertyIds = await getPropertyIds();
  const propertyPages: MetadataRoute.Sitemap = propertyIds.map((id) => ({
    url: `${baseUrl}/listings/${id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...propertyPages];
}
