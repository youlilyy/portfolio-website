import CornerMenu from "../components/CornerMenu";
import HalftoneCorner from "../components/HalftoneCorner";
import styles from "./layout.module.css";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className={styles.wrapper}>
      <HalftoneCorner />
      <CornerMenu />
      {children}
      <Footer />
    </div>
  );
}
