"use client";

import { useEffect, useState } from "react";
import styles from "./ItemDetail.module.css";

export default function ItemDetail({ item }) {
  const [imgIndex, setImgIndex] = useState(0);

  // reset to the first image whenever the selected work item changes
  useEffect(() => {
    setImgIndex(0);
  }, [item]);

  function prevImg() {
    setImgIndex((i) => (i - 1 + item.images.length) % item.images.length);
  }
  function nextImg() {
    setImgIndex((i) => (i + 1) % item.images.length);
  }

  // shows up to 2 images at a time, sliding by one on each arrow click, wrapping around
  const visibleCount = Math.min(2, item.images.length);
  const visibleImages = Array.from({ length: visibleCount }, (_, offset) => {
    const src = item.images[(imgIndex + offset) % item.images.length];
    return { src, key: `${imgIndex}-${offset}` };
  });

  return (
    <div className={styles.detail}>
      <div className={styles.left}>
        <p className={styles.tags}>{item.tags.join(" • ")}</p>
        <p className={styles.tools}>Tools: {item.tools.join(", ")}</p>

        <div className={styles.description}>
          <p>{item.description}</p>
        </div>

        <p className={styles.meta}>
          {item.title}
          <br />
          {item.dateRange}
        </p>
      </div>

      <div className={styles.right}>
        <div className={styles.imageRow}>
          <button className={styles.arrow} onClick={prevImg} aria-label="Previous image">
            &lt;
          </button>

          <div className={styles.imageGrid}>
            {visibleImages.map(({ src, key }) => (
              <img key={key} className={styles.image} src={src} alt={item.title} />
            ))}
          </div>

          <button className={styles.arrow} onClick={nextImg} aria-label="Next image">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}