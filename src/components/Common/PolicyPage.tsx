import Link from "next/link";
import PublicPage from "./PublicPage";
import styles from "../home/home.module.css";

type Section = { title: string; content: string; list?: string[] };
export default function PolicyPage({
  title,
  updated,
  sections,
  content,
  privacy = false,
}: {
  title: string;
  updated: string;
  sections: Section[];
  content: string | null;
  privacy?: boolean;
}) {
  return (
    <PublicPage>
      <div className="haven-wrap pb-16">
        <h1 className="haven-title py-10">{title}</h1>
        <div className="grid gap-10 border-y border-haven-navy/15 py-10 lg:grid-cols-[1fr_2fr]">
          <aside className="self-start lg:sticky lg:top-28">
            <span className={styles.label}>Haven Estate</span>
            <p className="mt-6 max-w-sm text-2xl leading-tight tracking-tight">
              {privacy
                ? "Learn how we collect, use and protect your information."
                : "Please read these terms carefully before using our services."}
            </p>
            <div className="mt-6 grid gap-2 text-base text-haven-deep">
              <Link href="/contact">Contact us</Link>
              <a className="wrap-anywhere" href="mailto:faysalworkspace@gmail.com">
                faysalworkspace@gmail.com
              </a>
              <a href="tel:+8801577011695">+880 1577-011695</a>
              <p>Dhaka, Bangladesh</p>
            </div>
          </aside>
          <article className="max-w-prose leading-relaxed wrap-anywhere">
            {!content && <p className="mb-8 text-base text-haven-muted">Last updated: {updated}</p>}
            {content ? (
              <p className="whitespace-pre-wrap">{content}</p>
            ) : (
              sections.map((s, i) => (
                <section key={s.title} className="mb-10">
                  <h2 className="mb-4 !text-3xl">
                    {i + 1}. {s.title}
                  </h2>
                  <p>{s.content}</p>
                  {s.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-glass-blue">
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))
            )}
            <p className="mt-10 text-base text-haven-muted">
              By using Haven Estate, you acknowledge that you have read and understood{" "}
              {privacy ? "this Privacy Policy" : "these terms"}.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={privacy ? "/terms-conditions" : "/privacy-policy"}
                className={styles.button}
              >
                {privacy ? "Terms & Conditions" : "Privacy Policy"}
              </Link>
              <Link href="/" className={styles.label}>
                Back to home
              </Link>
            </div>
          </article>
        </div>
      </div>
    </PublicPage>
  );
}
