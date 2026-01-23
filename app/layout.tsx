import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/src/Provider/ReduxProvider";
import { GlobalLoginToast } from "@/src/components/GlobalLoginToast";
import Preloader from "@/src/components/Common/Preloader";
import {
  OrganizationJsonLd,
  WebsiteJsonLd,
  LocalBusinessJsonLd,
} from "@/src/components/SEO/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#235C47" },
    { media: "(prefers-color-scheme: dark)", color: "#1a4a38" },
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
    default: "Haven Estates | Premium Real Estate Properties in Bangladesh",
    template: "%s | Haven Estates",
  },
  description:
    "Discover exceptional homes and investment opportunities with Haven Estates. Bangladesh's premier real estate platform for houses, apartments, condos, and land. Find your dream property today!",
  applicationName: "Haven Estates",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/icons/safari-pinned-tab.svg", color: "#235C47" },
    ],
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
    "Haven Estates",
    "property listings",
    "house hunting",
    "dream home",
    "premium properties",
    "বাংলাদেশ রিয়েল এস্টেট",
    "ঢাকা বাড়ি বিক্রয়",
  ],
  authors: [
    { name: "Haven Estates", url: siteUrl },
    { name: "Faysal Mridha", url: "https://linkedin.com/in/faysaldev" },
  ],
  creator: "Haven Estates",
  publisher: "Haven Estates",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Haven Estates | Premium Real Estate Properties in Bangladesh",
    description:
      "Find your dream property with Haven Estates. Bangladesh's leading real estate platform offering houses, apartments, condos, and land for sale and rent.",
    url: siteUrl,
    siteName: "Haven Estates",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Haven Estates - Find Your Dream Property",
        type: "image/jpeg",
      },
      {
        url: `${siteUrl}/og-image-square.jpg`,
        width: 600,
        height: 600,
        alt: "Haven Estates Logo",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
    countryName: "Bangladesh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haven Estates | Premium Real Estate Properties",
    description:
      "Find your dream property with Haven Estates. Houses, apartments, condos & land for sale and rent in Bangladesh.",
    images: [`${siteUrl}/twitter-image.jpg`],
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
    google: process.env.GOOGLE_SITE_VERIFICATION || "your-google-verification-code",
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
    "apple-mobile-web-app-title": "Haven Estates",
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
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://haven-server.vercel.app" />

        {/* DNS Prefetch for third-party resources */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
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
