import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { setLenis } from '../lib/scroll'
import type { Copy, Lang } from '../content/site'

type LanguageValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  tr: (copy: Copy) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)
const MotionContext = createContext(false)

function readLang(): Lang {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'ar' || q === 'en') return q
  try {
    const stored = localStorage.getItem('agricoop-lang')
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* storage may be blocked */
  }
  return document.documentElement.lang === 'ar' ? 'ar' : 'en'
}

function applyLang(lang: Lang) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title =
    lang === 'ar'
      ? 'أجريكوب – جمعية رأس الخيمة التعاونية الزراعية'
      : 'AGRICOOP – RAK Cooperative Agricultural'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)

  useEffect(() => {
    applyLang(lang)
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang: (next) => {
        try {
          localStorage.setItem('agricoop-lang', next)
        } catch {
          /* ignore */
        }
        const url = new URL(window.location.href)
        url.searchParams.set('lang', next)
        window.history.replaceState(null, '', url)
        setLangState(next)
      },
      tr: (copy) => copy[lang],
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('LanguageProvider is missing')
  return value
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(() => document.documentElement.classList.contains('is-static'))

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const on = media.matches || new URLSearchParams(window.location.search).has('static')
      document.documentElement.classList.toggle('is-static', on)
      setReduced(on)
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  return <MotionContext.Provider value={reduced}>{children}</MotionContext.Provider>
}

export function useMotion() {
  return useContext(MotionContext)
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useMotion()

  useEffect(() => {
    if (reduced) {
      setLenis(null)
      return
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const shot = new URLSearchParams(window.location.search).has('shot')
    if (coarse || shot) {
      setLenis(null)
      return
    }
    const instance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
    })
    setLenis(instance)
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    const id = window.requestAnimationFrame(refresh)
    document.fonts?.ready.then(refresh).catch(() => undefined)
    window.addEventListener('load', refresh)
    return () => {
      window.cancelAnimationFrame(id)
      window.removeEventListener('load', refresh)
    }
  }, [reduced])

  return children
}
