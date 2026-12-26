import { Band, Figure, Flow, Text } from "../components/case-study/Band.jsx";
import { CaseStudy } from "../components/case-study/CaseStudy.jsx";
import { atizanLedger, wardrobe } from "../data/projects.js";
import { wardrobe as screenshots } from "../data/screenshots.js";

const facts = {
  "My role": "Frontend Developer",
  Project: "Team project, 2024",
  "Built with": "React, Node.js, Express, MongoDB",
};

export default function Wardrobe() {
  return (
    <CaseStudy project={wardrobe} facts={facts} next={atizanLedger}>
      <Band tone="screen" title="Try it on first" note="The idea in one screen">
        <Text>
          <p>
            I worked on the frontend. A shopper adjusts the figure’s skin color and body shape,
            picks a piece of clothing, and sees it on the figure before buying.
          </p>
        </Text>
        <Figure
          size="wide"
          image={screenshots.fittingRoom}
          alt="A 3D figure beside five pieces of clothing"
        >
          The fitting room, with the figure on the left and the clothes on the right.
        </Figure>
        <Flow
          steps={[
            ["Screen", "React"],
            ["API", "Node.js, Express"],
            ["Data", "MongoDB"],
          ]}
        />
      </Band>
    </CaseStudy>
  );
}
