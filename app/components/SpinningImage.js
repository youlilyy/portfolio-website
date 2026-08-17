"use client";

import styles from "./SpinningImage.module.css";

/**
 * Reusable continuously-spinning 2D image (coin-flip style rotateY loop).
 *
 * Usage:
 *   <SpinningImage src="/assets/utmist-logo.png" alt="UTMIST logo" />
 *   <SpinningImage src="/assets/some-icon.png" alt="Icon" size={120} duration={4} />
 */
export default function SpinningImage({ src, alt = "", size = 80, duration = 6 }) {
  return (
    <div
      className={styles.wrap}
      style={{ width: size, height: size, "--spin-duration": `${duration}s` }}
    >
      <img src={src} alt={alt} className={styles.img} />
    </div>
  );
}