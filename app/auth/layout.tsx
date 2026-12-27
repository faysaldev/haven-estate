import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import AuthScene from "@/src/components/Auth/AuthScene";
import styles from "@/src/components/Auth/auth.module.css";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <AuthScene />
      <main className={styles.main}>
        <nav aria-label="Site navigation" className={styles.navigation}>
          <Link href="/">
            <ArrowLeft size={17} /> Back home
          </Link>
          <Link href="/contact">
            Contact us <ArrowUpRight size={16} />
          </Link>
        </nav>
        <div className={styles.content}>{children}</div>
        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Haven Estate</span>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-conditions">Terms</Link>
        </footer>
      </main>
    </div>
  );
}
