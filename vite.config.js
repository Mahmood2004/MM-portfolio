import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Makes "npm run preview" answer addresses the way Vercel does. */
function previewLikeVercel() {
  return {
    name: 'preview-like-vercel',
    configurePreviewServer({ config, middlewares }) {
      const dist = path.resolve(config.root, config.build.outDir)
      middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url, 'http://localhost')
        if (path.extname(pathname)) return next()
        if (existsSync(path.join(dist, pathname, 'index.html'))) {
          req.url = `${pathname.replace(/\/+$/, '')}/index.html`
          return next()
        }
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html')
        res.end(readFileSync(path.join(dist, '404.html')))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isPreview }) => ({
  plugins: [react(), previewLikeVercel()],
  // While developing, every address gets index.html. The built site has a real file for each page.
  appType: isPreview ? 'mpa' : 'spa',
  build: {
    // scripts/prerender.mjs reads the manifest to find each page's files.
    manifest: true,
  },
}))
