import { useState } from "react";
import {
  atizanLedger,
  beyondTheSky,
  digitalHubLms,
  nexPay,
  wardrobe,
} from "../../data/projects.js";
import styles from "./ProjectWalk.module.css";

/** In the order they hang in the corridor: left wall, right wall, left wall... */
const projects = [atizanLedger, nexPay, digitalHubLms, beyondTheSky, wardrobe];

export function ProjectWalk() {
  const [current, setCurrent] = useState(projects.indexOf(nexPay));

  return (
    <section className={styles.walk} id="work" aria-label="Projects">
      <div
        className={styles.corridor}
        role="img"
        aria-label="A corridor with five project screens on its walls"
        data-wall={current % 2 ? "right" : "left"}
        style={{ "--at": current }}
      >
        {["floor", "leftWall", "rightWall"].map((surface) => (
          <div key={surface} className={styles.group}>
            <div className={styles[surface]} />
          </div>
        ))}
        <div className={styles.group}>
          <div className={styles.end}>More on GitHub</div>
        </div>
        <div className={styles.group}>
          <div className={styles.ceiling} />
          {projects.map(({ path, image }, i) => (
            <div
              key={path}
              className={styles.screen}
              data-wall={i % 2 ? "right" : "left"}
              style={{ "--stop": i }}
            >
              <img
                {...image}
                sizes="(max-width: 760px) 430px, 820px"
                alt=""
                fetchPriority="low"
              />
            </div>
          ))}
        </div>
      </div>

      <div className={`wrap ${styles.below}`}>
        <div className={styles.details} aria-live="polite">
          {projects.map(({ name, path, summary, part }, i) => (
            <div key={path} hidden={i !== current}>
              <h2>{name}</h2>
              <p>{summary}</p>
              <p className={styles.part}>{part}</p>
              <a href={path}>Open the case study</a>
            </div>
          ))}
        </div>
        <div className={styles.stops} role="group" aria-label="Walk to a project">
          {projects.map(({ name, path }, i) => (
            <button
              key={path}
              type="button"
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
