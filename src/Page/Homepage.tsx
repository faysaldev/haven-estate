import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Hero, HavenLetters } from "@/src/components/home/Hero";
import { AboutHomes, Services, Testimonials } from "@/src/components/home/Stories";
import { Featured } from "@/src/components/home/Featured";
import { categories } from "@/src/components/home/categories";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import styles from "@/src/components/home/home.module.css";

const stats = [
  ["500", "Properties listed"],
  ["1,200", "Happy clients"],
  ["50", "Expert agents"],
  ["$2.5B", "Property value"],
];

function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div>
          <Link href="/"><BrandLogo className="w-44" /></Link>
          <a href="mailto:faysalworkspace@gmail.com">faysalworkspace@gmail.com</a>
          <a href="tel:+8801646177169">+880 1646 177169</a>
        </div>
        <div>
          <strong>Properties</strong>
          {categories.map(({name,type}) => <Link key={type} href={`/listings?type=${type}`}>{name}</Link>)}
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
            <input type="email" required name="Subscribe" placeholder="Your email address" aria-label="Your email address" />
            <button aria-label="Request subscription in your email app"><ArrowUpRight size={20} /></button>
          </form>
        </div>
      </div>
      <a href="#home" className={styles.signature} aria-label="Haven Estate – back to top"><HavenLetters /></a>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Haven Estate</span>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms-conditions">Terms &amp; conditions</Link>
        <a href="https://www.facebook.com/faysaldev" rel="noopener noreferrer" target="_blank">Facebook</a>
        <a href="https://linkedin.com/in/faysaldev" rel="noopener noreferrer" target="_blank">LinkedIn</a>
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}

export default function Homepage() {
  return (
    <div className={styles.page}>
      <Hero />
      <main>
        <dl id="overview" className={styles.stats}>
          {stats.map(([value,label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}<span>+</span></dd></div>
          ))}
        </dl>
        <AboutHomes />
        <Services />
        <Featured />
        <Testimonials />
        <section className={styles.cta}>
          <Image src="/cta.jpg" fill alt="" sizes="94vw" />
          <h2>Ready to see a home<br />in person?</h2>
          <Link href="/contact" className={styles.lightButton}>Get in touch <ArrowUpRight size={18} /></Link>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
