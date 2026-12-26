// Beyond the Sky as a kit: the interface in front, the permission checks in the middle, the database behind.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  EdgesGeometry,
  Group,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  Vector3,
} from "three";

const INK = 0x12161c;
const LINE = 0x8c96a5;
const API = 0xc9d6fb;
const DATA = 0xbfe2cd;
const DRAWER = 0xe3f3e9;
const SCREEN_EDGE = 0x2a2733;

/** The screenshot's size, at 200 of its pixels to a unit. */
const SHOT = { width: 1600, height: 751 };
const PIXEL = 1 / 200;
const WIDTH = SHOT.width * PIXEL;
const HEIGHT = SHOT.height * PIXEL;

const clamp = (value) => Math.min(1, Math.max(0, value));
const at = (x, y, z) => new Vector3(x, y, z);

/** Starts and ends slowly. */
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** A box in the site's drawing style: flat colours, darker sides, ink edges. */
function box(width, height, depth, color, front) {
  const flat = (shade) =>
    new MeshBasicMaterial({
      color: new Color(color).multiplyScalar(shade).getHex(),
      // Keeps the faces just behind the edges drawn on them.
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
  const geometry = new BoxGeometry(width, height, depth);
  // Right, left, top, bottom, front, back.
  const mesh = new Mesh(geometry, [
    flat(0.78),
    flat(0.78),
    flat(1),
    flat(0.7),
    front ?? flat(0.9),
    flat(0.9),
  ]);
  mesh.add(new LineSegments(new EdgesGeometry(geometry), new LineBasicMaterial({ color: INK })));
  return mesh;
}

/** A material with something drawn on it. */
function drawn(width, height, draw, options) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return new MeshBasicMaterial({ map, ...options });
}

/** A piece cut out of the screenshot. x, y, width and height are in the screenshot's pixels. */
function cutout(map, x, y, width, height, depth) {
  const mesh = box(
    width * PIXEL,
    height * PIXEL,
    depth,
    SCREEN_EDGE,
    new MeshBasicMaterial({ map }),
  );
  // The four corners of the front face show this piece of the picture instead of all of it.
  const { uv } = mesh.geometry.attributes;
  for (let i = 16; i < 20; i++) {
    uv.setXY(
      i,
      (x + uv.getX(i) * width) / SHOT.width,
      1 - (y + (1 - uv.getY(i)) * height) / SHOT.height,
    );
  }
  return mesh;
}

function check(title, text) {
  return box(
    2.5,
    1.46,
    0.14,
    API,
    drawn(512, 300, (context) => {
      context.fillStyle = "#c9d6fb";
      context.fillRect(0, 0, 512, 300);
      context.fillStyle = "#12161c";
      context.font = '700 58px "Schibsted Grotesk", Arial';
      context.fillText(title, 34, 84);
      context.font = '500 36px "IBM Plex Sans Condensed", "Arial Narrow"';
      context.fillText(text, 34, 136);
      context.lineWidth = 6;
      context.strokeRect(34, 190, 444, 70);
      context.fillStyle = "#2443c9";
      context.fillRect(37, 193, 438 * 0.62, 64);
    }),
  );
}

/** A drawer of the cabinet. Its handle and name are at the back. */
function drawer(name) {
  const mesh = box(2.36, 1.55, 0.42, DRAWER);
  const handle = box(0.6, 0.1, 0.08, INK);
  handle.position.set(0, -0.35, -0.25);
  const label = new Mesh(
    new PlaneGeometry(1.9, 0.5),
    drawn(
      380,
      100,
      (context) => {
        context.fillStyle = "#12161c";
        context.font = '700 60px "Schibsted Grotesk", Arial';
        context.textAlign = "center";
        context.fillText(name, 190, 72);
      },
      { transparent: true },
    ),
  );
  label.rotation.y = Math.PI;
  label.position.set(0, 0.25, -0.215);
  mesh.add(handle, label);
  return mesh;
}

/**
 * The whole kit. "shot" is the site's screenshot, "empty" the same one without its pieces.
 * place(progress) puts it together, from 0 (in parts) to 1 (one site).
 */
export function createKit({ shot, empty }) {
  const group = new Group();
  const parts = [];
  /** Where a part belongs, where it waits, and between which moments it moves. */
  const add = (mesh, home, away, start, end) => parts.push({ mesh, home, away, start, end });
  const addCutout = (map, [x, y, width, height], depth, z, away, start, end) =>
    add(
      cutout(map, x, y, width, height, depth),
      at((x + width / 2) * PIXEL - WIDTH / 2, HEIGHT / 2 - (y + height / 2) * PIXEL, z),
      away,
      start,
      end,
    );

  // In front, the interface: the empty page, then the pieces that go on it.
  addCutout(empty, [0, 0, SHOT.width, SHOT.height], 0.12, 0.42, at(0, -0.9, 2.5), 0.5, 0.74);
  const pieces = [
    [[0, 0, 1600, 87], at(0, 2.1, 4.4), 0.62, 0.8],
    [[576, 233, 442, 39], at(-2.9, 0.6, 5.2), 0.66, 0.84],
    [[312, 300, 976, 200], at(0.3, 0, 6), 0.7, 0.88],
    [[446, 528, 700, 110], at(-1.5, -1.9, 5.2), 0.74, 0.92],
    [[538, 683, 234, 66], at(-2.4, -3.1, 4.6), 0.78, 0.96],
    [[786, 683, 268, 68], at(1.2, -3, 5), 0.82, 1],
  ];
  for (const [area, away, start, end] of pieces) {
    addCutout(shot, area, 0.07, 0.515, away, start, end);
  }

  // In the middle, the checks between a click and the data, held by two rails.
  [
    ["Signed in?", "Checks the session"],
    ["Allowed?", "Checks the permission"],
    ["Saved", "Writes the record"],
  ].forEach(([title, text], i) =>
    add(
      check(title, text),
      at(-2.6 + i * 2.6, 0, 0.16),
      at(-2.9 + i * 2.9, 0.95, -0.8),
      0.26 + i * 0.05,
      0.52 + i * 0.05,
    ),
  );
  add(box(WIDTH, 0.2, 0.2, API), at(0, 1.55, 0.16), at(0, 2.35, -0.8), 0.3, 0.55);
  add(box(WIDTH, 0.2, 0.2, API), at(0, -1.55, 0.16), at(0, -2.6, -0.8), 0.32, 0.57);

  // Behind, the cabinet that keeps the records.
  add(box(WIDTH, HEIGHT, 0.5, DATA), at(0, 0, -0.2), at(0, 0.2, -4.3), 0, 0.28);
  ["Posts", "News", "Projects", "Services", "People", "Messages"].forEach((name, i) => {
    const column = i % 3;
    const row = Math.floor(i / 3);
    add(
      drawer(name),
      at(-2.6 + column * 2.6, 0.88 - row * 1.76, -0.3),
      at(-3.1 + column * 3.1, 1.5 - row * 2.6, -6.2),
      0.04 + i * 0.03,
      0.3 + i * 0.03,
    );
  });

  // Dashed lines lead every part to its place, as in the instructions of a kit.
  const dashes = new LineDashedMaterial({
    color: LINE,
    dashSize: 0.12,
    gapSize: 0.1,
    transparent: true,
  });
  for (const part of parts) {
    part.line = new Line(new BufferGeometry().setFromPoints([part.away, part.home]), dashes);
    group.add(part.mesh);
  }
  group.add(...parts.map(({ line }) => line));

  return {
    group,
    place(progress) {
      for (const { mesh, line, home, away, start, end } of parts) {
        const t = ease(clamp((progress - start) / (end - start)));
        mesh.position.lerpVectors(away, home, t);
        const { position } = line.geometry.attributes;
        position.setXYZ(0, mesh.position.x, mesh.position.y, mesh.position.z);
        position.needsUpdate = true;
        line.computeLineDistances();
        line.visible = t < 0.98;
      }
      dashes.opacity = 1 - clamp((progress - 0.8) * 5);
    },
  };
}

/** Where the three names stand, in the kit's own space: interface, checks, database. */
export const LABEL_PLACES = [at(-3.7, 2.75, 4.4), at(-3.6, 3, -0.8), at(-3.6, 2.9, -6.2)];
