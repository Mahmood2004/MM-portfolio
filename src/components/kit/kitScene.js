// Shows the kit and moves it. This file brings in three.js, so it is only loaded when it is needed.
import {
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three";
import { LABEL_PLACES, createKit, ease } from "./kitModel.js";

const FIELD_OF_VIEW = 18;
/** The scene stops growing where the page's content does. */
const MAX_WIDTH = 1440;
/** Seconds to put the kit together with the buttons. */
const BUILD_TIME = 3.6;

/** How far one press of an arrow key turns the kit: left or right, then up or down. */
const KEY_TURNS = {
  ArrowLeft: [-0.3, 0],
  ArrowRight: [0.3, 0],
  ArrowUp: [0, -0.12],
  ArrowDown: [0, 0.12],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (from, to, amount) => from + (to - from) * amount;

async function loadPicture(url) {
  const texture = await new TextureLoader().loadAsync(url);
  // Unpacks the picture in the background, so that drawing it for the first time is quick.
  await texture.image.decode();
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Draws the kit inside "stage", once its pictures and fonts are there.
 * labels are the three elements that follow the parts. onProgress runs whenever the kit has moved,
 * onAvailable when the browser takes the graphics card away or gives it back.
 */
export async function createKitScene({ stage, labels, pictures, onProgress, onAvailable }) {
  const [shot, empty] = await Promise.all([
    loadPicture(pictures.shot),
    loadPicture(pictures.empty),
    document.fonts.load('700 58px "Schibsted Grotesk"'),
    document.fonts.load('500 36px "IBM Plex Sans Condensed"'),
  ]);

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  const canvas = renderer.domElement;
  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 200);
  const kit = createKit({ shot, empty });
  scene.add(kit.group);
  // The same goes for the programs that run on the graphics card.
  await renderer.compileAsync(scene, camera);

  let progress = 0;
  let target = 0;
  let building = false; // on the way to one end by button, not by slider
  const turn = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let drag = null;

  let width = 0;
  let height = 0;
  let centered = false;
  let visible = true;
  let frame = 0;
  let lastTime = 0;

  /** Moves everything on by a moment. Returns whether there is more to come. */
  function move(seconds) {
    const follow = calm.matches ? 1 : 1 - Math.exp(-seconds * 9);
    const distance = target - progress;
    if (calm.matches) progress = target;
    else if (building) {
      progress += Math.sign(distance) * Math.min(Math.abs(distance), seconds / BUILD_TIME);
    } else progress += distance * follow;
    if (Math.abs(target - progress) < 0.0008) progress = target;

    onProgress(progress, building);
    if (progress === target) building = false;

    turn.x = mix(turn.x, turn.targetX, follow);
    turn.y = mix(turn.y, turn.targetY, follow);
    const turning = Math.abs(turn.x - turn.targetX) + Math.abs(turn.y - turn.targetY) > 0.0005;
    return progress !== target || turning || drag !== null;
  }

  function draw() {
    const { group } = kit;
    const built = ease(progress);
    kit.place(progress);
    group.rotation.y = mix(-0.98, -0.42, built) + turn.x;
    group.rotation.x = mix(0.34, 0.2, built) + turn.y;
    group.position.z = mix(1.2, 0, progress);
    group.position.x = centered ? 0 : Math.sin(progress * Math.PI) * 1.1;
    group.scale.setScalar(mix(0.74, 1.14, built) * (centered ? 0.98 : 1));
    group.updateMatrixWorld();

    labels.forEach((label, i) => {
      const place = group.localToWorld(new Vector3().copy(LABEL_PLACES[i])).project(camera);
      const x = ((place.x + 1) / 2) * width - 30;
      const y = ((1 - place.y) / 2) * height - 12;
      label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      label.style.opacity = clamp(1 - progress * 6, 0, 1);
    });
    renderer.render(scene, camera);
  }

  function step(time) {
    frame = 0;
    const more = move(Math.min(0.05, (time - lastTime) / 1000 || 0.016));
    lastTime = time;
    draw();
    if (more) requestDraw();
  }

  /** Nothing is drawn while the kit is off screen or at rest. */
  function requestDraw() {
    if (visible && width && !frame) frame = requestAnimationFrame(step);
  }

  /** All the way round, but only a little up and down, so the kit can't get lost. */
  function turnBy(x, y) {
    turn.targetX = clamp(turn.targetX + x, -3.2, 3.2);
    turn.targetY = clamp(turn.targetY + y, -0.35, 0.35);
    requestDraw();
  }

  function resize() {
    if (stage.clientWidth === width && stage.clientHeight === height) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width) return;
    // The page's styles say how many units fit across the stage, and how far right the kit stands.
    const style = getComputedStyle(stage);
    const units = Number(style.getPropertyValue("--units-across"));
    const shift = Number(style.getPropertyValue("--kit-shift"));
    const contentWidth = Math.min(width, MAX_WIDTH);
    centered = shift === 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const halfAngle = ((FIELD_OF_VIEW / 2) * Math.PI) / 180;
    const unitsAcross = (units * width) / contentWidth;
    camera.position.z = unitsAcross / (2 * Math.tan(halfAngle) * camera.aspect);
    if (centered) camera.clearViewOffset();
    else {
      camera.setViewOffset(width, height, -shift * contentWidth, -0.02 * height, width, height);
    }
    camera.updateProjectionMatrix();
    draw();
  }

  const listeners = new AbortController();
  const listen = (element, type, listener) =>
    element.addEventListener(type, listener, { signal: listeners.signal });

  listen(canvas, "pointerdown", (event) => {
    if (drag || event.button !== 0) return;
    drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  listen(canvas, "pointermove", (event) => {
    if (event.pointerId !== drag?.pointer) return;
    turnBy((event.clientX - drag.x) * 0.007, (event.clientY - drag.y) * 0.004);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  for (const type of ["pointerup", "pointercancel"]) {
    listen(canvas, type, (event) => {
      if (event.pointerId === drag?.pointer) drag = null;
    });
  }
  listen(canvas, "keydown", (event) => {
    const by = KEY_TURNS[event.key];
    if (!by || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    turnBy(...by);
  });
  listen(canvas, "webglcontextlost", () => onAvailable(false));
  listen(canvas, "webglcontextrestored", () => {
    onAvailable(true);
    requestDraw();
  });

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
    requestDraw();
  });

  // For keyboards. The captions beside the kit say what it shows.
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  canvas.setAttribute("aria-label", "The kit in 3D. The arrow keys turn it.");
  stage.prepend(canvas);
  resize();
  resizeObserver.observe(stage);
  visibilityObserver.observe(stage);

  return {
    /** Goes to a moment of the building, at the slider's pace or, with "build", at the kit's own. */
    goTo(value, build = false) {
      target = clamp(value, 0, 1);
      building = build;
      requestDraw();
    },
    destroy() {
      listeners.abort();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      cancelAnimationFrame(frame);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
