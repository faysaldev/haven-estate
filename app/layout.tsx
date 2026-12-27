import type { Metadata, Viewport } from "next";
import "./globals.css";
import ReduxProvider from "@/src/Provider/ReduxProvider";
import { GlobalLoginToast } from "@/src/components/GlobalLoginToast";
import Preloader from "@/src/components/Common/Preloader";
import CookieNotice from "@/src/components/Common/CookieNotice";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/src/components/SEO/JsonLd";
import { pageMeta, siteName, siteUrl } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#007CDB" },
    { media: "(prefers-color-scheme: dark)", color: "#102F50" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light",
};

// What a page shows when it does not say otherwise. Canonical addresses belong to the pages themselves.
const { description, openGraph, twitter } = pageMeta({
  title: "Homes for Sale & Rent in Bangladesh",
  description: "Houses, apartments, condos and land for sale and rent in Bangladesh.",
  path: "/", image: "home", twitterImage: "twitter", alt: "Haven Estate – Homes for sale and rent in Bangladesh",
});
const { GOOGLE_SITE_VERIFICATION: google, YANDEX_VERIFICATION: yandex, BING_VERIFICATION: bing, FACEBOOK_VERIFICATION: facebook } = process.env;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Homes for Sale & Rent in Bangladesh | ${siteName}`, template: `%s | ${siteName}` },
  description,
  applicationName: siteName,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/icons/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph,
  twitter,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  verification: {
    google,
    yandex,
    other: {
      ...(bing && { "msvalidate.01": bing }),
      ...(facebook && { "facebook-domain-verification": facebook }),
    },
  },
  category: "real estate",
  appleWebApp: { capable: true, title: siteName, statusBarStyle: "black-translucent" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The preloader marks <html> before React starts.
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#007CDB" />
      </head>
      <body className="antialiased">
        {/* JSON-LD Structured Data for SEO */}
        <OrganizationJsonLd />
        <WebsiteJsonLd />

        <Preloader />
        <ReduxProvider>
          {children}
          <GlobalLoginToast />
        </ReduxProvider>
        <CookieNotice />
      </body>
    </html>
  );
}
