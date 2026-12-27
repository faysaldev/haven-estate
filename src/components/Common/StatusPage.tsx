import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export default function StatusPage({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-10 bg-haven-mist px-4 py-12 text-center text-haven-navy">
      <Link href="/">
        <BrandLogo className="w-52" />
      </Link>
      <div className="w-full max-w-2xl rounded-3xl border border-haven-navy/10 bg-white p-6 sm:p-12">
        {children}
      </div>
    </main>
  );
}
