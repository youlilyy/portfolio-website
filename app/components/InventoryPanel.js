"use client";

import { useState } from "react";
import styles from "./InventoryPanel.module.css";
import ItemCarousel from "./ItemCarousel";
import ItemDetail from "./ItemDetail";
import workItems from "../lib/workItems";

export default function InventoryPanel() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  function goPrev() {
    setSelectedIndex((i) => (i - 1 + workItems.length) % workItems.length);
  }
  function goNext() {
    setSelectedIndex((i) => (i + 1) % workItems.length);
  }

  const selectedItem = workItems[selectedIndex];

  return (
    <div className={styles.panel}>
      <ItemCarousel
        items={workItems}
        selectedIndex={selectedIndex}
        onPrev={goPrev}
        onNext={goNext}
      />
      <ItemDetail item={selectedItem} />
    </div>
  );
}