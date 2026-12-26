import { Band, Figure, Points } from "../components/case-study/Band.jsx";
import { CaseStudy } from "../components/case-study/CaseStudy.jsx";
import { LmsLayers } from "../components/case-study/LmsLayers.jsx";
import { beyondTheSky, digitalHubLms } from "../data/projects.js";
import { lms as screenshots } from "../data/screenshots.js";

const facts = {
  "My role": "Frontend",
  Team: "Backend and AI service are team work",
  Status: "Not finished",
  Code: <a href={digitalHubLms.code}>LMS-Frontend on GitHub</a>,
};

export default function DigitalHubLms() {
  const { src, srcSet } = screenshots.assignments;

  return (
    <CaseStudy project={digitalHubLms} facts={facts} next={beyondTheSky}>
      <LmsLayers screen={{ src, srcSet, sizes: "(max-width: 760px) 400px, 640px" }} />

      <Band tone="screen" title="The part I built" note="Real interface, demo data">
        <Points
          points={[
            [
              "Each role sees its own app",
              "Routes check that a person is signed in and has the right role.",
            ],
            [
              "The assistant has its own line",
              "It talks to a separate service, through its own client.",
            ],
            [
              "Requests sorted by role",
              "Service files are grouped by who uses them and for what.",
            ],
          ]}
        />
        <Figure
          image={screenshots.assignments}
          alt="Student assignments page with a pending and a reviewed assignment"
        >
          Student view: one assignment to submit, one returned with a rating and written feedback.
        </Figure>
        <Figure size="wide" image={screenshots.attendance} alt="Instructor attendance page">
          Instructor view: attendance for a session, which can be downloaded as a spreadsheet.
        </Figure>
        <Figure size="phone" image={screenshots.phone} alt="Assignments page on a phone">
          The student page on a phone.
        </Figure>
        <Figure
          image={screenshots.assistant}
          alt="The assistant’s empty chat screen with three saved chats"
        >
          The assistant’s chat screen. Conversations are saved, so students can come back to them.
        </Figure>
      </Band>
    </CaseStudy>
  );
}
