import styles from "./Band.module.css";

/** A full-width section. With a "layer" it carries that layer's colour and name on its edge. */
export function Band({ id, tone, layer, title, note, children }) {
  return (
    <section
      id={id}
      className={`${styles.band} ${layer ? styles.layer : ""}`}
      data-band={tone}
    >
      {layer && (
        <div className={styles.edge} data-tone={tone}>
          <span data-tone={tone}>{layer}</span>
        </div>
      )}
      <div className={`wrap ${styles.content}`}>
        <h2>
          {title}
          {note && <small>{note}</small>}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Text({ children }) {
  return <div className={styles.text}>{children}</div>;
}

/** A screenshot. "size" is full, wide, half, narrow or phone, from the widest to the smallest. */
export function Figure({ size = "full", image, alt, children }) {
  return (
    <figure className={styles.figure} data-size={size}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        style={{ aspectRatio: image.ratio }}
        alt={alt}
        loading="lazy"
      />
      <figcaption className="note">{children}</figcaption>
    </figure>
  );
}

/** What passes from one part of the system to the next, as [name, detail] pairs. */
export function Flow({ steps }) {
  return (
    <ol className={styles.flow}>
      {steps.map(([name, detail]) => (
        <li key={name}>
          <div>
            <strong>{name}</strong>
            {detail}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Three short points beside each other, as [title, text] pairs. */
export function Points({ points }) {
  return (
    <ul className={styles.points}>
      {points.map(([title, text]) => (
        <li key={title}>
          <strong>{title}</strong>
          {text}
        </li>
      ))}
    </ul>
  );
}
