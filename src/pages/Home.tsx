import { useCallback, useEffect, useLayoutEffect, useRef, type ComponentType, type RefObject } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Intro } from '../components/Intro'
import { SearchDialog } from '../components/SearchDialog'
import { name, primaryNav, type ViewId } from '../content/site'
import { LanguageProvider, useLang } from '../lib/i18n'
import { MotionProvider, SmoothScroll, refreshAll, useMotion, useScene } from '../lib/motion'
import { revealPage } from '../lib/reveal'
import { SiteProvider, useSite } from '../lib/router'
import { anchorY, scrollToY, trackHeaderHeight } from '../lib/scroll'
import { AboutView } from '../views/AboutView'
import { ContactView } from '../views/ContactView'
import { HomeView } from '../views/HomeView'
import { KnowledgeView } from '../views/KnowledgeView'
import { ProductsView } from '../views/ProductsView'
import { ProjectsView } from '../views/ProjectsView'
import { ServicesView } from '../views/ServicesView'

const homeTitle = {
  en: 'AGRICOOP – RAK Cooperative Agricultural',
  ar: 'أجريكوب – جمعية رأس الخيمة التعاونية الزراعية',
}

const views: Record<ViewId, ComponentType> = {
  home: HomeView,
  products: ProductsView,
  services: ServicesView,
  projects: ProjectsView,
  knowledge: KnowledgeView,
  about: AboutView,
  contact: ContactView,
}

type Place = { index: number; fraction: number }

/** Top-level blocks of the open view; a language switch keeps the reader in the same block. */
function blocks() {
  return Array.from(document.querySelectorAll<HTMLElement>('#main > .view > *'))
}

function span(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  return { top: rect.top + window.scrollY, height: Math.max(1, rect.height) }
}

function capturePlace(): Place | null {
  const probe = window.scrollY + window.innerHeight * 0.35
  const list = blocks()
  for (let index = 0; index < list.length; index += 1) {
    const { top, height } = span(list[index])
    if (probe >= top && probe < top + height) return { index, fraction: (window.scrollY - top) / height }
  }
  return null
}

function restorePlace(place: Place) {
  const el = blocks()[place.index]
  if (!el) return
  const { top, height } = span(el)
  scrollToY(top + place.fraction * height, { immediate: true })
}

function Shell({ place }: { place: RefObject<Place | null> }) {
  const { lang, tr } = useLang()
  const { route, tick } = useSite()
  const motion = useMotion()
  const mounted = useRef(false)
  const main = useRef<HTMLElement>(null)
  const View = views[route.view]

  useEffect(() => {
    const item = primaryNav.find((entry) => entry.id === route.view)
    document.title =
      !item || route.view === 'home' ? homeTitle[lang] : `${tr(item.label)} – ${tr(name.short)}`
  }, [lang, route.view, tr])

  useLayoutEffect(() => trackHeaderHeight(), [])

  // Shared reveals for whichever view is open; created after the view's own pinned scenes.
  useScene(main, revealPage, [route.view, lang])

  // A route change lands on its section, or the top, once the new view's scenes have been measured.
  useLayoutEffect(() => {
    let frames = 0
    let raf = 0
    const go = () => {
      frames += 1
      if (route.focus) {
        const y = anchorY(route.focus)
        if (y !== null) {
          scrollToY(y, { immediate: true })
          return
        }
        if (frames < 12) {
          raf = requestAnimationFrame(go)
          return
        }
      }
      scrollToY(0, { immediate: true })
    }
    refreshAll()
    go()
    return () => cancelAnimationFrame(raf)
  }, [route.focus, route.view, tick])

  // Scenes are rebuilt for the new language (and direction); put the reader back where they were.
  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    refreshAll()
    const pending = place.current
    place.current = null
    if (pending) restorePlace(pending)
  }, [lang, motion, place])

  // Accordions, specs and late layout shift everything below them; re-measure the triggers.
  useEffect(() => {
    const main = document.getElementById('main')
    if (!motion || !main) return
    let last = main.offsetHeight
    let timer = 0
    const observer = new ResizeObserver(() => {
      if (main.offsetHeight === last) return
      last = main.offsetHeight
      window.clearTimeout(timer)
      timer = window.setTimeout(refreshAll, 200)
    })
    observer.observe(main)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [motion])

  return (
    <>
      <Intro />
      <Header />
      <main id="main" ref={main}>
        <View key={motion ? lang : 'static'} />
      </main>
      <Footer />
      <SearchDialog />
    </>
  )
}

export function Home() {
  const place = useRef<Place | null>(null)
  const capture = useCallback(() => {
    place.current = capturePlace()
  }, [])

  return (
    <MotionProvider>
      <LanguageProvider page="home" onBeforeChange={capture}>
        <SiteProvider>
          <SmoothScroll>
            <Shell place={place} />
          </SmoothScroll>
        </SiteProvider>
      </LanguageProvider>
    </MotionProvider>
  )
}
