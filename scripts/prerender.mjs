// Runs after both Vite builds. Writes one finished HTML file per route, the sitemap and robots.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const ssr = path.join(root, "dist-ssr");

const { render, robots, routes, sitemap, structuredDataFor, tagsFor } = await import(
  pathToFileURL(path.join(ssr, "server.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(dist, ".vite", "manifest.json"), "utf8"));

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const toHtml = ([tag, attributes]) =>
  `<${tag} ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
    .join(" ")} />`;

/** The two fonts every page starts with. Asked for early, so text doesn't move when they arrive. */
const fonts = ["schibsted-grotesk-variable", "ibm-plex-sans-condensed-400"].map((font) => [
  "link",
  {
    rel: "preload",
    href: `/${manifest[`src/assets/fonts/${font}.woff2`].file}`,
    as: "font",
    type: "font/woff2",
    crossorigin: "",
  },
]);

/** Stylesheets a page needs, including those of the files it imports. */
function stylesFor(key, seen = new Set()) {
  if (seen.has(key)) return [];
  seen.add(key);
  const { imports = [], css = [] } = manifest[key];
  return [...new Set([...imports.flatMap((id) => stylesFor(id, seen)), ...css])];
}

for (const route of routes) {
  const key = `src/pages/${route.page}.jsx`;
  const structuredData = structuredDataFor(route);
  const head = [
    `<title>${escapeHtml(route.title)}</title>`,
    ...[
      ...tagsFor(route),
      ...stylesFor(key).map((file) => ["link", { rel: "stylesheet", href: `/${file}` }]),
      ...fonts,
      ["link", { rel: "modulepreload", href: `/${manifest[key].file}` }],
    ].map(toHtml),
    structuredData &&
      `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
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

await writeFile(path.join(dist, "sitemap.xml"), sitemap());
await writeFile(path.join(dist, "robots.txt"), robots());

// Only this script needs these two, so they are not published.
await rm(path.join(dist, ".vite"), { recursive: true });
await rm(ssr, { recursive: true });
