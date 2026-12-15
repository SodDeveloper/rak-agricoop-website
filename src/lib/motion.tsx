import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type DependencyList,
  type ReactNode,
  type RefObject,
} from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { getLenis, setLenis } from './scroll'

export function refreshAll() {
  getLenis()?.resize()
  ScrollTrigger.refresh()
}

const MotionContext = createContext(true)

function readMotion() {
  return document.documentElement.classList.contains('is-motion')
}

/** Follows the pre-paint choice in index.html (?static or reduced motion) and later changes to the OS setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [motion, setMotion] = useState(readMotion)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const forced = new URLSearchParams(window.location.search).has('static')
      const on = !media.matches && !forced
      const root = document.documentElement
      root.classList.toggle('is-motion', on)
      root.classList.toggle('is-static', !on)
      setMotion(on)
    }
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  return <MotionContext.Provider value={motion}>{children}</MotionContext.Provider>
}

export function useMotion() {
  return useContext(MotionContext)
}

/** Desktop wheel smoothing with Lenis, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const motion = useMotion()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!motion || !fine) {
      setLenis(null)
      return
    }
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      syncTouch: false,
      autoRaf: false,
    })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    if (document.documentElement.classList.contains('is-locked')) lenis.stop()
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [motion])

  return children
}

/**
 * Runs a GSAP setup inside a scoped context that is reverted on cleanup.
 * The setup only runs when motion is allowed; static mode keeps the CSS layout.
 */
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setup: (root: T, mm: gsap.MatchMedia) => void | (() => void),
  deps: DependencyList,
) {
  const motion = useMotion()
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !motion) return
    const mm = gsap.matchMedia()
    let extra: void | (() => void)
    const ctx = gsap.context(() => {
      extra = setup(root, mm)
    }, root)
    return () => {
      mm.revert()
      ctx.revert()
      if (typeof extra === 'function') extra()
    }
  }, [motion, ...deps])
}
