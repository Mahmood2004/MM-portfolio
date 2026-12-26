import { useRef, useState } from "react";
import { cv, email, gitHub, linkedIn } from "../../data/site.js";
import { Button } from "../button/Button.jsx";
import styles from "./Contact.module.css";

/** How long the sheet takes to settle on the pile before the email app opens. */
const SETTLE_TIME = 350;

function openEmailApp(message) {
  const link = document.createElement("a");
  // Emails separate lines with a carriage return and a line feed.
  const body = message.replace(/\r?\n/g, "\r\n");
  link.href = `mailto:${email}?subject=${encodeURIComponent("An idea")}&body=${encodeURIComponent(body)}`;
  link.click();
}

export function Contact() {
  const [idea, setIdea] = useState("");
  const [placed, setPlaced] = useState(false);
  const textarea = useRef(null);
  const message = idea.trim();

  function handleChange(event) {
    setIdea(event.target.value);
    setPlaced(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!message) {
      textarea.current.focus();
      return;
    }
    setPlaced(true);
    setTimeout(() => openEmailApp(message), SETTLE_TIME);
  }

  return (
    <section className={`wrap ${styles.contact}`} id="contact">
      <h2>
        You bring the top. <br />
        I’ll build what holds it&nbsp;up.
      </h2>

      <div className={styles.pile}>
        <div data-tone="ai" />
        <div data-tone="data" />
        <div data-tone="api" />
        <form
          className={styles.sheet}
          data-written={message ? true : undefined}
          data-placed={placed || undefined}
          onSubmit={handleSubmit}
        >
          <label htmlFor="idea">One line is enough. A product, a problem, half a thought.</label>
          <textarea
            ref={textarea}
            id="idea"
            name="idea"
            rows="3"
            placeholder="It would be useful if…"
            value={idea}
            onChange={handleChange}
          />
          <div className={styles.send}>
            <Button type="submit" large>
              Put it on top
            </Button>
            <span className="note">Opens your email app with your words in it.</span>
          </div>
        </form>
      </div>

      <div className={styles.direct}>
        <a className={styles.email} href={`mailto:${email}`}>
          {email}
        </a>
        <ul>
          <li>
            <a href={linkedIn}>LinkedIn</a>
          </li>
          <li>
            <a href={gitHub}>GitHub</a>
          </li>
          <li>
            <a href={cv}>Download CV</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
