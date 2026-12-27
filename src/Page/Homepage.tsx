import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero, Stats } from "@/src/components/home/Hero";
import { AboutHomes, Services, Testimonials } from "@/src/components/home/Stories";
import { Featured } from "@/src/components/home/Featured";
import styles from "@/src/components/home/home.module.css";
import Footer from "@/src/components/Common/Footer";

export default function Homepage() {
  return (
    <div className={styles.page}>
      <Hero />
      <main>
        <Stats />
        <AboutHomes />
        <Services />
        <Featured />
        <Testimonials />
        <section className={styles.cta}>
          <Image src="/cta.jpg" fill alt="" sizes="94vw" />
          <h2>Ready to see a home in person?</h2>
          <Link href="/contact" className={styles.lightButton}>
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
