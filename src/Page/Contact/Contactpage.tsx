"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Mail, Phone, Plus } from "lucide-react";
import { useSendingContactPageInfoMutation } from "@/src/redux/features/Buyer/buyers";
import PublicPage from "@/src/components/Common/PublicPage";
import styles from "@/src/components/home/home.module.css";

const faqs = [
  {
    question: "How do I schedule a property viewing?",
    answer:
      "You can schedule a viewing by clicking the 'Schedule Viewing' button on any property page or by contacting us directly.",
  },
  {
    question: "What documents do I need to buy a property?",
    answer:
      "Typically, you'll need valid ID, proof of income, and bank statements. Our agents will guide you through the specific requirements.",
  },
  {
    question: "Do you offer financing options?",
    answer:
      "Yes, we work with multiple financial institutions to offer competitive financing options. Contact us for more details.",
  },
];

const info = [
  { icon: Phone, label: "Call us", text: "+880 1646-177169", href: "tel:+8801646177169" },
  {
    icon: Mail,
    label: "Email us",
    text: "faysalworkspace@gmail.com",
    href: "mailto:faysalworkspace@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    text: "Dhaka, Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Dhaka%2C%20Bangladesh",
  },
  { icon: Clock, label: "Office hours", text: "Mon–Fri, 9 am – 6 pm", href: "#message" },
];

export default function Contact() {
  const [send, { isLoading }] = useSendingContactPageInfoMutation();
  const [feedback, setFeedback] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setFeedback("");
    try {
      await send(Object.fromEntries(new FormData(form))).unwrap();
      form.reset();
      setFeedback("Message sent. We’ll reply by email within 24 hours.");
    } catch {
      setFeedback("We couldn’t send your message. Please try again or email us directly.");
    }
  }
  return (
    <PublicPage>
      <section className="haven-wrap grid items-stretch gap-9 pt-3 pb-14 lg:grid-cols-2 lg:gap-[6vw] lg:pb-24">
        <div className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-haven-navy p-7 text-white sm:p-12 lg:min-h-[600px]">
          <Image
            src="/home/tower.webp"
            fill
            preload
            alt=""
            sizes="(max-width:1024px) 92vw, 46vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#061e37]/95 via-haven-navy/35 to-transparent" />
          <h1 className="haven-title">Get in touch</h1>
          <p className="mt-5 max-w-sm text-lg leading-snug text-balance">
            Ask about a listing, arrange a visit or tell us what you’re looking for in a home.
          </p>
        </div>
        <form className="grid content-center gap-5 lg:py-10" onSubmit={submit}>
          <div>
            <h2>Send us a message</h2>
            <p className="mt-3 text-base text-haven-muted">
              Our team in Dhaka will reply within 24 hours.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="haven-field">
              Full name
              <input
                autoComplete="name"
                name="name"
                maxLength={120}
                required
                placeholder="Your name"
              />
            </label>
            <label className="haven-field">
              Phone number (optional)
              <input autoComplete="tel" name="phone" type="tel" maxLength={40} placeholder="+880" />
            </label>
          </div>
          <label className="haven-field">
            Email address
            <input
              autoComplete="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label className="haven-field">
            Your message
            <textarea
              id="message"
              className="scroll-mt-28"
              name="message"
              rows={5}
              required
              maxLength={5000}
              placeholder="How can we help?"
            />
          </label>
          <button disabled={isLoading} className={styles.button}>
            {isLoading ? "Sending…" : "Send message"}
            <ArrowUpRight size={18} />
          </button>
          <p role="status" className="text-base text-haven-deep empty:hidden">
            {feedback}
          </p>
        </form>
      </section>
      <div className="bg-haven-mist">
        <div className="haven-wrap grid gap-8 py-12 sm:grid-cols-2 xl:grid-cols-4">
          {info.map(({ icon: Icon, label, href, text }) => (
            <a href={href} key={label} className="group">
              <Icon size={25} strokeWidth={1.6} className="mb-5 text-haven-deep" />
              <p className="text-sm text-haven-muted">{label}</p>
              <p className="mt-2 inline-flex max-w-full items-center gap-2 tracking-tight wrap-anywhere group-hover:underline">
                {text}
                <ArrowUpRight className="shrink-0" size={16} />
              </p>
            </a>
          ))}
        </div>
      </div>
      <section className={styles.section + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
        <div>
          <h2>Frequently asked questions</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/listings" className={styles.button}>
              Browse properties
            </Link>
            <Link href="/about" className={styles.label}>
              About us
            </Link>
          </div>
        </div>
        <div className="divide-y divide-haven-navy/15 border-y border-haven-navy/15">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl tracking-tight">
                {question}
                <Plus className="shrink-0 text-haven-deep group-open:rotate-45" />
              </summary>
              <p className="mt-4 max-w-prose text-haven-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}
