import { Band, Figure, Flow, Points, Text } from "../components/case-study/Band.jsx";
import { CaseStudy } from "../components/case-study/CaseStudy.jsx";
import { digitalHubLms, nexPay } from "../data/projects.js";
import { nexPay as screenshots } from "../data/screenshots.js";

const facts = {
  "My role": "Frontend, with some backend contribution",
  Team: "Backend and AI service are team work",
  Status: "Not finished",
  Code: <a href={nexPay.code}>NexPay-Frontend on GitHub</a>,
};

export default function NexPay() {
  return (
    <CaseStudy project={nexPay} facts={facts} next={digitalHubLms}>
      <Band tone="screen" layer="Screen" title="Screen" note="What people see and use">
        <Text>
          <p>
            Sign-in, the wallet dashboard, transfers, deposits, currency conversion, transaction
            history, notifications, an admin area and the assistant’s chat screen.
          </p>
          <p>Built with Next.js, React, TypeScript, Tailwind CSS and Zustand.</p>
        </Text>
        <Figure
          image={screenshots.dashboard}
          alt="NexPay dashboard with balance and recent transactions"
        >
          Dashboard: balance, currency switch and recent transactions. Test data.
        </Figure>
        <Figure size="half" image={screenshots.send} alt="Send money form">
          Send money: find a person by phone number, then review before sending.
        </Figure>
        <Figure size="narrow" image={screenshots.exchange} alt="Currency exchange form">
          Conversion between USD, EUR and LBP. Cropped.
        </Figure>
        <Points
          points={[
            [
              "Calls live in one place",
              "Requests sit in service files, so components only deal with the interface.",
            ],
            [
              "Sessions renew quietly",
              "When the access token expires, the app renews it and repeats the request once.",
            ],
            [
              "History loads as you scroll",
              "Transactions arrive page by page, with placeholders while they load.",
            ],
          ]}
        />
      </Band>

      <Band tone="api" layer="API" title="API" note="The rules behind each click">
        <Text>
          <p>
            <strong>
              From here down is mostly my teammates’ work, with some backend contribution from me.
            </strong>
          </p>
          <p>A Fastify service handles accounts, transfers, conversion and Stripe deposits.</p>
        </Text>
        <Flow
          steps={[
            ["Screen", "Next.js app"],
            ["API", "Fastify"],
            ["Data", "PostgreSQL"],
            ["AI service", "Reads transactions"],
          ]}
        />
      </Band>

      <Band tone="data" layer="Data" title="Data" note="What the system remembers">
        <Text>
          <p>
            PostgreSQL with Prisma. Each wallet keeps a balance per currency, and every movement is
            written to a ledger.
          </p>
        </Text>
      </Band>

      <Band tone="ai" layer="AI" title="AI" note="Answers in plain language">
        <Text>
          <p>
            A person asks about their own money, in a chat screen I built. The service finds the
            matching transactions in Qdrant and a local Llama model writes the answer.
          </p>
        </Text>
        <Figure
          image={screenshots.assistant}
          alt="Chat asking about the last transfer and the last three top-ups"
        >
          The assistant answering two questions about a test account.
        </Figure>
      </Band>
    </CaseStudy>
  );
}
