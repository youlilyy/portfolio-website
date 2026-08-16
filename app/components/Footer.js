"use client";

import styles from "./Footer.module.css";
import { useState } from "react";

function GithubIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M20.125 7.875V13.125H19.25V14.875H18.375V16.625H17.5V17.5H16.625V18.375H15.75V19.25H14V20.125H13.125V15.75H12.25V14.875H13.125V14H14.875V13.125H15.75V12.25H16.625V7.875H15.75V5.25H14V6.125H13.125V7H12.25V6.125H8.75V7H7.875V6.125H7V5.25H5.25V7.875H4.375V12.25H5.25V13.125H6.125V14H7.875V15.75H6.125V14.875H5.25V14H3.5V14.875H4.375V16.625H5.25V17.5H7.875V20.125H7V19.25H5.25V18.375H4.375V17.5H3.5V16.625H2.625V14.875H1.75V13.125H0.875V7.875H1.75V6.125H2.625V4.375H3.5V3.5H4.375V2.625H6.125V1.75H7.875V0.875H13.125V1.75H14.875V2.625H16.625V3.5H17.5V4.375H18.375V6.125H19.25V7.875H20.125Z" fill="currentColor"/>
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.3334 1.66665V0.833313H1.66671V1.66665H0.833374V18.3333H1.66671V19.1666H18.3334V18.3333H19.1667V1.66665H18.3334ZM10.8334 9.99998V16.6666H8.33337V7.49998H10.8334V8.33331H11.6667V7.49998H15V8.33331H15.8334V16.6666H13.3334V9.99998H10.8334ZM3.33337 6.66665V4.16665H5.83337V6.66665H3.33337ZM5.83337 7.49998V16.6666H3.33337V7.49998H5.83337Z" fill="currentColor"/>
    </svg>
  );
}

function EmailIcon(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M1.13635 5.68183H2.27272V4.54547H22.7273V5.68183H23.8636V20.4546H22.7273V21.5909H2.27272V20.4546H1.13635V5.68183ZM3.40908 19.3182H21.5909V10.2273H20.4545V11.3637H18.1818V12.5H15.9091V13.6364H13.6364V14.7727H11.3636V13.6364H9.0909V12.5H6.81817V11.3637H4.54544V10.2273H3.40908V19.3182ZM21.5909 6.8182H3.40908V7.95456H5.68181V9.09093H7.95453V10.2273H10.2273V11.3637H14.7727V10.2273H17.0454V9.09093H19.3182V7.95456H21.5909V6.8182Z" fill="currentColor"/>
    </svg>
  );
}

const EMAIL = "lilyyou56@gmail.com";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTooltipVisible(true);

      setTimeout(() => {
        setTooltipVisible(false); // starts the fade-out
      }, 1000);

      setTimeout(() => {
        setCopied(false); // removes it from the DOM after the fade finishes
      }, 1000 + 600); // match this to whatever your transition duration ends up being
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  }


  return (
  <>
    <img src="/assets/footer lily.png" alt="" className={styles.footerImage}
      />
    <footer className={styles.footer}>
      <span>designed with love by lily and a concerning amount of tabs open</span>
      <div className={styles.socials}>
        <a href="https://github.com/youlilyy" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GithubIcon />
        </a>
        <a href="https://linkedin.com/in/lily-you56" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedinIcon />
        </a>
        <div className={styles.copyWrap}>
          <button onClick={handleCopyEmail} aria-label="Copy email" className={styles.iconButton}>
            <EmailIcon />
          </button>
          {copied && (
          <span className={styles.copiedTooltip} style={{ opacity: tooltipVisible ? 1 : 0 }}>
          copied!
          </span>
          )}
        </div>
      </div>
    </footer>
    </>
  );
}