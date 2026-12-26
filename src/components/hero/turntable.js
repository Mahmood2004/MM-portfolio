import { createCanvasRenderer } from "./canvasRenderer.js";
import { createWebglRenderer } from "./webglRenderer.js";

const QUARTER = Math.PI / 2;

/** Where the object is turned to for each view: left or right, then up or down. */
const ANGLES = {
  open: [-0.66, 0.4],
  front: [0, 0],
  side: [-QUARTER, 0],
  top: [0, QUARTER],
  below: [0, -QUARTER],
};

/** The least of the object's space a canvas shows from top to bottom, so that wide ones don't cut it off. */
const UNITS_DOWN = 7.07;

export const SIDES = ["front", "side", "top", "below"];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** At rest the object sways, and slowly tips over and back so its underside is not a secret. */
function sway(seconds) {
  return [
    Math.sin(seconds / 2) * 0.16,
    0.42 * (Math.tanh(3 * Math.cos(seconds / 3)) - 0.995),
  ];
}

/**
 * Turns the object in the canvas, by hand or to a named view.
 * onGrab runs when a visitor takes hold of it, onView when they leave it at another view.
 */
export function createTurntable(canvas, { onGrab, onView }) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let render = createWebglRenderer(canvas);
  const canSway = render !== null;
  render ??= createCanvasRenderer(canvas);

  let view = "open";
  let angle = [...ANGLES.open];
  let target = [...ANGLES.open];
  let speed = [0, 0];
  let swaying = canSway;
  let drag = null;

  let width = 0;
  let height = 0;
  let center = 0.5;
  let unitsAcross = 1;

  let visible = true;
  let frame = 0;
  let lastTime = 0;
  const startTime = performance.now();

  const isSwaying = () => swaying && !calm.matches;
  const currentSway = () => sway((performance.now() - startTime) / 1000);
  const isMoving = () =>
    drag !== null ||
    isSwaying() ||
    Math.abs(angle[0] - target[0]) +
      Math.abs(angle[1] - target[1]) +
      Math.abs(speed[0]) +
      Math.abs(speed[1]) >
      0.0012;

  function draw() {
    const offset = isSwaying() ? currentSway() : [0, 0];
    const nearest = Math.min(...SIDES.map((side) => distance(angle, ANGLES[side])));
    // Close to one of the four sides the sheets fade out and the object comes nearer.
    const sheetOpacity = clamp((nearest - 0.02) * 4, 0, 1);
    render({
      width,
      height,
      center,
      yaw: angle[0] + offset[0],
      pitch: angle[1] + offset[1],
      scale: Math.min(width / unitsAcross, height / UNITS_DOWN) * (1.42 - 0.42 * sheetOpacity),
      sheetOpacity,
    });
  }

  function move(seconds) {
    if (calm.matches) {
      angle = [...target];
      speed = [0, 0];
      return;
    }
    // A spring that never swings past its target, and is stiffer while held.
    const stiffness = drag ? 34 : 6.4;
    const decay = Math.exp(-stiffness * seconds);
    for (const i of [0, 1]) {
      const offset = angle[i] - target[i];
      const pull = (speed[i] + stiffness * offset) * seconds;
      angle[i] = target[i] + (offset + pull) * decay;
      speed[i] = (speed[i] - stiffness * pull) * decay;
    }
  }

  function step(time) {
    frame = 0;
    move(Math.min(0.05, (time - lastTime) / 1000 || 0.016));
    lastTime = time;
    draw();
    requestDraw();
  }

  /** Nothing is drawn while the hero is off screen or the object is at rest. */
  function requestDraw() {
    if (visible && width && !frame && isMoving()) frame = requestAnimationFrame(step);
  }

  /** Ends the sway for good, and carries on from wherever it had got to. */
  function stopSwaying() {
    if (isSwaying()) {
      const offset = currentSway();
      angle = [angle[0] + offset[0], angle[1] + offset[1]];
    }
    swaying = false;
  }

  function show(next) {
    if (next !== view) stopSwaying();
    view = next;
    // A free view stays where the visitor left it.
    if (ANGLES[next]) target = [...ANGLES[next]];
    requestDraw();
  }

  function choose(next) {
    show(next);
    onView(next);
  }

  function resize() {
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width) return;
    const density = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * density;
    canvas.height = height * density;
    const style = getComputedStyle(canvas);
    center = Number(style.getPropertyValue("--object-center"));
    unitsAcross = Number(style.getPropertyValue("--units-across"));
    // A new size empties the canvas, so it is filled again before the browser shows it.
    draw();
    requestDraw();
  }

  const listeners = new AbortController();
  const listen = (type, listener) =>
    canvas.addEventListener(type, listener, { signal: listeners.signal });

  listen("pointerdown", (event) => {
    if (drag || event.button !== 0) return;
    onGrab();
    stopSwaying();
    drag = {
      pointer: event.pointerId,
      isTouch: event.pointerType === "touch",
      startX: event.clientX,
      x: event.clientX,
      y: event.clientY,
    };
    canvas.setPointerCapture(event.pointerId);
    requestDraw();
  });

  listen("pointermove", (event) => {
    if (event.pointerId !== drag?.pointer) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (drag.isTouch) {
      // A swipe only nudges the object; letting go turns it to the next side.
      target[0] += dx * 0.0025;
    } else {
      target[0] = clamp(target[0] + dx * 0.008, -2.1, 0.75);
      target[1] = clamp(target[1] + dy * 0.008, -QUARTER, QUARTER);
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
    requestDraw();
  });

  function release(event) {
    if (event.pointerId !== drag?.pointer) return;
    const { isTouch, startX, x } = drag;
    drag = null;
    if (isTouch) {
      // The browser cancels the touch when the visitor scrolls the page instead.
      const swiped = event.type === "pointerup" ? x - startX : 0;
      choose(Math.abs(swiped) < 28 ? view : sideAfter(swiped < 0 ? 1 : -1));
    } else {
      choose(SIDES.find(isCloseTo) ?? "free");
    }
  }
  listen("pointerup", release);
  listen("pointercancel", release);

  function sideAfter(direction) {
    const current = SIDES.indexOf(view);
    if (current < 0) return direction > 0 ? SIDES[0] : SIDES.at(-1);
    return SIDES[(current + direction + SIDES.length) % SIDES.length];
  }

  function isCloseTo(side) {
    const [yaw, pitch] = ANGLES[side];
    // Straight above or below, any turn to the left or right shows the same word.
    return (
      distance(target, [yaw, pitch]) < 0.42 || (pitch !== 0 && Math.abs(target[1] - pitch) < 0.16)
    );
  }

  // Phones may take the graphics card away while the page is in the background.
  listen("webglcontextlost", (event) => event.preventDefault());
  listen("webglcontextrestored", () => {
    render = createWebglRenderer(canvas);
    draw();
    requestDraw();
  });

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver((entries) => {
    // Quick changes arrive together; the last one is how things are now.
    visible = entries.at(-1).isIntersecting;
    requestDraw();
  });
  visibilityObserver.observe(canvas);
  resize();

  return {
    show,
    destroy() {
      listeners.abort();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
