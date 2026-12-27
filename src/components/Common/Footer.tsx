import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { HavenLetters } from "@/src/components/home/Hero";
import { categories } from "@/src/components/home/categories";
import { CookieSettings } from "@/src/components/Common/CookieNotice";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import styles from "@/src/components/home/home.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div>
          <Link href="/">
            <BrandLogo className="w-44" />
          </Link>
          <a href="mailto:faysalworkspace@gmail.com">faysalworkspace@gmail.com</a>
          <a href="tel:+8801577011695">+880 1577-011695</a>
        </div>
        <div>
          <strong>Properties</strong>
          {categories.map(({ name, type }) => (
            <Link key={type} href={`/listings?type=${type}`}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/listings?status=sale">For sale</Link>
          <Link href="/listings?status=rent">For rent</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact us</Link>
        </div>
        <div>
          <strong>Property updates</strong>
          <p>Request updates by email.</p>
          <form action="mailto:faysalworkspace@gmail.com" method="post" encType="text/plain">
            <input
              type="email"
              required
              name="Subscribe"
              placeholder="Your email address"
              aria-label="Your email address"
            />
            <button aria-label="Request subscription in your email app">
              <ArrowUpRight size={20} />
            </button>
          </form>
        </div>
      </div>
      <a href="#home" className={styles.signature} aria-label="Haven Estate – back to top">
        <HavenLetters />
      </a>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Haven Estate</span>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms-conditions">Terms &amp; conditions</Link>
        <CookieSettings />
        <a href="https://www.facebook.com/faysaldev" rel="noopener noreferrer" target="_blank">
          Facebook
        </a>
        <a href="https://linkedin.com/in/faysaldev" rel="noopener noreferrer" target="_blank">
          LinkedIn
        </a>
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
