import { experience } from "../../data/experience.js";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className="wrap">
        <h2>Experience</h2>
      </div>
      <div className={styles.layers}>
        {experience.map(({ company, role, dates, place, summary, tasks, tools }) => (
          <div key={company} className={styles.layer}>
            <div className={`wrap ${styles.job}`}>
              <h3>
                {company}
                <small>{role}</small>
              </h3>
              <div className={styles.work}>
                <p>{summary}</p>
                <ul>
                  {tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
                {tools && <p className="note">{tools}</p>}
              </div>
              <p className={`note ${styles.dates}`}>
                {dates}
                {place && (
                  <>
                    <br />
                    {place}
                  </>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
