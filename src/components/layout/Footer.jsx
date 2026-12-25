import { cv, email, gitHub, linkedIn, name, sections } from "../../data/site.js";
import styles from "./Footer.module.css";
import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <Logo />
      <nav className={styles.elsewhere} aria-label="Elsewhere">
        <a href={`mailto:${email}`}>Email</a>
        <a href={linkedIn}>LinkedIn</a>
        <a href={gitHub}>GitHub</a>
        <a href={cv}>CV</a>
      </nav>
      <nav className={styles.sections} aria-label="Footer">
        {sections.map(({ id, label }) => (
          <a key={id} href={`/#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <p>© 2027 {name}</p>
    </footer>
  );
}
