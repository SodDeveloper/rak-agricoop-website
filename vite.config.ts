import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('.', import.meta.url))
const raw = process.env.PAGES_BASE_PATH ?? '/rak-agricoop-website'
const base = raw.endsWith('/') ? raw : `${raw}/`

// GitHub Pages serves directories by their index.html, so /privacy/ must exist as a real file.
function pagesArtifacts(): Plugin {
  return {
    name: 'pages-artifacts',
    apply: 'build',
    closeBundle() {
      writeFileSync(`${root}dist/.nojekyll`, '')
      for (const file of ['index.html', 'privacy/index.html', '404.html']) {
        if (!existsSync(`${root}dist/${file}`)) throw new Error(`Missing dist/${file}`)
      }
    },
  }
}

function previewNotFound(): Plugin {
  return {
    name: 'preview-not-found',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next()
        const pathname = decodeURIComponent((req.url || '/').split('?')[0])
        const prefix = base.endsWith('/') ? base.slice(0, -1) : base
        if (!pathname.startsWith(prefix)) return next()
        const rel = pathname.slice(prefix.length) || '/'
        const candidates = [
          `${root}dist${rel}`,
          rel.endsWith('/') ? `${root}dist${rel}index.html` : `${root}dist${rel}/index.html`,
        ]
        if (candidates.some((file) => existsSync(file))) return next()
        const missing = `${root}dist/404.html`
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(req.method === 'HEAD' || !existsSync(missing) ? '' : readFileSync(missing))
      })
    },
  }
}

export default defineConfig({
  base,
  appType: 'mpa',
  plugins: [react(), pagesArtifacts(), previewNotFound()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: {
        main: `${root}index.html`,
        privacy: `${root}privacy/index.html`,
        notFound: `${root}404.html`,
      },
    },
  },
})
