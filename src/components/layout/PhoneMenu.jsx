import { cv, sections } from "../../data/site.js";
import styles from "./PhoneMenu.module.css";

export function PhoneMenu({ open, onNavigate }) {
  return (
    <nav id="menu" className={styles.menu} aria-label="Main" data-open={open || undefined}>
      {sections.map(({ id, label, note, tone }) => (
        <a key={id} href={`/#${id}`} data-tone={tone} onClick={onNavigate}>
          {label}
          <span>{note}</span>
        </a>
      ))}
      <a href={cv} data-tone="screen">
        CV
        <span>PDF</span>
      </a>
    </nav>
  );
}
