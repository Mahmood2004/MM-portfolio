import styles from "./Button.module.css";

/** A link when it has an href, otherwise a button. */
export function Button({ large = false, ...props }) {
  const className = large ? `${styles.button} ${styles.large}` : styles.button;
  return props.href ? (
    <a className={className} {...props} />
  ) : (
    <button type="button" className={className} {...props} />
  );
}
