import React from "react";
import styles from "./project.module.css";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../../data/data";

export function Projects() {
  return (
    <>
      {/* Project Section */}
      <section className={styles.projects} id="projects">
        <div className={styles.projectTitle}>
          <h1>Featured Projects</h1>
          <div className={styles.underline}></div>
        </div>
        <div className={styles.projectsGrid}>
          {[...projectsData].reverse().map((project, index) => (
            <motion.div
              key={project.id}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* IMAGE SECTION */}
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} />

                {/* GitHub Link */}
                {project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.githubOverlay}
                  >
                    <FaGithub style={{ marginRight: "8px" }} />
                    View Code
                  </a>
                )}
              </div>

              {/* CONTENT */}
              <div className={styles.projectContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.projectTechnologies}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
