# Portfolio of Mahmood Mohamad

Seven pages, built as finished HTML with React and Vite: the home page, five case studies and a page for unknown addresses. Live at https://mm-portfolio-black.vercel.app.

## Commands

Needs Node.js 22.12 or newer.

```bash
npm ci             # install exactly the versions in package-lock.json
npm run dev        # work on the site, http://localhost:5173
npm run build      # make the production site in dist/
npm run preview    # look at the production site, http://localhost:4173
npm run lint
npm test           # builds the site and tests it; stop "npm run preview" first
```

The tests need a browser of their own. Install it once with `npx playwright install chromium`.

## Where things are

| To change | Go to |
| --- | --- |
| Projects, jobs and skills | `src/data/projects.js`, `experience.js`, `skills.js` |
| Email, CV, LinkedIn and GitHub links, the site's own address | `src/data/site.js` |
| A page's address, title or description | `src/routes.js` |
| Colours, typefaces and the space at the page's edges | `src/styles/tokens.css` |
| What search engines and link previews read | `src/metadata.js` |
| The CV | `public/Mahmood-Mohamad_CV.pdf` (keep the name) |

- **A new page:** add a component in `src/pages/` and an entry in `src/routes.js`. The build gives it its own HTML file and adds it to the sitemap.
- **A new skill:** add its logo as a `<symbol>` in `src/assets/images/skill-logos.svg`, then use that symbol's `id` in `src/data/skills.js`.
- **A new domain:** change `address` in `src/data/site.js`.
- **The footer's year** is written in `src/components/layout/Footer.jsx`.

## How it works

- `npm run build` runs Vite for the browser, then again for the server code, and `scripts/prerender.mjs` writes one HTML file per page. React takes over in the browser.
- `src/components/hero/` draws the four-sided object with WebGL, or on a 2D canvas where WebGL is off.
- `src/components/kit/` is the 3D kit on Beyond the Sky. It is the only part that uses three.js, which no other page downloads. A still picture takes its place where 3D can't be drawn.
- The contact form has no server: it opens the visitor's own email app.
- `vercel.json` lets browsers keep the files in `/assets/` for a year. That is safe because their names change with their content. Every other file is checked again on each visit.
