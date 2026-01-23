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
        src: "/cta.jpg",
        sizes: "any",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: "/cta.jpg",
        sizes: "192x192",
        type: "image/jpeg",
        purpose: "maskable",
      },
      {
        src: "/cta.jpg",
        sizes: "512x512",
        type: "image/jpeg",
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
        icons: [{ src: "/cta.jpg", sizes: "96x96" }],
      },
      {
        name: "Contact Us",
        short_name: "Contact",
        description: "Get in touch with Haven Estates",
        url: "/contact",
        icons: [{ src: "/cta.jpg", sizes: "96x96" }],
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
