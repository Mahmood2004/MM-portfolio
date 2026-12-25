import styles from "./Logo.module.css";

/** <Mahmood/>, where the slash of the tag is also the stem of the last letter. */
export function Logo({ playOnTouch = false }) {
  return (
    <a className={`${styles.logo} ${playOnTouch ? styles.playOnTouch : ""}`} href="/">
      <span className={styles.drawing} role="img" aria-label="Mahmood, home page">
        <svg className={styles.open} viewBox="0 0 44 100">
          <path d="M38 8 9 50 38 92" />
        </svg>
        <b>Mahmoo</b>
        <svg className={styles.d} viewBox="0 0 80 100">
          <circle cx="31" cy="62" r="22.5" />
          <path className={styles.slash} d="M72 3 47.5 97" />
        </svg>
        <svg className={styles.close} viewBox="0 0 44 100">
          <path d="M6 8 35 50 6 92" />
        </svg>
      </span>
    </a>
  );
}
