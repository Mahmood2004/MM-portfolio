import styles from "./experience.module.css";
import { motion } from "framer-motion";
import { experienceData } from "../../data/data";

export function Experience() {
  return (
    <>
      {/* Experience Section */}
      <section className={styles.experience} id="experience">
        <h3>Professional Experience</h3>
        <div className={styles.timeline}>
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className={styles.timelineDate}>{exp.date}</div>

              <h4>{exp.title}</h4>

              <p>{exp.company}</p>

              <ul>
                {exp.tasks.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
