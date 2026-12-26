import { beyondTheSky, wardrobe } from "../../data/projects.js";
import styles from "./MoreProjects.module.css";

export function MoreProjects() {
  return (
    <section className={`wrap ${styles.more}`}>
      <h2>More projects</h2>
      <div className={styles.grid}>
        <article className={styles.large}>
          <figure>
            <img
              {...beyondTheSky.image}
              sizes="(max-width: 760px) 100vw, 750px"
              alt="Beyond the Sky home page"
              loading="lazy"
            />
          </figure>
          <div className={styles.layers}>
            <span data-tone="screen">Screen: Next.js</span>
            <span data-tone="api">API: Next.js</span>
            <span data-tone="data">Data: PostgreSQL</span>
          </div>
          <h3>
            <a href={beyondTheSky.path}>{beyondTheSky.name}</a>
          </h3>
          <p>
            {beyondTheSky.summary} {beyondTheSky.part}
          </p>
        </article>

        <article className={styles.small}>
          <figure>
            <img
              {...wardrobe.image}
              sizes="(max-width: 760px) 100vw, 520px"
              alt="3D-wARdrobe fitting room"
              loading="lazy"
            />
          </figure>
          <h3>
            <a href={wardrobe.path}>{wardrobe.name}</a>
          </h3>
          <p>{wardrobe.summary}</p>
          <p className="note">Frontend, 2024. React, Node.js, Express, MongoDB</p>
        </article>
      </div>
    </section>
  );
}
