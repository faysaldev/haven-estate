"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Mail, Phone } from "lucide-react";
import { useSendingContactPageInfoMutation } from "@/src/redux/features/Buyer/buyers";
import Faqs from "@/src/components/Common/Faqs";
import PublicPage from "@/src/components/Common/PublicPage";
import styles from "@/src/components/home/home.module.css";
import { reveal, revealIcon } from "@/src/components/home/motions";
import { useMotion } from "@/src/components/home/useMotion";
import { contactFaqs } from "@/src/utils/faqs";
import { apiError } from "@/src/utils/apiError";

const info = [
  { icon: Phone, label: "Call us", text: "+880 1577-011695", href: "tel:+8801577011695" },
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
  const page = useRef<HTMLDivElement>(null);

  useMotion(page, (motion) => {
    const { gsap } = motion;
    const panel = page.current!.querySelector("[data-motion=tower]")!;
    // Let the tower rise behind the copy. The form is independent of scroll position.
    gsap
      .timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: { trigger: panel, start: "top 108px", end: "bottom top", scrub: 0.35 },
      })
      .to(panel.querySelector("img"), { scale: 1.38, transformOrigin: "50% 0%" }, 0)
      .to(panel.querySelector("h1"), { yPercent: -85 }, 0)
      .to(panel.querySelector("p"), { y: -32, opacity: 0, duration: 0.55 }, 0.35);
    const intro = page.current!.querySelector("form > div:first-child")!;
    reveal(motion, intro, "top 80%").from(intro.children, { y: 24, opacity: 0.35, stagger: 0.1 });
    gsap.utils.toArray<HTMLElement>("[data-motion=info]").forEach((item, i) => {
      revealIcon(motion, item, i * 0.06);
    });
  });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setFeedback("");
    try {
      // People never see "website". Only send it when a bot filled it in.
      const { website, ...values } = Object.fromEntries(new FormData(form));
      await send(website ? { ...values, website } : values).unwrap();
      form.reset();
      setFeedback("Message sent. We’ll reply by email within 24 hours.");
    } catch (error) {
      setFeedback(
        apiError(error, "We couldn’t send your message. Please try again or email us directly."),
      );
    }
  }
  return (
    <PublicPage>
      <div ref={page}>
        <section className="haven-wrap grid items-stretch gap-9 pt-3 pb-14 lg:grid-cols-2 lg:gap-[6vw] lg:pb-24">
          <div
            data-motion="tower"
            className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-haven-navy p-7 text-white sm:p-12 lg:min-h-[600px]"
          >
            <Image
              src="/home/tower.webp"
              fill
              preload
              alt="Tall residential tower against a blue sky"
              sizes="(max-width:1024px) 92vw, 46vw"
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#061e37]/95 via-haven-navy/35 to-transparent" />
            <h1 className="haven-title">Get in touch</h1>
            <p className="mt-5 max-w-sm text-lg leading-snug text-balance">
              Ask about a listing, arrange a visit or tell us what you’re looking for in a home.
            </p>
          </div>
          <form className={styles.enter + " grid content-center gap-5 lg:py-10"} onSubmit={submit}>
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
                <input
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  placeholder="+880"
                />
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
            <div className="hidden" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p className="text-sm text-haven-muted">
              We use your details only to answer you. See our{" "}
              <Link href="/privacy-policy" className="text-haven-deep underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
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
              <div key={label} data-motion="info">
                <a href={href} className="group block">
                  <Icon size={25} strokeWidth={1.6} className="mb-5 text-haven-deep" />
                  <p className="text-sm text-haven-muted">{label}</p>
                  <p className="mt-2 inline-flex max-w-full items-center gap-2 tracking-tight wrap-anywhere group-hover:underline">
                    {text}
                    <ArrowUpRight className="shrink-0" size={16} />
                  </p>
                </a>
              </div>
            ))}
          </div>
        </div>
        <Faqs items={contactFaqs}>
          <Link href="/listings" className={styles.button}>
            Browse properties
          </Link>
          <Link href="/about" className={styles.label}>
            About us
          </Link>
        </Faqs>
      </div>
    </PublicPage>
  );
}
