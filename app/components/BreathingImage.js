import Image from "next/image";
import styles from "./BreathingImage.module.css";

export default function BreathingImage({
  src,
  alt = "",
  width,
  height,
  duration = 8,
  scale = 1.03,
  brightness = 1.05,
  priority = false,
  className,
}) {
  return (
    <div
      className={`${styles.wrap} ${className || ""}`}
      style={{
        "--breathe-duration": `${duration}s`,
        "--breathe-scale": scale,
        "--breathe-brightness": brightness,
      }}
    >
      <Image src={src} alt={alt} width={width} height={height} priority={priority} />
    </div>
  );
}