import { useState } from "react";
import { Layer, LayerLabel, LayerStack } from "../layers/Layers.jsx";
import styles from "./LmsLayers.module.css";

/** From the top of the stack down. "parts" is what is printed on a layer. */
const layers = [
  {
    tone: "screen",
    name: "Screen",
    note: "What people see and use",
    title: "Three dashboards, one app",
    text: "Students follow courses, hand in work and read feedback. Instructors run assignments and attendance. Admins manage people and skills. I built this layer.",
    flow: [
      ["React", "TypeScript, Tailwind CSS"],
      ["React Router", "A route for each role"],
    ],
  },
  {
    tone: "api",
    name: "API",
    note: "The rules behind each click",
    parts: ["Sign-in", "Roles", "Courses", "Assignments", "Attendance", "Notifications"],
    title: "Every click is checked",
    text: "A Node.js and Express backend handles accounts, courses, submissions and attendance. The team built it, and my screens talk to it.",
    flow: [
      ["Screen", "Asks"],
      ["Node.js, Express", "Checks the role"],
      ["PostgreSQL", "Answers"],
    ],
  },
  {
    tone: "data",
    name: "Data",
    note: "What the system remembers",
    parts: ["Courses", "Skills", "People", "Submissions", "Attendance", "Files", "Feedback"],
    title: "What stays between visits",
    text: "People, courses, submissions and attendance live in PostgreSQL, through Prisma. Uploaded files are kept in separate storage.",
    flow: [
      ["Prisma", "Reads and writes"],
      ["PostgreSQL", "Records"],
      ["Storage", "Files"],
    ],
  },
  {
    tone: "ai",
    name: "AI",
    note: "Answers in plain language",
    parts: ["Question", "Course material", "Answer"],
    title: "Answers from course material",
    text: "The question goes to a separate service. It finds matching course material, then Gemini writes the answer. The chat screen is my part of it.",
    flow: [
      ["Chat screen", "A question"],
      ["FastAPI, Qdrant", "Finds material"],
      ["Gemini", "Writes the answer"],
    ],
  },
];

/** Until a layer is chosen all four are shown, with the text of the first. */
const NONE = -1;

export function LmsLayers({ screen }) {
  const [chosen, setChosen] = useState(NONE);
  const described = Math.max(chosen, 0);

  return (
    <section className={styles.layers} aria-label="The four layers of DigitalHub LMS">
      <div className={styles.stage}>
        <div role="img" aria-label="Four separated layers: screen, API, data and AI">
          <LayerStack className={styles.stack}>
            {/* From the bottom up, so that each layer is painted over the one below it. */}
            {layers
              .map(({ tone, parts }, i) => (
                <Layer
                  key={tone}
                  level={i + 1}
                  tone={tone}
                  className={`${styles.layer} ${i < chosen ? styles.outline : ""} ${i === chosen ? styles.chosen : ""}`}
                >
                  {parts ? (
                    <div className={styles.parts} data-count={parts.length}>
                      {parts.map((part) => (
                        <b key={part}>{part}</b>
                      ))}
                    </div>
                  ) : (
                    <img {...screen} alt="" fetchPriority="high" />
                  )}
                </Layer>
              ))
              .reverse()}
          </LayerStack>
        </div>
        <div className={styles.labels} role="group" aria-label="Choose a layer">
          {layers.map(({ tone, name, note }, i) => (
            <LayerLabel
              key={tone}
              className={styles.label}
              title={name}
              note={note}
              aria-pressed={i === chosen}
              onClick={() => setChosen(i)}
            />
          ))}
        </div>
      </div>

      <div className={styles.descriptions} aria-live="polite">
        {layers.map(({ tone, title, text, flow }, i) => (
          <div key={tone} className={styles.description} data-tone={tone} hidden={i !== described}>
            <h2>{title}</h2>
            <p>{text}</p>
            <ul>
              {flow.map(([name, detail]) => (
                <li key={name}>
                  <b>{name}</b> {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
