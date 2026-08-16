"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./CornerMenu.module.css";

const DESTINATIONS = [
  { href: "/", label: "Home", glyph: "●" },
  { href: "/work", label: "Work", glyph: "■" },
  { href: "/experiences", label: "Experiences", glyph: "◆" },
  { href: "/about", label: "About", glyph: "●" },
];

export default function CornerMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef(null);
  const markRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        markRef.current &&
        !markRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <div
        ref={markRef}
        className={`${styles.cornerMark} ${open ? styles.open : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        LY
      </div>
      <div ref={menuRef} className={`${styles.menu} ${open ? styles.open : ""}`}>
        <div className={styles.eyebrow}>&gt; select</div>
        {DESTINATIONS.map((d) => {
          const isCurrent = pathname === d.href;
          return (
            <Link
              key={d.href}
              href={d.href}
              className={`${styles.row} ${isCurrent ? styles.current : ""}`}
              onClick={() => setOpen(false)}
            >
              <span className={styles.glyph}>{d.glyph}</span>
              {d.label}
              <span className={styles.dot} />
            </Link>
          );
        })}
        <div className={styles.hint}>[esc] close</div>
      </div>
    </>
  );
}
