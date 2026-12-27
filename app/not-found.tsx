import Link from "next/link";
import StatusPage from "@/src/components/Common/StatusPage";
import styles from "@/src/components/home/home.module.css";

export const metadata = { title: "Page Not Found" };

export default function NotFoundPage() {
  return (
    <StatusPage>
      <p className="text-8xl tracking-tighter text-haven-action">404</p>
      <h1 className="mt-6 text-4xl tracking-tight">Page not found</h1>
      <p className="my-6 text-haven-muted">
        This page may have moved or the link may be out of date.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className={styles.button}>
          Go home
        </Link>
        <Link href="/listings" className="haven-choice">
          Properties
        </Link>
        <Link href="/auth/signin" className="haven-choice">
          Sign in
        </Link>
      </div>
    </StatusPage>
  );
}
