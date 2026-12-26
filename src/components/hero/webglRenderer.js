import { plates, sheets, solidFaces } from "./object.js";

const VERTEX_SHADER = `
  attribute vec3 position;
  attribute vec3 color;
  uniform vec4 turn; // cosine and sine of the yaw, then of the pitch
  uniform vec3 view; // horizontal scale, vertical scale, horizontal centre
  varying vec3 vColor;

  void main() {
    vec3 p = vec3(
      position.x * turn.x + position.z * turn.y,
      position.y,
      position.z * turn.x - position.x * turn.y
    );
    p = vec3(p.x, p.y * turn.z - p.z * turn.w, p.y * turn.w + p.z * turn.z);
    gl_Position = vec4(p.x * view.x + view.z, p.y * view.y, -p.z * 0.12, 1.0);
    vColor = color;
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec3 vColor;
  uniform float opacity;

  void main() {
    gl_FragColor = vec4(vColor * opacity, opacity);
  }
`;

let vertices;

/** Two triangles for every face: x, y, z, red, green, blue. */
function getVertices() {
  if (vertices) return vertices;
  const faces = [...sheets, ...plates.below, ...plates.above, ...solidFaces()];
  vertices = new Float32Array(faces.length * 36);
  let offset = 0;
  for (const { points, color } of faces) {
    for (const i of [0, 1, 2, 0, 2, 3]) {
      vertices.set(points[i], offset);
      vertices.set(color, offset + 3);
      offset += 6;
    }
  }
  return vertices;
}

/** Draws the object on the graphics card. Returns null where the browser can't. */
export function createWebglRenderer(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true });
  if (!gl) return null;

  const program = gl.createProgram();
  const addShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  addShader(gl.VERTEX_SHADER, VERTEX_SHADER);
  addShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  gl.linkProgram(program);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, getVertices(), gl.STATIC_DRAW);
  ["position", "color"].forEach((name, i) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, i * 12);
  });

  const turn = gl.getUniformLocation(program, "turn");
  const view = gl.getUniformLocation(program, "view");
  const opacity = gl.getUniformLocation(program, "opacity");
  const sheetVertices = sheets.length * 6;
  const otherVertices = getVertices().length / 6 - sheetVertices;

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return ({ width, height, yaw, pitch, scale, center, sheetOpacity }) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(turn, Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch));
    gl.uniform3f(view, (scale * 2) / width, (scale * 2) / height, center * 2 - 1);
    if (sheetOpacity > 0.01) {
      gl.uniform1f(opacity, sheetOpacity);
      gl.drawArrays(gl.TRIANGLES, 0, sheetVertices);
    }
    gl.uniform1f(opacity, 1);
    gl.drawArrays(gl.TRIANGLES, sheetVertices, otherVertices);
  };
}
