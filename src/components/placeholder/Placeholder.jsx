import "../../styles/fonts.css";
import styles from "./Placeholder.module.css";

/** Holds a page's address until its approved design is built. */
export function Placeholder({ title }) {
  return (
    <main className={styles.page}>
      <h1>{title}</h1>
      <p>
        <a href="/">Go to the home page</a>
      </p>
    </main>
  );
}
