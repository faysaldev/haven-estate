"use client";

import { useEffect } from "react";
import Link from "next/link";
import StatusPage from "@/src/components/Common/StatusPage";
import styles from "@/src/components/home/home.module.css";

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => console.error(error), [error]);
  return (
    <StatusPage>
      <h1 className="text-4xl tracking-tight">Something went wrong</h1>
      <p className="my-6 text-haven-muted">The page could not be shown. Try again, or come back in a few minutes.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className={styles.button} onClick={() => window.location.reload()}>
          Try again
        </button>
        <Link href="/" className="haven-choice">
          Go home
        </Link>
      </div>
    </StatusPage>
  );
}
