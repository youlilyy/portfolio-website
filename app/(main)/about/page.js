import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.aboutMain}>
      <h1 className={styles.aboutHeading}>About Me</h1>

      <div className={styles.aboutLayout}>
        <div className={styles.aboutText}>
          <p>
            This page is still a work in progress and being implemented, but
            I didn&apos;t want to leave this completely blank!
          </p>
          <p>
            Hi, my name is Lily You (yes, feel free to make jokes about my
            last name). I grew up in Toronto, but my family&apos;s from
            Guangdong, China (Cantonese represent!). I&apos;m studying
            Computer Science at UofT, where my interests and skills live in
            the intersection of product design, UI/UX, software engineering,
            game design and graphic design.
          </p>
          <p>
            What fuels my soul? Good food, good views, travelling, shopping,
            badminton, video games and just being around my friends.
          </p>
          <p>
            Some of my all-time favourite video games include Hollow Knight,
            Cyberpunk 2077, Stray, Cloudpunk and Dave the Diver.
          </p>
          <p>
            Please feel free to contact me if you want to work together or
            just talk (please give me game recs)!
          </p>
          <p>And hopefully I finish this page soon...</p>
        </div>

        <div className={styles.aboutImageWrap}>
          <img
            src="/assets/about-me-1.png"
            alt="A collage of photos of Lily"
            className={styles.aboutImage}
          />
        </div>
      </div>
    </main>
  );
}