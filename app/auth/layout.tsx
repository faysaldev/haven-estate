import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-white text-haven-navy lg:grid-cols-2">
      <aside className="sticky top-0 isolate hidden h-dvh flex-col justify-between overflow-hidden bg-haven-navy p-[4vw] text-white lg:flex">
        <Image
          src="/home/apartment.webp"
          fill
          preload
          alt="Apartment building with green balconies"
          sizes="50vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-haven-navy/60 via-transparent to-haven-navy/90" />
        <Link href="/" className="w-fit">
          <BrandLogo inverted className="w-56" />
        </Link>
        <div>
          <p className="max-w-lg text-[clamp(3rem,5vw,6rem)] leading-none tracking-[-.06em] text-balance">
            Your next home starts here.
          </p>
          <Link
            href="/listings"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/70 bg-haven-navy/30 px-5 py-3 text-sm backdrop-blur-md hover:bg-haven-navy"
          >
            <ArrowLeft size={16} />
            Browse properties
          </Link>
        </div>
      </aside>
      <main className="flex min-w-0 flex-col gap-10 px-6 py-7 sm:px-12">
        <div className="flex items-center justify-between gap-4 lg:hidden">
          <Link href="/">
            <BrandLogo className="w-36" />
          </Link>
          <Link href="/" className="text-sm">
            Back home
          </Link>
        </div>
        <div className="haven-auth mx-auto my-auto w-full max-w-md">{children}</div>
        <nav
          aria-label="More links"
          className="flex flex-wrap justify-center gap-6 text-sm text-haven-muted"
        >
          <Link href="/">Home</Link>
          <Link href="/listings">Properties</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </main>
    </div>
  );
}
