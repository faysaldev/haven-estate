"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/src/components/ui/dialog";
import { CategoryLinks, PropertySearch } from "../home/Search";
import { homeFor } from "@/src/utils/roles";
import styles from "../home/home.module.css";

const navigation = [
  ["Home", "#home"],
  ["About us", "/about"],
  ["Properties", "/listings"],
  ["Services", "#services"],
];

export default function Navbar({ overlay = false }: { overlay?: boolean }) {
  const path = usePathname();
  const home = path === "/";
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

  const solid = !overlay || menu || scrolled;
  const account = user ? (
    <Link href={homeFor(user.role)}>Dashboard</Link>
  ) : (
    <>
      <Link href="/auth/signin">Sign In</Link>
      <Link className={styles.join} href="/auth/signup">
        Get Started <ArrowUpRight size={16} />
      </Link>
    </>
  );

  return (
    <header
      ref={header}
      className={styles.header}
      data-interior={!overlay}
      data-solid={solid}
      data-scrolled={scrolled}
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          setMenu(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.bar}>
        <Link href={home ? "#home" : "/"} className={styles.brand} onClick={() => setMenu(false)}>
          <BrandLogo inverted={!solid} className="w-(--logo) max-w-none!" />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {navigation.map(([name, href]) => (
            <Link
              key={href}
              aria-current={path === href ? "page" : undefined}
              href={href.startsWith("#") && !home ? "/" + href : href}
            >
              {name}
            </Link>
          ))}
          <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2 lg:gap-4">
          <Dialog
            open={search}
            onOpenChange={(value) => {
              setSearch(value);
              setMenu(false);
            }}
          >
            <DialogTrigger className={styles.searchIcon} aria-label="Search properties">
              <Search size={20} />
            </DialogTrigger>
            <DialogContent
              aria-describedby={undefined}
              className="border-none bg-white p-6 text-haven-navy sm:max-w-xl sm:p-8"
            >
              <DialogTitle className="mb-2 text-2xl">Find a property</DialogTitle>
              <PropertySearch onSubmit={() => setSearch(false)} />
              <CategoryLinks onSelect={() => setSearch(false)} />
            </DialogContent>
          </Dialog>
          <div className={styles.account}>{account}</div>
          <button
            type="button"
            ref={toggle}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls={menu ? "mobile-nav" : undefined}
            className={styles.menuToggle}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className={styles.menu}
          onClick={() => setMenu(false)}
        >
          {navigation.map(([name, href]) => (
            <Link
              key={href}
              aria-current={path === href ? "page" : undefined}
              href={href.startsWith("#") && !home ? "/" + href : href}
            >
              {name}
            </Link>
          ))}
          <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined}>
            Contact
          </Link>
          {account}
        </nav>
      )}
    </header>
  );
}
