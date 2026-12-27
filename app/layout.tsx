import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/src/Provider/ReduxProvider";
import { GlobalLoginToast } from "@/src/components/GlobalLoginToast";
import Preloader from "@/src/components/Common/Preloader";
import {
  OrganizationJsonLd,
  WebsiteJsonLd,
  LocalBusinessJsonLd,
} from "@/src/components/SEO/JsonLd";

const spaceGrotest = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Haven Estate | Premium Real Estate Properties in Bangladesh",
    template: "%s | Haven Estate",
  },
  description:
    "Discover exceptional homes and investment opportunities with Haven Estate. Bangladesh's premier real estate platform for houses, apartments, condos, and land. Find your dream property today!",
  applicationName: "Haven Estate",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  keywords: [
    "real estate Bangladesh",
    "property for sale Bangladesh",
    "homes for sale Dhaka",
    "apartments for rent Bangladesh",
    "luxury properties Bangladesh",
    "buy house Bangladesh",
    "rent apartment Dhaka",
    "real estate investment Bangladesh",
    "condos for sale",
    "land for sale Bangladesh",
    "Haven Estate",
    "property listings",
    "house hunting",
    "dream home",
    "premium properties",
    "বাংলাদেশ রিয়েল এস্টেট",
    "ঢাকা বাড়ি বিক্রয়",
  ],
  authors: [
    { name: "Haven Estate", url: siteUrl },
    { name: "Faysal Mridha", url: "https://linkedin.com/in/faysaldev" },
  ],
  creator: "Haven Estate",
  publisher: "Haven Estate",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Haven Estate | Premium Real Estate Properties in Bangladesh",
    description:
      "Find your dream property with Haven Estate. Bangladesh's leading real estate platform offering houses, apartments, condos, and land for sale and rent.",
    url: siteUrl,
    siteName: "Haven Estate",
    images: [
      {
        url: `${siteUrl}/social/home.png`,
        width: 1200,
        height: 630,
        alt: "Haven Estate – Homes for sale and rent in Bangladesh",
        type: "image/png",
      },
      {
        url: `${siteUrl}/social/square.png`,
        width: 1200,
        height: 1200,
        alt: "Haven Estate Logo",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
    countryName: "Bangladesh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haven Estate | Premium Real Estate Properties",
    description:
      "Find your dream property with Haven Estate. Houses, apartments, condos & land for sale and rent in Bangladesh.",
    images: [`${siteUrl}/social/twitter.png`],
    creator: "@faysaldev",
    site: "@HavenEstates",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": siteUrl,
      "en-BD": siteUrl,
    },
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION || "your-google-verification-code",
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_VERIFICATION,
    other: {
      "msvalidate.01": process.env.BING_VERIFICATION || "",
      "facebook-domain-verification": process.env.FACEBOOK_VERIFICATION || "",
    },
  },
  category: "real estate",
  classification: "Business",
  other: {
    "geo.region": "BD",
    "geo.placename": "Dhaka, Bangladesh",
    "geo.position": "23.8103;90.4125",
    ICBM: "23.8103, 90.4125",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Haven Estate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#007CDB" />
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://haven-server.vercel.app" />

        {/* DNS Prefetch for third-party resources */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className={`${spaceGrotest.className} ${spaceGrotest.variable} antialiased`}>
        {/* JSON-LD Structured Data for SEO */}
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        <LocalBusinessJsonLd />

        <Preloader />
        <ReduxProvider>
          {children}
          <GlobalLoginToast />
        </ReduxProvider>
      </body>
    </html>
  );
}
