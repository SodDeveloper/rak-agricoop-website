import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackAppHeight } from './boot'
import { NotFound } from './pages/NotFound'

trackAppHeight()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
)
