import { useEffect, useRef, useState } from "react";
import { cv, name } from "../../data/site.js";
import { Button } from "../button/Button.jsx";
import styles from "./FourSidedHero.module.css";
import { SIDES, createTurntable } from "./turntable.js";

const buttons = [
  { side: "front", from: "Front", word: "UI" },
  { side: "side", from: "Side", word: "API" },
  { side: "top", from: "Above", word: "DB" },
  { side: "below", from: "Below", word: "AI" },
];

const captions = {
  open: (
    <>
      One application, cut through the middle.{" "}
      <span className={styles.withMouse}>Drag it, or pick a side to read it.</span>
      <span className={styles.withTouch}>Swipe it, or pick a side to read it.</span>
    </>
  ),
  front: "From the front it’s an interface, the side most people ever see.",
  side: "Same object from the side. Now it’s the API that everything passes through.",
  top: "Look down on the cut and there is the database, where things are kept.",
  below: "Go underneath and there is the AI, working out of sight.",
  free: "Keep turning. It lines up from four places.",
};

const TOUR_PAUSE = 2100;

export function FourSidedHero() {
  const [view, setView] = useState("open");
  const canvas = useRef(null);
  const turntable = useRef(null);
  const tour = useRef(0);

  const stopTour = () => clearTimeout(tour.current);

  useEffect(() => {
    turntable.current = createTurntable(canvas.current, { onGrab: stopTour, onView: setView });
    return () => {
      stopTour();
      turntable.current.destroy();
    };
  }, []);

  useEffect(() => {
    turntable.current.show(view);
  }, [view]);

  function startTour() {
    stopTour();
    const [first, ...rest] = [...SIDES, "open"];
    setView(first);
    const next = () => {
      setView(rest.shift());
      if (rest.length) tour.current = setTimeout(next, TOUR_PAUSE);
    };
    tour.current = setTimeout(next, TOUR_PAUSE);
  }

  function choose(side) {
    stopTour();
    setView(side === view ? "open" : side);
  }

  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <h1>{name}</h1>
        <p className={styles.role}>Full Stack Developer</p>
        <p className={styles.text}>
          I build web applications from the screen down to the database, and bring in AI where it
          has a real job to do.
        </p>
        <div className={styles.actions}>
          <Button href="#work">See the work</Button>
          <a href={cv}>Download CV</a>
        </div>
      </div>

      <canvas
        ref={canvas}
        className={styles.object}
        role="img"
        aria-label="A solid object that reads UI from the front, API from the side, DB from above and AI from below"
      />

      <div className={styles.controls}>
        <div className={styles.sides} role="group" aria-label="Look at the object from">
          {buttons.map(({ side, from, word }) => (
            <button
              key={side}
              type="button"
              aria-pressed={side === view}
              onClick={() => choose(side)}
            >
              <span>{from}</span> <b>{word}</b>
            </button>
          ))}
        </div>
        <button type="button" className={styles.tour} onClick={startTour}>
          Turn it for me
        </button>
        <p className={styles.caption} aria-live="polite">
          {captions[view]}
        </p>
      </div>
    </section>
  );
}
