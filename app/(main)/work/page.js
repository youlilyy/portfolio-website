import CornerDecoration from "../../components/CornerDecoration";
import InventoryPanel from "../../components/InventoryPanel";

export default function WorkPage() {
  return (
    <main style={{ padding: "24px 24px", maxWidth: 1280, maxHeight: 762,margin: "0 auto" }}>
      <CornerDecoration />
      <InventoryPanel />
    </main>
  );
}