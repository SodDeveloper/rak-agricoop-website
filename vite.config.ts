import { copyFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function githubPages() {
  return {
    name: 'github-pages',
    apply: 'build' as const,
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
      writeFileSync('dist/.nojekyll', '')
    },
  }
}

const raw = process.env.PAGES_BASE_PATH ?? '/rak-agricoop-website'
const base = raw.endsWith('/') ? raw : `${raw}/`

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), githubPages()],
})
