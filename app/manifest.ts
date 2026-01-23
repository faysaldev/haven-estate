import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Haven Estates - Premium Real Estate Properties",
    short_name: "Haven Estates",
    description:
      "Find your dream property with Haven Estates. Premium houses, apartments, condos, and land for sale and rent in Bangladesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#235C47",
    orientation: "portrait-primary",
    scope: "/",
    lang: "en",
    categories: ["real estate", "property", "business", "lifestyle"],
    icons: [
      {
        src: "/icons/icon-72x72.png",
        sizes: "72x72",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-96x96.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-128x128.png",
        sizes: "128x128",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-144x144.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-152x152.png",
        sizes: "152x152",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-384x384.png",
        sizes: "384x384",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/home.png",
        sizes: "1280x720",
        type: "image/png",
      },
      {
        src: "/screenshots/listings.png",
        sizes: "1280x720",
        type: "image/png",
      },
    ],
    shortcuts: [
      {
        name: "Browse Properties",
        short_name: "Properties",
        description: "View all property listings",
        url: "/listings",
        icons: [{ src: "/icons/icon-96x96.png", sizes: "96x96" }],
      },
      {
        name: "Contact Us",
        short_name: "Contact",
        description: "Get in touch with Haven Estates",
        url: "/contact",
        icons: [{ src: "/icons/icon-96x96.png", sizes: "96x96" }],
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
