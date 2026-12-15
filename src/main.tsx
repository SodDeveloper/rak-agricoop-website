import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackAppHeight } from './boot'
import { refreshAll } from './lib/motion'
import { Home } from './pages/Home'

trackAppHeight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)

// Pinned scenes measure text; re-measure once webfonts (including Arabic, loaded on demand) arrive.
document.fonts?.ready.then(() => requestAnimationFrame(refreshAll))
document.fonts?.addEventListener('loadingdone', () => requestAnimationFrame(refreshAll))
window.addEventListener('load', () => requestAnimationFrame(refreshAll))
