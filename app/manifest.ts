import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Haven Estate",
    short_name: "Haven Estate",
    description:
      "Find your dream property with Haven Estate. Premium houses, apartments, condos, and land for sale and rent in Bangladesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#007CDB",
    orientation: "portrait-primary",
    scope: "/",
    lang: "en",
    categories: ["real estate", "property", "business", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Browse Properties",
        short_name: "Properties",
        description: "View all property listings",
        url: "/listings",
        icons: [{ src: "/icons/icon-96.png", sizes: "96x96", type: "image/png" }],
      },
      {
        name: "Contact Us",
        short_name: "Contact",
        description: "Get in touch with Haven Estate",
        url: "/contact",
        icons: [{ src: "/icons/icon-96.png", sizes: "96x96", type: "image/png" }],
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
