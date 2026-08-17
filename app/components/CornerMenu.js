"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./CornerMenu.module.css";

const DESTINATIONS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Experiences" },
  { href: "/about", label: "About Me" },
  { href: "/LilyYouResume.pdf", label: "Resume", external: true },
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
      <img
        ref={markRef}
        src="/assets/dropdown lily.png"
        alt="Open menu"
        className={`${styles.cornerMark} ${open ? styles.open : ""}`}
        onClick={() => setOpen((v) => !v)}
      />
      <div ref={menuRef} className={`${styles.menu} ${open ? styles.open : ""}`}>
        <div className={styles.list}>
          {DESTINATIONS.map((d) => {
            const isActive = d.href === pathname;
            return (
              <Link
                key={d.href}
                href={d.href}
                className={`${styles.row} ${isActive ? styles.active : ""}`}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.chevron}>&gt;</span>
                {d.label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}