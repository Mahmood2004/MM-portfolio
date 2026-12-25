import styles from "./Layers.module.css";

/** A stack of layers seen from above. className places it, and can size it with --stack-scale. */
export function LayerStack({ className = "", children }) {
  return <div className={`${styles.stack} ${className}`}>{children}</div>;
}

/** One sheet of the stack. Level 1 is the top. A missing layer is only a dashed outline. */
export function Layer({ level, tone, missing = false, className = "", children }) {
  return (
    <div
      className={`${styles.layer} ${missing ? styles.missing : ""} ${className}`}
      data-level={level}
      data-tone={tone}
    >
      {children}
    </div>
  );
}

/** The name of a layer, with a line that leads to it. */
export function LayerLabel({ title, note, className = "" }) {
  return (
    <p className={`${styles.label} ${className}`}>
      <strong>{title}</strong>
      <span className="note">{note}</span>
    </p>
  );
}
