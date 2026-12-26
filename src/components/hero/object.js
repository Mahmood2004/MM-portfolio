// One solid object that reads UI from the front, API from the side, DB from above and AI from below.
// It is cut through the middle: the half above the cut carries DB, the half below it AI.
// Cells count x to the right, y down and z away from the front.
import { ai, api, db, ui } from "./letters.js";

export const WIDTH = 64;
export const HEIGHT = 64;
export const DEPTH = 80;
export const CUT = HEIGHT / 2;

const CELL = 2.5 / 64;
const HALF_WIDTH = (WIDTH / 2) * CELL;
const HALF_HEIGHT = (HEIGHT / 2) * CELL;
const HALF_DEPTH = (DEPTH / 2) * CELL;

const PAPER = [243, 245, 246];
const INK = [18, 22, 28];
const COBALT = [36, 67, 201];
const GREEN = [58, 146, 102];
const AMBER = [196, 137, 0];

/** A colour from 0 to 1, mixed with some of the page's own. */
const tint = (color, paper = 0) => color.map((v, i) => (v + (PAPER[i] - v) * paper) / 255);

const WHITE = [1, 1, 1];
const LINE = tint(INK);

const filled = new Uint8Array(WIDTH * HEIGHT * DEPTH);
const index = (x, y, z) => (y * DEPTH + z) * WIDTH + x;

for (let y = 0; y < HEIGHT; y++) {
  const word = y < CUT ? db : ai;
  for (let z = 0; z < DEPTH; z++) {
    if (!api[y][z]) continue;
    for (let x = 0; x < WIDTH; x++) {
      if (ui[y][x] && word[z][x]) filled[index(x, y, z)] = 1;
    }
  }
}

export function isFilled(x, y, z) {
  if (x < 0 || y < 0 || z < 0 || x >= WIDTH || y >= HEIGHT || z >= DEPTH) return false;
  return filled[index(x, y, z)] === 1;
}

const NEIGHBOUR = {
  front: [0, 0, -1],
  back: [0, 0, 1],
  right: [1, 0, 0],
  left: [-1, 0, 0],
  top: [0, -1, 0],
  bottom: [0, 1, 0],
};

/** Whether this side of a cell is on the outside of the object. */
export function isBare(side, x, y, z) {
  const next = NEIGHBOUR[side];
  return isFilled(x, y, z) && !isFilled(x + next[0], y + next[1], z + next[2]);
}

/** The corner of a cell, in the object's own units and measured from its middle. */
const corner = (x, y, z) => [
  (x - WIDTH / 2) * CELL,
  (HEIGHT / 2 - y) * CELL,
  (DEPTH / 2 - z) * CELL,
];

/** One side of a cell, or of a run of cells. Sides that face away from the four views are paler. */
export function face(side, x, y, z, run = 1) {
  const x1 = x + run;
  const z1 = z + run;
  switch (side) {
    case "front":
      return {
        points: [corner(x, y + 1, z), corner(x1, y + 1, z), corner(x1, y, z), corner(x, y, z)],
        color: tint(INK, (z / DEPTH) * 0.1),
      };
    case "back":
      return {
        points: [
          corner(x1, y + 1, z + 1),
          corner(x, y + 1, z + 1),
          corner(x, y, z + 1),
          corner(x1, y, z + 1),
        ],
        color: tint(INK, 0.22),
      };
    case "right":
      return {
        points: [
          corner(x + 1, y + 1, z),
          corner(x + 1, y + 1, z1),
          corner(x + 1, y, z1),
          corner(x + 1, y, z),
        ],
        color: tint(COBALT, ((WIDTH - 1 - x) / WIDTH) * 0.1),
      };
    case "left":
      return {
        points: [corner(x, y + 1, z1), corner(x, y + 1, z), corner(x, y, z), corner(x, y, z1)],
        color: tint(COBALT, 0.3),
      };
    case "top":
      return {
        points: [corner(x, y, z), corner(x1, y, z), corner(x1, y, z + 1), corner(x, y, z + 1)],
        color: tint(GREEN, (y / HEIGHT) * 0.1),
      };
    case "bottom":
      return {
        points: [
          corner(x, y + 1, z + 1),
          corner(x1, y + 1, z + 1),
          corner(x1, y + 1, z),
          corner(x, y + 1, z),
        ],
        color: tint(AMBER, ((HEIGHT - 1 - y) / HEIGHT) * 0.1),
      };
  }
}

