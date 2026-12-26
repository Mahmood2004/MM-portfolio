import { CUT, DEPTH, HEIGHT, WIDTH, face, isBare, plates, sheets } from "./object.js";

const range = (length) => [...Array(length).keys()];

/** Draws the same picture without the graphics card, for browsers that have WebGL turned off. */
export function createCanvasRenderer(canvas) {
  const context = canvas.getContext("2d");

  return ({ width, height, yaw, pitch, scale, center, sheetOpacity }) => {
    const [cosYaw, sinYaw] = [Math.cos(yaw), Math.sin(yaw)];
    const [cosPitch, sinPitch] = [Math.cos(pitch), Math.sin(pitch)];
    const density = canvas.width / width;
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1.1;

    const toScreen = ([x, y, z]) => {
      const depth = z * cosYaw - x * sinYaw;
      return [
        center * width + (x * cosYaw + z * sinYaw) * scale,
        height / 2 - (y * cosPitch - depth * sinPitch) * scale,
      ];
    };
    const draw = ({ points, color }, outlined = false) => {
      const [a, b, c, d] = points.map(toScreen);
      const facesAway = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) >= -1e-6;
      if (facesAway) return;
      context.fillStyle = `rgb(${color.map((v) => Math.round(v * 255))})`;
      context.beginPath();
      context.moveTo(...a);
      context.lineTo(...b);
      context.lineTo(...c);
      context.lineTo(...d);
      context.closePath();
      context.fill();
      if (!outlined) return;
      // Covers the hairline gaps between neighbouring cells.
      context.strokeStyle = context.fillStyle;
      context.stroke();
    };

    if (sheetOpacity > 0.01) {
      context.globalAlpha = sheetOpacity;
      sheets.forEach((quad) => draw(quad));
      context.globalAlpha = 1;
    }

    // From the farthest cell to the nearest, so nothing needs sorting.
    const fromAbove = sinPitch >= 0;
    const fromFront = cosYaw * cosPitch >= 0;
    const fromRight = -sinYaw * cosPitch >= 0;
    const columns = fromRight ? range(WIDTH) : range(WIDTH).reverse();
    const rows = fromFront ? range(DEPTH).reverse() : range(DEPTH);
    const levels = fromAbove ? range(HEIGHT).reverse() : range(HEIGHT);
    const visible = [
      fromFront ? "front" : "back",
      fromRight ? "right" : "left",
      fromAbove ? "top" : "bottom",
    ];
    for (const y of levels) {
      if (y === (fromAbove ? CUT - 1 : CUT)) {
        const [farther, nearer] = fromAbove ? ["below", "above"] : ["above", "below"];
        plates[farther].forEach((quad) => draw(quad));
        plates[nearer].forEach((quad) => draw(quad));
      }
      for (const z of rows) {
        for (const x of columns) {
          for (const side of visible) {
            if (isBare(side, x, y, z)) draw(face(side, x, y, z), true);
          }
        }
      }
    }
  };
}
