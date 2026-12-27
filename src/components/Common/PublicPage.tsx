import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import styles from "../home/home.module.css";

export default function PublicPage({
  children,
  overlay = false,
}: {
  children: ReactNode;
  overlay?: boolean;
}) {
  return (
    <div id="home" className={styles.page}>
      <Navbar overlay={overlay} />
      <main className={overlay ? "" : "pt-24 lg:pt-28"}>{children}</main>
      <div className="border-t border-haven-navy/15">
        <Footer />
      </div>
    </div>
  );
}
