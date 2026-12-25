import { cv, sections } from "../../data/site.js";
import styles from "./Header.module.css";
import { Logo } from "./Logo.jsx";

export function Header({ current, menuOpen, menuButton, onToggleMenu }) {
  return (
    <header className={`wrap ${styles.header}`}>
      <Logo playOnTouch />

      <nav className={styles.nav} aria-label="Main">
        {sections.map(({ id, label }) => (
          <a key={id} href={`/#${id}`} aria-current={id === current ? "true" : undefined}>
            {label}
          </a>
        ))}
        <a href={cv}>CV</a>
      </nav>

      <button
        ref={menuButton}
        type="button"
        className={styles.menuButton}
        aria-label="Main menu"
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={onToggleMenu}
      >
        <svg viewBox="0 0 64 40" aria-hidden="true">
          <path d="M20 6 7 20 20 34" />
          <path className={styles.slash} pathLength="1" d="M38 3 26 37" />
          <path d="M44 6 57 20 44 34" />
        </svg>
      </button>
    </header>
  );
}
