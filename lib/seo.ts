import type { Metadata } from "next";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app").replace(/\/$/, "");
export const siteName = "Haven Estate";

/** Title, description, canonical address and share previews for one public page. */
export function pageMeta({ title, description, path, image, twitterImage = image, alt }: {
  title: string; description: string; path: string; image: string; twitterImage?: string; alt: string;
}): Metadata {
  const shared = `${title} | ${siteName}`;
  return {
    title: { absolute: shared },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shared, description, url: path, siteName, locale: "en_US", type: "website",
      images: [{ url: `/social/${image}.png`, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title: shared, description, images: [{ url: `/social/${twitterImage}.png`, alt }] },
  };
}

/** For signed-in and one-time pages, which do not belong in search results. */
export const privateMeta = (title: string): Metadata => ({ title, robots: { index: false, follow: false } });
