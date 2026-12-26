import { SiteLayout } from "../layout/SiteLayout.jsx";
import styles from "./CaseStudy.module.css";

/** A project's page: its title and facts, its own sections, and the way to the next project. */
export function CaseStudy({ project, facts, next, children }) {
  return (
    <SiteLayout current="work">
      <header className={`wrap ${styles.header}`}>
        <h1>{project.name}</h1>
        <p className={styles.summary}>{project.summary}</p>
        <dl className={styles.facts}>
          {Object.entries(facts).map(([label, fact]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{fact}</dd>
            </div>
          ))}
        </dl>
      </header>

      {children}

      <div className={styles.end}>
        <div className="wrap">
          <div>
            <p className="note">Next project</p>
            <a className={styles.next} href={next.path}>
              {next.name}
            </a>
          </div>
          {project.code && <a href={project.code}>View my frontend code</a>}
        </div>
      </div>
    </SiteLayout>
  );
}
