import portraitLarge from "../../assets/images/portrait-1024.webp";
import portraitSmall from "../../assets/images/portrait-640.webp";
import { name } from "../../data/site.js";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.portrait}>
        <img
          src={portraitLarge}
          srcSet={`${portraitSmall} 640w, ${portraitLarge} 1024w`}
          sizes="970px"
          alt={`${name}, smiling, in a dark suit`}
          loading="lazy"
        />
      </div>
      <div className={`wrap ${styles.content}`}>
        <h2>People meet the product. Never the code.</h2>
        <div className={styles.text}>
          <p>
            I’m a full stack developer with a computer science background. The interface is where
            I’m strongest, and I’m at home in the backend that has to hold it up.
          </p>
          <p>
            I like software that is well put together: structured so it can grow, clear to the
            person using it, and reliable when it matters. I work with modern web tools, and I use
            AI when it gives someone a real answer or saves them real time.
          </p>
        </div>
        <p className={styles.education}>
          <b>Bachelor of Computer Science</b>
          <br />
          Beirut Arab University, Debbieh
          <br />
          September 2021–May 2024, GPA 3.68 / 4.0
        </p>
      </div>
    </section>
  );
}
