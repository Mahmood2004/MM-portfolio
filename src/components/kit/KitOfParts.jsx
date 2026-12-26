import { useEffect, useRef, useState } from "react";
import shot from "../../assets/images/beyond-the-sky-1600.webp";
import empty from "../../assets/images/beyond-the-sky-empty-1600.webp";
import phoneLarge from "../../assets/images/kit-still-phone-1170.webp";
import phoneSmall from "../../assets/images/kit-still-phone-390.webp";
import wideSmall from "../../assets/images/kit-still-wide-1440.webp";
import wideLarge from "../../assets/images/kit-still-wide-2880.webp";
import styles from "./KitOfParts.module.css";

/** What is said about the kit, and from which moment of the building. */
const captions = [
  [0, "Beyond the Sky, a site I built on my own, laid out like a kit."],
  [0.1, "First the cabinet: posts, news, projects and people, each with its own drawer."],
  [0.32, "Then the checks. Signing in and being allowed are two different questions."],
  [0.56, "The interface goes on last, piece by piece."],
  [0.97, "One site. Turn it around and everything is still there."],
];
const instructions = "Slide to put it together, or drag to look behind it.";

const captionAt = (progress) => captions.findLastIndex(([start]) => progress >= start);

function canDraw3d() {
  const context = document.createElement("canvas").getContext("webgl2");
  // Browsers allow only a few at a time, so this one is given back at once.
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

/**
 * The approved 3D kit, with "children" beside it. A still picture of it stands in while the scene
 * loads, and stays where the browser can't draw it.
 */
export function KitOfParts({ children }) {
  // "loading", then "live" when the scene is drawn or "still" when it can't be.
  const [mode, setMode] = useState("loading");
  const [caption, setCaption] = useState(0);
  const stage = useRef(null);
  const labels = useRef([]);
  const slider = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    let left = false;

    async function load() {
      if (!canDraw3d()) {
        setMode("still");
        return;
      }
      try {
        const { createKitScene } = await import("./kitScene.js");
        if (left) return;
        const created = await createKitScene({
          stage: stage.current,
          labels: labels.current,
          pictures: { shot, empty },
          onProgress(progress, building) {
            if (building) slider.current.value = Math.round(progress * 100);
            setCaption(captionAt(progress));
          },
          onAvailable: (available) => setMode(available ? "live" : "still"),
        });
        if (left) {
          created.destroy();
          return;
        }
        scene.current = created;
        setMode("live");
        // The visitor may have used the slider already.
        created.goTo(slider.current.value / 100);
      } catch {
        if (!left) setMode("still");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1).isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "200px" },
    );
    observer.observe(stage.current);

    return () => {
      left = true;
      observer.disconnect();
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  function build(value) {
    if (scene.current) scene.current.goTo(value, true);
    else slider.current.value = value * 100;
  }

  const interactive = mode !== "still";

  return (
    <section className={styles.kit}>
      <div className={styles.intro}>{children}</div>

      <div ref={stage} className={styles.stage} data-mode={mode}>
        <picture className={styles.still}>
          <source
            media="(max-width: 999px)"
            srcSet={`${phoneSmall} 390w, ${phoneLarge} 1170w`}
            sizes="100vw"
          />
          <img
            src={wideSmall}
            srcSet={`${wideSmall} 1440w, ${wideLarge} 2880w`}
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt=""
            fetchPriority="high"
          />
        </picture>
        {["Interface", "Permission checks", "Database"].map((label, i) => (
          <span
            key={label}
            ref={(element) => {
              labels.current[i] = element;
            }}
            className={styles.label}
            aria-hidden="true"
          >
            {label === "Permission checks" ? (
              <>
                <span className={styles.long}>Permission checks</span>
                <span className={styles.short}>Checks</span>
              </>
            ) : (
              label
            )}
          </span>
        ))}
      </div>

      <div className={styles.controls}>
        <p aria-live="polite">
          {captions[caption][1]}
          {caption === 0 && interactive && ` ${instructions}`}
        </p>
        <div hidden={!interactive}>
          <label className="visually-hidden" htmlFor="progress">
            How much of the site is put together
          </label>
          <input
            ref={slider}
            id="progress"
            type="range"
            min="0"
            max="100"
            defaultValue="0"
            onInput={(event) => scene.current?.goTo(event.target.value / 100)}
          />
          <div className={styles.ends}>
            <button type="button" onClick={() => build(0)}>
              In parts
            </button>
            <button type="button" onClick={() => build(1)}>
              Put together
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
