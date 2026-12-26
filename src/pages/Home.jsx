import { FourSidedHero } from "../components/hero/FourSidedHero.jsx";
import { About } from "../components/home/About.jsx";
import { Contact } from "../components/home/Contact.jsx";
import { Experience } from "../components/home/Experience.jsx";
import { MoreProjects } from "../components/home/MoreProjects.jsx";
import { ProjectWalk } from "../components/home/ProjectWalk.jsx";
import { Skills } from "../components/home/Skills.jsx";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";

export default function Home() {
  return (
    <SiteLayout footerLine>
      <FourSidedHero />
      <ProjectWalk />
      <MoreProjects />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </SiteLayout>
  );
}
