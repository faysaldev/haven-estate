import type { ReactNode } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowUpRight, Loader2 } from "lucide-react";
import styles from "./auth.module.css";

export function AuthPanel({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className={styles.panel}>
      <header>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {children}
      <div className={styles.alternate}>{footer}</div>
    </div>
  );
}

export function AuthError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div role="alert" className={styles.error}>
      <AlertCircle size={18} />
      {message}
    </div>
  );
}

export function SubmitButton({
  loading,
  pending,
  children,
  disabled,
}: {
  loading: boolean;
  pending: string;
  children: ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      className={styles.submit}
      disabled={loading || disabled}
      aria-busy={loading}
    >
      {loading ? (
        <>
          <Loader2 className="motion-safe:animate-spin" size={19} />
          {pending}
        </>
      ) : (
        <>
          {children}
          <ArrowUpRight size={19} />
        </>
      )}
    </button>
  );
}

export function BackToSignIn() {
  return (
    <Link href="/auth/signin">
      <ArrowLeft size={16} /> Back to sign in
    </Link>
  );
}
