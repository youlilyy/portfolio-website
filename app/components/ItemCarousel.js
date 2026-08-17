"use client";

import { useEffect, useRef } from "react";
import styles from "./ItemCarousel.module.css";

export default function ItemCarousel({ items, selectedIndex, onPrev, onNext }) {
  const thumbRefs = useRef([]);

  useEffect(() => {
    const el = thumbRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [selectedIndex]);

  return (
    <div className={styles.carousel}>
      <button className={styles.arrow} onClick={onPrev} aria-label="Previous item">
        &lt;
      </button>

      <div className={styles.track}>
        {items.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => (thumbRefs.current[i] = el)}
            className={`${styles.thumb} ${i === selectedIndex ? styles.selected : ""}`}
          >
            <img src={item.thumbnail} alt={item.title} />
          </div>
        ))}
      </div>

      <button className={styles.arrow} onClick={onNext} aria-label="Next item">
        &gt;
      </button>
    </div>
  );
}