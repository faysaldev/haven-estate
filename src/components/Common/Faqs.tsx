import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { FAQJsonLd } from "@/src/components/SEO/JsonLd";
import styles from "@/src/components/home/home.module.css";
import type { Faq } from "@/src/utils/faqs";

export default function Faqs({ items, children }: { items: Faq[]; children: ReactNode }) {
  return (
    <section className={styles.section + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
      <FAQJsonLd questions={items} />
      <div>
        <h2>Frequently asked questions</h2>
        <div className="mt-6 flex flex-wrap gap-3">{children}</div>
      </div>
      <div className="divide-y divide-haven-navy/15 border-y border-haven-navy/15">
        {items.map(({ question, answer }) => (
          <details key={question} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl tracking-tight">
              <h3 className="text-xl">{question}</h3>
              <Plus aria-hidden className="shrink-0 text-haven-deep group-open:rotate-45" />
            </summary>
            <p className="mt-4 max-w-prose text-haven-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
