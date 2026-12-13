import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackAppHeight } from './boot'
import { refreshAll } from './lib/scroll'
import { Home } from './pages/Home'

trackAppHeight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)

document.fonts?.ready.then(() => requestAnimationFrame(refreshAll))
window.addEventListener('load', () => requestAnimationFrame(refreshAll))
