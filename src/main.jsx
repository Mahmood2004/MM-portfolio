import { Analytics } from "@vercel/analytics/react";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { loadPage, matchRoute } from "./routes.js";

const root = document.getElementById("root");
const route = matchRoute(window.location.pathname);
const Page = await loadPage(route);

const app = (
  <StrictMode>
    <Page />
    <Analytics />
  </StrictMode>
);

if (import.meta.env.DEV) {
  // The dev server sends an empty page, so there is no HTML to pick up.
  document.title = route.title;
  createRoot(root).render(app);
} else {
  hydrateRoot(root, app);
}
