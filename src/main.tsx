import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/noto-kufi-arabic/arabic-500.css'
import '@fontsource/noto-kufi-arabic/arabic-700.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css'
import 'lenis/dist/lenis.css'
import './index.css'
import { LanguageProvider, MotionProvider, SmoothScroll } from './context/providers'
import { Home } from './pages/Home'
import { Privacy } from './pages/Privacy'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <MotionProvider>
        <SmoothScroll>
          <BrowserRouter basename={basename}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </BrowserRouter>
        </SmoothScroll>
      </MotionProvider>
    </LanguageProvider>
  </StrictMode>,
)
