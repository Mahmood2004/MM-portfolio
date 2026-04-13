import React from "react";
import styles from "./skills.module.css";
import { techsRow1, techsRow2 } from "../../data/data";

export function Skills() {
  return (
    <>
      {/* Skills Section*/}
      <section className={styles.technologies} id="skills">
        <h2 className={styles.techTitle}>Technologies & Tools</h2>
        <div className={styles.underline}></div>
        <div className={styles.techGrid}>
          <div className={styles.marqueeWrapper}>
            {/* ROW 1 → LEFT TO RIGHT */}
            <div className={styles.marquee + " " + styles.leftToRight}>
              {[...techsRow1, ...techsRow1].map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div key={index} className={styles.techCard}>
                    <div
                      className={styles.techIcon}
                      style={{ color: tech.color }}
                    >
                      <Icon />
                    </div>
                    <p className={styles.techName}>{tech.name}</p>
                  </div>
                );
              })}
            </div>

            {/* ROW 2 → RIGHT TO LEFT */}
            <div className={styles.marquee + " " + styles.rightToLeft}>
              {[...techsRow2, ...techsRow2].map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div key={index} className={styles.techCard}>
                    <div
                      className={styles.techIcon}
                      style={{ color: tech.color }}
                    >
                      <Icon />
                    </div>
                    <p className={styles.techName}>{tech.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
