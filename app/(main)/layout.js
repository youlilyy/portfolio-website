import CornerMenu from "../components/CornerMenu";
import HalftoneCorner from "../components/HalftoneCorner";
import Footer from "../components/Footer";
import styles from "./layout.module.css";
import BackgroundShader from "../components/BackgroundShader"; // This imports the BackgroundShader component which is a client component that uses the ShaderGradientCanvas component from the @shadergradient/react package. This component renders a shader gradient background on the page.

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
