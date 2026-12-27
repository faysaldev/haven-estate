"use client";

import { useRef, type ReactNode } from "react";
import { sharedMotion } from "../home/motions";
import { useMotion } from "../home/useMotion";
import styles from "../home/home.module.css";

export default function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope, sharedMotion);
  return (
    <div ref={scope} id="home" className={styles.page}>
      {children}
    </div>
  );
}
