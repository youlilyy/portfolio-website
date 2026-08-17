"use client";

import styles from "./CornerDecoration.module.css";

// Swap these src paths for your actual /assets filenames
const LAYERS = [
  { src: "/assets/halftone big spikes.png", className: styles.starCluster }, // Asset_11_1 (258x300)
  { src: "/assets/halftone v shape.png", className: styles.arrowBurst },   // Asset_5_1  (201x280)
  { src: "/assets/halftone skinny blob.png", className: styles.fadeStrip },     // Asset_3_1  (200x60)
  { src: "/assets/pixel swirl.png", className: styles.swirl },                 // pixel-pattern_2 (153x202)
  { src: "/assets/star pixel 2.png", className: styles.sparkleA },         // pixel-pattern_9 (82x80)
  { src: "/assets/multiple small flowers.png", className: styles.sparkleB },         // pixel-pattern_4 (71x68)
  { src: "/assets/star pixel 1.png", className: styles.sparkleC },         // pixel-pattern_6 (59x61)
  { src: "/assets/small flower pixel.png", className: styles.sparkleD },         // pixel-pattern_3 (40x26)
  { src: "/assets/halftone tear drop.png", className: styles.sparkleE },         // asset 4 1 (123 x 198)
  { src: "/assets/halftone skinny feather.png", className: styles.sparkleF },         // asset 7 1 (244 x 216)
];

export default function CornerDecoration() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {LAYERS.map((layer) => (
        <img key={layer.src} src={layer.src} alt="" className={layer.className} />
      ))}
    </div>
  );
}
