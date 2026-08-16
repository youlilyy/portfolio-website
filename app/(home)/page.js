"use client";

import { useState } from "react";
import Link from "next/link"; // imports link component so like in HTML we can use <a> tags and then in Next.js we use <Link href' "/about">About</Link> or something like that.
// basically allows us to nagivate between pages
import PetalField from "../components/PetalField"; // These import custom React components
import Footer from "../components/Footer";
import styles from "./page.module.css";
import BackgroundShader from "../components/BackgroundShader"; // This imports the BackgroundShader component which is a client component that uses the ShaderGradientCanvas component from the @shadergradient/react package. This component renders a shader gradient background on the page.
import BreathingImage from "../components/BreathingImage";
import Image from "next/image";

const TAGLINES = [
  "I design and build to make impact and create things that bring people together, or makes life a bit easier.",
  "I believe in keeping things clear and efficient. Users shouldn't need to give it a second thought."
];

function ArrowLeftIcon(props) {
  return (
    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M8 0L10 2L4 8L10 14L8 16L0 8L8 0Z" fill="currentColor"/>
    </svg>
  );
}

function ArrowRightIcon(props) {
  return (
    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M2 0L0 2L6 8L0 14L2 16L10 8L2 0Z" fill="currentColor"/>
    </svg>
  );
}


export default function HomePage() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  function changeTagline(newIndexFn) {
  setVisible(false); // start fade out
  setTimeout(() => {
    setTaglineIndex(newIndexFn); // swap the text while invisible
    setVisible(true); // fade back in
    }, 400); // must match the CSS transition duration below
  }

  function prevTagline() {
    changeTagline((i) => (i - 1 + TAGLINES.length) % TAGLINES.length);
  }

  function nextTagline() {
    changeTagline((i) => (i + 1) % TAGLINES.length);
  }

  return (
    <div className={styles.hero}> 
      <BackgroundShader />
       <Image src="/assets/lily2behind.png" alt="" width={496} height={611} className={styles.lilyBack1Left} />
       <Image src="/assets/lily2behind2.png" alt="" width={647} height={384} className={styles.lilyBack2Left} />
       <Image src="/assets/lily1behind.png" alt="" width={266} height={564} className={styles.lilyBack2Right} />
       <Image src="/assets/lily1behind1.png" alt="" width={456} height={367} className={styles.lilyBack1Right} />
       <BreathingImage
          src="/assets/lily2.png"
          alt=""
          width={437}
          height={553}
          duration={8}
          scale={1.03}
          brightness={1.05}
          className={styles.lilyFrontLeft}
        />
      <BreathingImage
        src="/assets/lily1.png"
        alt=""
        width={393}
        height={383}
        duration={9}
        scale={1.03}
        brightness={1.05}
        className={styles.lilyFrontRight}
        />
      <PetalField />
      <div className={styles.content}>
        <div className={styles.eyebrow}>hello, i&apos;m</div>
        <h1 className={styles.name}>Lily You</h1>
        <p className={`${styles.bioStatic} mono`}>
          I&apos;m currently a 2nd year studying Computer Science at UofT.
        </p>
        <div className={styles.taglineRow}>
          <button className={styles.arrowLeft} onClick={prevTagline} aria-label="Previous">
          <ArrowLeftIcon />
          </button>

        <p className={`${styles.bioTagline} mono`} style={{ opacity: visible ? 1 : 0 }}>
          {TAGLINES[taglineIndex]}
        </p>
        <button className={styles.arrowRight} onClick={nextTagline} aria-label="Next">
          <ArrowRightIcon />
        </button>
      </div>
        <nav className={styles.nav}>
          <Link href="/work" className={styles.navLink}>My Works</Link>
          <Link href="/experiences" className={styles.navLink}>Experiences</Link>
          <Link href="/about" className={styles.navLink}>About Me</Link>
          <Link href="/resume" className={`${styles.navLink} mono`}>Resume</Link>
        </nav>
      </div>
      <Footer />
    </div>
  );
}
