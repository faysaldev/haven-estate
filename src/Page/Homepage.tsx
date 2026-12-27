import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero, Stats } from "@/src/components/home/Hero";
import { AboutHomes, Services, Testimonials } from "@/src/components/home/Stories";
import HomeMotion from "@/src/components/home/HomeMotion";
import { Featured } from "@/src/components/home/Featured";
import styles from "@/src/components/home/home.module.css";
import Faqs from "@/src/components/Common/Faqs";
import Footer from "@/src/components/Common/Footer";
import { homeFaqs } from "@/src/utils/faqs";

export default function Homepage() {
  return (
    <div id="home" className={styles.page}>
      <Hero />
      <HomeMotion>
        <main>
          <Stats />
          <AboutHomes />
          <Services />
          <Featured />
          <Testimonials />
          <Faqs items={homeFaqs}>
            <Link href="/listings" className={styles.button}>
              Browse properties
            </Link>
            <Link href="/contact" className={styles.label}>
              Ask us anything
            </Link>
          </Faqs>
          <section className={styles.cta}>
            <Image
              src="/cta.jpg"
              fill
              alt="Apartment building lit up at night above the city"
              sizes="94vw"
            />
            <h2>Ready to see a home in person?</h2>
            <Link href="/contact" className={styles.lightButton}>
              Get in touch <ArrowUpRight size={18} />
            </Link>
          </section>
        </main>
        <Footer />
      </HomeMotion>
    </div>
  );
}
