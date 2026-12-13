import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackAppHeight } from './boot'
import { Privacy } from './pages/Privacy'

trackAppHeight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Privacy />
  </StrictMode>,
)