/** The outside of the object. Neighbouring cells share one long face, so there is less to draw. */
export function solidFaces() {
  const faces = [];
  for (let y = 0; y < HEIGHT; y++) {
    for (let z = 0; z < DEPTH; z++) {
      for (let x = 0; x < WIDTH; x++) {
        if (!isFilled(x, y, z)) continue;
        for (const side of ["front", "back", "top", "bottom"]) {
          if (!isBare(side, x, y, z) || isBare(side, x - 1, y, z)) continue;
          let run = 1;
          while (isBare(side, x + run, y, z)) run++;
          faces.push(face(side, x, y, z, run));
        }
        for (const side of ["right", "left"]) {
          if (!isBare(side, x, y, z) || isBare(side, x, y, z - 1)) continue;
          let run = 1;
          while (isBare(side, x, y, z + run)) run++;
          faces.push(face(side, x, y, z, run));
        }
      }
    }
  }
  return faces;
}

/** Calls back with the start and end of every run of filled cells in a row. */
function eachRun(row, callback) {
  for (let start = 0; start < row.length; start++) {
    if (!row[start]) continue;
    let end = start + 1;
    while (row[end]) end++;
    callback(start, end);
    start = end;
  }
}

/** The plate in the cut, seen from above or from below, with that side's word printed on it. */
function plate(word, color, facing) {
  const thickness = CELL * 0.3;
  const lift = facing * 0.001;
  const edge = 0.022;
  const margin = 0.42;
  const right = HALF_WIDTH + margin;
  const front = HALF_DEPTH + margin;
  const y = facing * thickness;
  const faces = [];

  const flat = (x0, z0, x1, z1, height, faceColor) => {
    const points = [
      [x0, height, z1],
      [x1, height, z1],
      [x1, height, z0],
      [x0, height, z0],
    ];
    faces.push({ points: facing > 0 ? points : points.reverse(), color: faceColor });
  };

  flat(-right, -front, right, front, y, WHITE);
  flat(-right, -front, right, -front + edge, y + lift, LINE);
  flat(-right, front - edge, right, front, y + lift, LINE);
  flat(-right, -front, -right + edge, front, y + lift, LINE);
  flat(right - edge, -front, right, front, y + lift, LINE);

  word.forEach((row, z) => {
    eachRun(row, (start, end) => {
      const [x0, , z1] = corner(start, 0, z);
      const [x1, , z0] = corner(end, 0, z + 1);
      flat(x0, z0, x1, z1, y + facing * CELL * 0.22, tint(color));
    });
  });

  if (facing > 0) {
    // The plate's thin edges. The one at the back is never seen.
    const rim = (x0, z0, x1, z1) =>
      faces.push({
        points: [
          [x0, -y, z0],
          [x1, -y, z1],
          [x1, y, z1],
          [x0, y, z0],
        ],
        color: LINE,
      });
    rim(-right, front, right, front);
    rim(right, front, right, -front);
    rim(-right, -front, -right, front);
  }
  return faces;
}

export const plates = { above: plate(db, GREEN, 1), below: plate(ai, AMBER, -1) };

/** A sheet behind the object, with the outline seen from the opposite side. */
function sheet(place, word, color, halfWidth, halfHeight) {
  const edge = 0.013;
  const faces = [];
  const box = (x0, y0, x1, y1, boxColor, layer) =>
    faces.push({
      points: [
        place(x0, y1, layer * 0.002),
        place(x1, y1, layer * 0.002),
        place(x1, y0, layer * 0.002),
        place(x0, y0, layer * 0.002),
      ],
      color: boxColor,
    });

  box(-halfWidth, -halfHeight, halfWidth, halfHeight, WHITE, 0);
  word.forEach((row, y) => {
    const top = (y - word.length / 2) * CELL;
    eachRun(row, (start, end) => {
      const middle = row.length / 2;
      // A little taller than a cell, so no gap shows between the rows.
      box((start - middle) * CELL, top, (end - middle) * CELL, top + 1.02 * CELL, color, 1);
    });
  });
  box(-halfWidth, -halfHeight, halfWidth, -halfHeight + edge, LINE, 2);
  box(-halfWidth, halfHeight - edge, halfWidth, halfHeight, LINE, 2);
  box(-halfWidth, -halfHeight, -halfWidth + edge, halfHeight, LINE, 2);
  box(halfWidth - edge, -halfHeight, halfWidth, halfHeight, LINE, 2);
  return faces;
}

const GAP = 0.85;

export const sheets = [
  ...sheet(
    (x, y, lift) => [x, -y, -HALF_DEPTH - GAP + lift],
    ui,
    [0.765, 0.788, 0.82],
    HALF_WIDTH + GAP,
    HALF_HEIGHT + GAP,
  ),
  ...sheet(
    (x, y, lift) => [-HALF_WIDTH - GAP + lift, -y, -x],
    api,
    [0.72, 0.785, 0.975],
    HALF_DEPTH + GAP,
    HALF_HEIGHT + GAP,
  ),
];
