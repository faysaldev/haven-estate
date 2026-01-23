import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/buyer/",
          "/auth/",
          "/_next/",
          "/bookings/",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        // AI crawlers - allow for better AI search visibility
        userAgent: "GPTBot",
        allow: ["/", "/listings/", "/about", "/contact"],
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/listings/", "/about", "/contact"],
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        userAgent: "Claude-Web",
        allow: ["/", "/listings/", "/about", "/contact"],
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        userAgent: "Anthropic-AI",
        allow: ["/", "/listings/", "/about", "/contact"],
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/listings/", "/about", "/contact"],
        disallow: ["/api/", "/admin/", "/buyer/", "/auth/", "/bookings/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
