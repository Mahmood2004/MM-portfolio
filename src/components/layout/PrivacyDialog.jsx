import { useRef } from "react";
import { email } from "../../data/site.js";
import styles from "./PrivacyDialog.module.css";

/**
 * What the footer's Privacy button opens, through "ref". The browser's own <dialog> keeps the keyboard
 * inside, closes on Escape and gives the focus back to the button.
 */
export function PrivacyDialog({ ref }) {
  const pressedOutside = useRef(false);

  // The dialog has no padding of its own, so only a press on the backdrop lands on the element itself.
  const isOutside = (event) => event.target === event.currentTarget;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="privacy-title"
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event);
      }}
      onClick={(event) => {
        // Selecting text and letting go outside is not a click outside.
        if (pressedOutside.current && isOutside(event)) ref.current.close();
      }}
    >
      <div className={styles.notice}>
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={() => ref.current.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4 20 20M20 4 4 20" />
          </svg>
        </button>
        <h2 id="privacy-title">Privacy</h2>
        <p>
          This site uses Vercel Web Analytics to understand which pages are visited and how
          visitors find them.
        </p>
        <p>
          It may collect information such as the page address, referring website, visit time,
          approximate geographic location, device type, operating system, and browser type.
        </p>
        <p>
          Vercel Web Analytics does not use third-party cookies. It uses a visitor identifier
          generated from request information, with the visitor session discarded after 24 hours.
        </p>
        <p>
          Analytics data is processed by Vercel and presented to me through aggregated statistics
          so I can understand how my portfolio is being used.
        </p>
        <p>
          For privacy-related questions, contact me at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </dialog>
  );
}
