import { About } from "../components/about/about.jsx";
import { Contact } from "../components/contact/contact.jsx";
import { Experience } from "../components/experience/experience.jsx";
import { FourSidedHero } from "../components/hero/FourSidedHero.jsx";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";
import { Projects } from "../components/project/project.jsx";
import { Skills } from "../components/skills/skills.jsx";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <SiteLayout>
      <FourSidedHero />
      {/* The previous sections, until the approved ones replace them. */}
      <div className={styles.previous}>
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
