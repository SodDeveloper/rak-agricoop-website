import { existsSync, writeFileSync } from 'node:fs'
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

export default defineConfig({
  base,
  plugins: [react(), pagesArtifacts()],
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
