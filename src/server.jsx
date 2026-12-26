// Used only at build time, by scripts/prerender.mjs.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { loadPage, routes } from "./routes.js";

export { robots, sitemap, structuredDataFor, tagsFor } from "./metadata.js";
export { routes };

export async function render(route) {
  const Page = await loadPage(route);
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
