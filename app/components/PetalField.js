"use client";

import { useEffect, useRef } from "react";
import styles from "./PetalField.module.css";

const PETAL_PATH =
  "M20 2C28 8 34 18 30 30C26 42 14 46 8 40C2 34 4 22 10 14C13 10 16 5 20 2Z";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function PetalField() {
  const fieldRef = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    let spawnTimer;
    let mounted = true;

    function spawnPetal() {
      if (!mounted) return;

      const footerHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--footer-height"
        ),
        10
      );

      const el = document.createElement("div");
      el.className = styles.petal;

      const size = rand(14, 30);
      const left = rand(0, 100);
      const sway = rand(40, 140) * (Math.random() < 0.5 ? -1 : 1);
      const rot = rand(30, 120) * (Math.random() < 0.5 ? -1 : 1);
      const duration = rand(4, 7);
      const glowOpacity = rand(0.4, 0.85);

      el.style.left = `${left}vw`;
      el.style.opacity = "0";
      el.innerHTML = `<svg width="${size}" height="${size * 1.15}" viewBox="0 0 40 46" style="opacity:${glowOpacity}">
        <path d="${PETAL_PATH}" fill="#f7f6f2"/>
      </svg>`;

      field.appendChild(el);

      // fade in, drift down + sideways, then fade out right as it
      // reaches the footer boundary instead of piling up
      const fadeStartY = window.innerHeight - footerHeight - 40;

      requestAnimationFrame(() => {
        el.style.transition = `transform ${duration}s linear, opacity ${duration}s ease-in-out`;
        el.style.transform = `translate(${sway}px, ${fadeStartY}px) rotate(${rot}deg)`;
        el.style.opacity = String(glowOpacity);

        // schedule fade-out to land right as it hits the footer
        setTimeout(() => {
          el.style.transition = `opacity ${duration * 0.25}s ease-out`;
          el.style.opacity = "0";
        }, duration * 1000 * 0.8);
      });

      setTimeout(() => {
        el.remove();
      }, duration * 1000 + 400);
    }

    spawnTimer = setInterval(spawnPetal, 700);

    return () => {
      mounted = false;
      clearInterval(spawnTimer);
    };
  }, []);

  return <div ref={fieldRef} className={styles.field} />;
}
