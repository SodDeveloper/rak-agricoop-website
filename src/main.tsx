import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackAppHeight } from './boot'
import { Home } from './pages/Home'

trackAppHeight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
