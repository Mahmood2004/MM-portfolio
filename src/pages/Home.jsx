import { About } from "../components/about/about.jsx";
import { Contact } from "../components/contact/contact.jsx";
import { Experience } from "../components/experience/experience.jsx";
import { Hero } from "../components/hero/hero.jsx";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";
import { Projects } from "../components/project/project.jsx";
import { Skills } from "../components/skills/skills.jsx";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <SiteLayout>
      {/* The previous sections, until the approved ones replace them. */}
      <div className={styles.previous}>
        <Hero />
        <About />
        <Experience />
        <div id="work">
          <Projects />
        </div>
        <Skills />
        <Contact />
      </div>
    </SiteLayout>
  );
}
