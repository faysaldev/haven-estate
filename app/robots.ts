import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// One rule for every crawler, AI search included. Pages under /auth and /bookings carry "noindex" instead,
// which crawlers can only obey if they are allowed to read it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/buyer", "/receipts/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
