import { useState } from "react";
import logos from "../../assets/images/skill-logos.svg";
import { skillLayers } from "../../data/skills.js";
import styles from "./Skills.module.css";

export function Skills() {
  const [current, setCurrent] = useState(skillLayers[0].tone);

  return (
    <section className={`wrap ${styles.skills}`}>
      <div>
        <h2>What I work with</h2>
        <div className={styles.choices} role="group" aria-label="Choose a layer">
          {skillLayers.map(({ tone, name, note }) => (
            <button
              key={tone}
              type="button"
              aria-pressed={tone === current}
              onClick={() => setCurrent(tone)}
            >
              <span className={styles.swatch} data-tone={tone} />
              <strong>{name}</strong>
              <span className="note">{note}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.layers}>
        {skillLayers.map(({ tone, columns, skills }, i) => (
          <div
            key={tone}
            className={`${styles.layer} ${tone === current ? styles.raised : ""}`}
            data-tone={tone}
            style={{ "--order": i }}
          >
            <ul style={{ "--columns": columns, "--fewer-columns": skills.length > 3 ? 3 : 2 }}>
              {skills.map(({ name, logo, color }) => (
                <li key={name} style={{ "--brand": color }}>
                  <svg aria-hidden="true">
                    <use href={`${logos}#${logo}`} />
                  </svg>
                  <b>{name}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
