"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./PetalField.module.css";

const PETAL_IMAGES = ["/assets/petal-1.png", "/assets/petal-2.png"];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

let nextId = 0;

export default function PetalField() {
  const [petals, setPetals] = useState([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    let lastLeft = 50; // tracks where the previous petal spawned

    const spawnTimer = setInterval(() => {
    if (!mountedRef.current) return;

    const id = nextId++;
    let left = rand(30, 70);
      // if it landed too close to the last spawn, push it away
      if (Math.abs(left - lastLeft) < 15) {
        left = (lastLeft + 50) % 100;
      }
      lastLeft = left;

      const petal = {
        id,
        src: PETAL_IMAGES[Math.floor(Math.random() * PETAL_IMAGES.length)],
        left,
        drift: rand(-30, 30),
        size: rand(180, 200),
        duration: rand(10, 12),
        delay: rand(0, 0.2),
        rotate: rand(-60, 60),
        opacity: rand(0.85, 0.95),
      };
      setPetals((prev) => [...prev, petal]);

      setTimeout(() => {
        setPetals((prev) => prev.filter((p) => p.id !== id));
      }, (petal.duration + petal.delay) * 1000 + 200);
    }, 4000);

    return () => {
      mountedRef.current = false;
      clearInterval(spawnTimer);
    };
  }, []);

  return (
    <div className={styles.field}>
      {petals.map((p) => (
        <img
          key={p.id}
          src={p.src}
          alt=""
          className={styles.petal}
          style={{
            left: `${p.left}vw`,
            width: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--rotate": `${p.rotate}deg`,
            "--peak-opacity": p.opacity,
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}