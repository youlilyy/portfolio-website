import Link from "next/link"; // imports link component so like in HTML we can use <a> tags and then in Next.js we use <Link href' "/about">About</Link> or something like that.
// basically allows us to nagivate between pages
import PetalField from "../components/PetalField"; // These import custom React components
import Footer from "../components/Footer";
import styles from "./page.module.css";
import BackgroundShader from "../components/BackgroundShader"; // This imports the BackgroundShader component which is a client component that uses the ShaderGradientCanvas component from the @shadergradient/react package. This component renders a shader gradient background on the page.

export default function HomePage() {
  return (
    <div className={styles.hero}> //
      <BackgroundShader />
      <PetalField />
      <div className={styles.content}>
        <div className={styles.eyebrow}>hello, i&apos;m</div>
        <h1 className={styles.name}>Lily You</h1>
        <p className={styles.bio}>
          I&apos;m a 2nd year studying Computer Science at UofT.
          <br />
          Most of my skills live in the intersection of product design,
          UI/UX, software engineering, game design, and graphic design.
        </p>
        <nav className={styles.nav}>
          <Link href="/work" className={styles.navLink}>my works</Link>
          <Link href="/experiences" className={styles.navLink}>experiences</Link>
          <Link href="/about" className={styles.navLink}>about me</Link>
        </nav>
      </div>
      <Footer />
    </div>
  );
}
