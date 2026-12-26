import { Band, Points, Text } from "../components/case-study/Band.jsx";
import { CaseStudy } from "../components/case-study/CaseStudy.jsx";
import { HarvestPath } from "../components/case-study/HarvestPath.jsx";
import { atizanLedger, nexPay } from "../data/projects.js";

const facts = {
  "My role": "Full Stack Web Developer at RADIKAL",
  Period: "June–December 2026",
  "My focus": "Frontend, plus parts of the backend with the team",
  "Built with": "Angular, React Native, TypeScript, NestJS, Node.js, PostgreSQL",
};

export default function AtizanLedger() {
  return (
    <CaseStudy project={atizanLedger} facts={facts} next={nexPay}>
      <HarvestPath />

      <Band tone="screen" layer="Screen" title="Screen" note="What people see and use">
        <Text>
          <p>
            This was my main focus. I developed web interfaces in Angular and mobile interfaces in
            React Native.
          </p>
          <p>
            I also developed and maintained frontend unit and E2E tests to validate functionality
            and prevent regressions.
          </p>
        </Text>
      </Band>

      <Band tone="api" layer="API" title="API" note="The rules behind each click">
        <Text>
          <p>I worked on parts of the backend with the team, in NestJS and Node.js.</p>
        </Text>
      </Band>

      <Band tone="data" layer="Data" title="Data" note="What the system remembers">
        <Text>
          <p>
            The platform stores its data in PostgreSQL. Its structure is not described publicly.
          </p>
        </Text>
      </Band>

      <Band title="Around the code">
        <Points
          points={[
            ["Planning", "I took part in planning the development work."],
            ["Proposing", "I proposed implementation tasks."],
            ["Distributing", "I helped distribute tasks within the team."],
          ]}
        />
      </Band>
    </CaseStudy>
  );
}
