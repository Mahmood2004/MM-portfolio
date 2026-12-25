// Runs after both Vite builds and writes one finished HTML file per route.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const ssr = path.join(root, "dist-ssr");

const { routes, render } = await import(pathToFileURL(path.join(ssr, "server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(dist, ".vite", "manifest.json"), "utf8"));

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Stylesheets a page needs, including those of the files it imports. */
function stylesFor(key, seen = new Set()) {
  if (seen.has(key)) return [];
  seen.add(key);
  const { imports = [], css = [] } = manifest[key];
  return [...new Set([...imports.flatMap((id) => stylesFor(id, seen)), ...css])];
}

for (const route of routes) {
  const key = `src/pages/${route.page}.jsx`;
  const head = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    ...stylesFor(key).map((file) => `<link rel="stylesheet" href="/${file}" />`),
    `<link rel="modulepreload" href="/${manifest[key].file}" />`,
  ].join("\n    ");
  const body = await render(route);

  // Vercel serves dist/404.html, with a 404 status, for any unknown address.
  const file = path.join(dist, route.path === "/404" ? "404.html" : `${route.path}/index.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(
    file,
    template.replace("<!--head-->", () => head).replace("<!--app-->", () => body),
  );
  console.log(`${route.path} -> ${path.relative(root, file)}`);
}

// Only this script needs these two, so they are not published.
await rm(path.join(dist, ".vite"), { recursive: true });
await rm(ssr, { recursive: true });
