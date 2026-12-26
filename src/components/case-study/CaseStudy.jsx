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

      <NextProject next={next} code={project.code} codeLabel="View my frontend code" />
    </SiteLayout>
  );
}

/** The way on at the bottom of a case study, with the project's code if it is public. */
export function NextProject({ next, code, codeLabel }) {
  return (
    <div className={styles.end}>
      <div className="wrap">
        <div>
          <p className="note">Next project</p>
          <a className={styles.next} href={next.path}>
            {next.name}
          </a>
        </div>
        {code && <a href={code}>{codeLabel}</a>}
      </div>
    </div>
  );
}
