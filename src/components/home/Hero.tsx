"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building2, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/src/components/ui/dialog";
import { CategoryLinks, PropertySearch } from "./Search";
import styles from "./home.module.css";

const navigation = [
  ["Home", "#home"], ["About us", "/about"], ["Properties", "/listings"],
  ["Services", "#services"],
];

export function HavenLetters() {
  return (
    <svg aria-hidden="true" viewBox="0 0 927 210" preserveAspectRatio="none" fill="currentColor" className="h-full w-full">
      <path d="M0 0h34v88h103V0h34v210h-34v-91H34v91H0Z" />
      <path fillRule="evenodd" d="M182 210 262 0h39l80 210h-37l-19-53h-88l-19 53Zm66-83h66L281 35Z" />
      <path d="M345 0h37l65 173L511 0h36l-81 210h-40Z" />
      <path d="M560 0h153v31H594v57h109v30H594v61h121v31H560Z" />
      <path d="M739 0h36l119 154V0h33v210h-35L772 56v154h-33Z" />
    </svg>
  );
}

function HomeHeader() {
  const user = useSelector(selectCurrentUser);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [menu]);

  const solid = menu || scrolled;
  const account = user
    ? <Link href={user.role === "admin" ? "/admin" : "/buyer"}>Dashboard</Link>
    : <><Link href="/auth/signin">Sign In</Link><Link className={styles.join} href="/auth/signup">Get Started <ArrowUpRight size={16} /></Link></>;

  return (
    <header ref={header} className={styles.header} data-solid={solid} onKeyDown={e => {
      if (menu && e.key === "Escape") { setMenu(false); toggle.current?.focus(); }
    }}>
      <div className={styles.bar}>
        <Link href="#home" onClick={() => setMenu(false)}>
          <BrandLogo inverted={!solid} className="w-40 lg:w-44" />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {navigation.map(([name,href]) => <Link key={href} href={href}>{name}</Link>)}
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-2 lg:gap-4">
          <Dialog open={search} onOpenChange={value => { setSearch(value); setMenu(false); }}>
            <DialogTrigger className={styles.searchIcon} aria-label="Search properties"><Search size={20} /></DialogTrigger>
            <DialogContent aria-describedby={undefined} className="border-none bg-white p-6 text-haven-navy sm:max-w-xl sm:p-8">
              <DialogTitle className="mb-2 text-2xl">Find a property</DialogTitle>
              <PropertySearch />
              <CategoryLinks />
            </DialogContent>
          </Dialog>
          <div className={styles.account}>{account}</div>
          <button type="button" ref={toggle} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-nav" className={styles.menuToggle} onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && <nav id="mobile-nav" aria-label="Mobile navigation" className={styles.menu} onClick={() => setMenu(false)}>
        {navigation.map(([name,href]) => <Link key={href} href={href}>{name}</Link>)}
        <Link href="/contact">Contact</Link>
        {account}
      </nav>}
    </header>
  );
}

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <HomeHeader />
      <div className={styles.scene}>
        <Image src="/home/residence.webp" alt="" fill preload unoptimized />
        <div className={styles.sky}>
          <h1 className={styles.title}>
            <span className="sr-only">Haven Estate – Homes for sale and rent in Bangladesh</span>
            <HavenLetters />
          </h1>
        </div>
      </div>
      <div className={styles.intro}>
        <Building2 aria-hidden size={32} strokeWidth={1.7} />
        <p>Find a home to buy or rent in Bangladesh, from city apartments to family houses.</p>
        <Link href="/listings" className={styles.lightButton}>Explore properties <ArrowUpRight size={18} /></Link>
      </div>
      <div className={styles.aside}>
        <p>Local expertise</p>
        <span />
        <p>Talk to an agent about the area, the price, or a time to visit.</p>
        <Link href="/contact">Get in touch <ArrowUpRight size={16} /></Link>
      </div>
      <a href="#overview" className={styles.scroll}>Scroll down <ArrowDown size={15} /></a>
    </section>
  );
}
