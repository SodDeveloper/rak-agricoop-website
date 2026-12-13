import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { primaryNav, type ViewId } from '../content/site'
import { BASE, type Lang } from '../content/types'
import { useLang, withLang } from './i18n'

export type AppRoute = { view: ViewId; focus?: string }

const views = new Set<ViewId>(primaryNav.map((item) => item.id))

export function parseHash(hash: string): AppRoute {
  const raw = decodeURIComponent(hash.replace(/^#\/?/, ''))
  if (!raw || raw === 'home') return { view: 'home' }
  const [view, focus] = raw.split('/')
  if (!views.has(view as ViewId)) return { view: 'home' }
  return { view: view as ViewId, focus: focus || undefined }
}

export function hashFor(route: AppRoute) {
  if (route.view === 'home' && !route.focus) return '#home'
  return route.focus ? `#${route.view}/${route.focus}` : `#${route.view}`
}

export function pathFor(route: AppRoute, lang: Lang, embedded: boolean) {
  const hash = hashFor(route)
  return embedded ? `${withLang(BASE, lang)}${hash}` : hash
}

type SiteValue = {
  route: AppRoute
  navigate: (view: ViewId, focus?: string) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  tick: number
  embedded: boolean
}

const SiteContext = createContext<SiteValue | null>(null)

export function SiteProvider({ embedded = false, children }: { embedded?: boolean; children: ReactNode }) {
  const { lang } = useLang()
  const [route, setRoute] = useState<AppRoute>(() => parseHash(window.location.hash))
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash(window.location.hash))
      setMenuOpen(false)
      setSearchOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', searchOpen || menuOpen)
    return () => document.documentElement.classList.remove('is-locked')
  }, [searchOpen, menuOpen])

  const value = useMemo<SiteValue>(() => {
    const navigate = (view: ViewId, focus?: string) => {
      setMenuOpen(false)
      setSearchOpen(false)
      const hash = hashFor({ view, focus })
      if (embedded) {
        window.location.assign(`${withLang(BASE, lang)}${hash}`)
        return
      }
      const current = window.location.hash || '#home'
      if (current === hash) setTick((n) => n + 1)
      else window.location.hash = hash
    }
    return { route, navigate, searchOpen, setSearchOpen, menuOpen, setMenuOpen, tick, embedded }
  }, [embedded, lang, menuOpen, route, searchOpen, tick])

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const value = useContext(SiteContext)
  if (!value) throw new Error('SiteProvider is missing')
  return value
}
