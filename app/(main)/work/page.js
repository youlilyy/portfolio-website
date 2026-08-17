import CornerDecoration from "../../components/CornerDecoration";
import InventoryPanel from "../../components/InventoryPanel";

export default function WorkPage() {
  return (
    <main style={{ padding: "128px 24px", maxWidth: 1920, maxHeight: 1143,margin: "0 auto" }}>
      <CornerDecoration />
      <InventoryPanel />
    </main>
  );
}