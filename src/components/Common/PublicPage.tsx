import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageMotion from "./PageMotion";

export default function PublicPage({
  children,
  overlay = false,
}: {
  children: ReactNode;
  overlay?: boolean;
}) {
  return (
    <PageMotion>
      <Navbar overlay={overlay} />
      <main className={overlay ? "" : "pt-24 lg:pt-28"}>{children}</main>
      <div className="border-t border-haven-navy/15">
        <Footer />
      </div>
    </PageMotion>
  );
}
