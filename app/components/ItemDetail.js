"use client";

import styles from "./ItemDetail.module.css";
import SpinningImage from "./SpinningImage";

export default function ItemDetail({ item }) {
  return (
    <div className={styles.detail}>
      {/* Left column: spinning logo/image up top, job title/date pinned to the bottom */}
      <div className={styles.left}>
        <div className={styles.spinWrap}>
          <SpinningImage
            src={item.spinImage || item.thumbnail}
            alt={item.title}
            size={120}
            duration={6}
          />
        </div>

        <p className={styles.meta}>
          {item.title}
          <br />
          {item.dateRange}
        </p>
      </div>

      {/* Right column: tags, tools, then a free-form scrollable content area */}
      <div className={styles.right}>
        <p className={styles.tags}>{item.tags.join(" • ")}</p>
        <p className={styles.tools}>Tools: {item.tools.join(", ")}</p>

        <div className={styles.contentScroll}>
          {item.content.map((block, i) => {
            if (block.type === "text") {
              return (
                <p key={i} className={styles.paragraph}>
                  {block.text}
                </p>
              );
            }
            if (block.type === "image") {
              return (
                <img
                  key={i}
                  className={styles.contentImage}
                  src={block.src}
                  alt={block.alt || item.title}
                />
              );
            }
            if (block.type === "imageRow") {
              return (
                <div key={i} className={styles.imageRowBlock}>
                  {block.images.map((img, j) => (
                    <img
                      key={j}
                      className={styles.rowImage}
                      src={img.src}
                      alt={img.alt || item.title}
                    />
                  ))}
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </div>
  );
}