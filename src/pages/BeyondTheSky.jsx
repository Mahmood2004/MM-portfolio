import { Button } from "../components/button/Button.jsx";
import { Band, Flow, Text } from "../components/case-study/Band.jsx";
import { NextProject } from "../components/case-study/CaseStudy.jsx";
import { KitOfParts } from "../components/kit/KitOfParts.jsx";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";
import { beyondTheSky, wardrobe } from "../data/projects.js";
import styles from "./BeyondTheSky.module.css";

export default function BeyondTheSky() {
  const { name, summary, code } = beyondTheSky;

  return (
    <SiteLayout current="work">
      <KitOfParts>
        <h1 className={styles.title}>{name}</h1>
        <p className={styles.part}>I built all of its layers</p>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.actions}>
          <Button href={code}>View the code</Button>
          <a href="#access">How access works</a>
        </div>
      </KitOfParts>

      <section className={styles.facts} aria-label="Project facts">
        <dl className="wrap">
          <div>
            <dt>My role</dt>
            <dd>All layers</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL</dd>
          </div>
          <div>
            <dt>Code</dt>
            <dd>
              <a href={code}>beyond-the-sky on GitHub</a>
            </dd>
          </div>
        </dl>
      </section>

      <Band id="access" tone="api" title="What happens when an admin edits a post">
        <Text>
          <p>
            Admin access isn’t all or nothing. Each action has its own permission, so someone can
            write for the blog without being able to open the list of users.
          </p>
        </Text>
        <Flow
          steps={[
            ["Request", "“Edit this post”"],
            ["Signed in?", "JWT session"],
            ["Allowed?", "Blog update permission"],
            ["Saved", "PostgreSQL"],
          ]}
        />
      </Band>

      <NextProject next={wardrobe} code={code} codeLabel="View the code" />
    </SiteLayout>
  );
}
