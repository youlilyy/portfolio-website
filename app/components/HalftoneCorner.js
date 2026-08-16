import Image from "next/image";
import styles from "./HalftoneCorner.module.css";

export default function HalftoneCorner() {
  return (
    <div className={styles.corner}>
      <Image
        src="/assets/pixel-pattern-EAEAEA.png"
        alt=""
        width={450}
        height={518}
        priority={false}
      />
    </div>
  );
}
