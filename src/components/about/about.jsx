import styles from "./about.module.css";
import { statsData } from "../../data/data";

export function About() {
  return (
    <>
      {/* About Section */}
      <section className={styles.about} id="about">
        <div className={styles.aboutTitle}>
          <h1>About Me</h1>
          <div className={styles.underline}></div>
        </div>
        <div className={styles.aboutText}>
          <p className={styles.introText}>
            I’m a Full Stack Developer with a strong focus on performance,
            scalability, and clean user experience. I specialize in building
            end-to-end web applications using modern JavaScript ecosystems and
            backend frameworks.
          </p>
          <p>
            My approach combines solid software engineering principles with
            practical product thinking; from architecture and API design to
            responsive UI development.
          </p>
          <p>
            With hands-on experience in both freelance and team environments,
            I’ve worked on real-world systems involving authentication,
            role-based access, REST APIs, and AI-integrated features. I’m also
            comfortable adapting quickly to new technologies and delivering
            production-ready solutions independently.
          </p>
          <div className={styles.experienceHighlights}>
            {statsData.map((item, index) => (
              <div key={index} className={styles.highlightCard}>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
