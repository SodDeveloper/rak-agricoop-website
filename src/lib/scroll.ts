import type Lenis from 'lenis'
import { chapters, type ChapterId } from '../content/site'
import { ScrollTrigger, isMotion } from './gsap'
import { setState } from './store'

let lenis: Lenis | null = null

export function setLenis(next: Lenis | null) {
  lenis = next
}

export function getLenis() {
  return lenis
}

const locks = new Set<string>()

/** Overlays (menu, drawer, intro) hold a named lock; scrolling resumes when none remain. */
export function setScrollLock(key: string, on: boolean) {
  if (on) locks.add(key)
  else locks.delete(key)
  const locked = locks.size > 0
  document.documentElement.classList.toggle('is-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

type Resolver = () => number | null

const resolvers = new Map<string, Resolver>()

/** Chapters inside pinned scenes register a resolver so jumps land on the right scroll position. */
export function registerAnchor(id: string, resolver: Resolver) {
  resolvers.set(id, resolver)
  return () => {
    if (resolvers.get(id) === resolver) resolvers.delete(id)
  }
}

export function anchorY(id: string): number {
  const resolved = resolvers.get(id)?.()
  if (typeof resolved === 'number') return resolved
  const el = document.getElementById(id)
  if (!el) return 0
  return el.getBoundingClientRect().top + window.scrollY
}

export function scrollToY(y: number, opts: { immediate?: boolean } = {}) {
  const top = Math.max(0, Math.round(y))
  if (lenis && isMotion()) {
    const distance = Math.abs(top - window.scrollY)
    const duration = opts.immediate ? 0 : Math.min(2.4, 0.9 + distance / 9000)
    lenis.scrollTo(top, { immediate: opts.immediate, duration, force: true, lock: false })
    return
  }
  window.scrollTo({ top, behavior: opts.immediate || !isMotion() ? 'auto' : 'smooth' })
}

export function scrollToAnchor(id: string, opts: { immediate?: boolean } = {}) {
  scrollToY(anchorY(id), opts)
}

let starts: { id: ChapterId; y: number }[] = []

export function measureChapters() {
  starts = chapters.map((chapter) => ({ id: chapter.id, y: anchorY(chapter.id) }))
  starts.sort((a, b) => a.y - b.y)
}

export function chapterAt(y: number): ChapterId {
  let current: ChapterId = 'land'
  for (const item of starts) {
    if (item.y <= y + 2) current = item.id
  }
  return current
}

export function chapterRange(id: ChapterId) {
  const index = starts.findIndex((item) => item.id === id)
  const start = starts[index]?.y ?? 0
  const end = starts[index + 1]?.y ?? document.documentElement.scrollHeight
  return { start, end }
}

/** Reads the tone of whatever sits under a point, skipping fixed chrome such as the header. */
function toneAt(x: number, y: number): 'light' | 'dark' {
  const stack = document.elementsFromPoint(x, y)
  for (const el of stack) {
    if (el.closest('[data-chrome]')) continue
    const host = el.closest<Element>('[data-tone]')
    if (host) return host.getAttribute('data-tone') === 'dark' ? 'dark' : 'light'
  }
  return 'light'
}

export function trackScroll() {
  const y = window.scrollY
  const vw = window.innerWidth
  const vh = window.innerHeight
  const max = Math.max(1, document.documentElement.scrollHeight - vh)
  const rtl = document.documentElement.dir === 'rtl'
  setState({
    progress: Math.min(1, Math.max(0, y / max)),
    scrolled: y > 24,
    chapter: chapterAt(y + vh * 0.35),
    tone: toneAt(vw / 2, 34),
    railTone: toneAt(rtl ? 30 : vw - 30, vh / 2),
  })
}

export function refreshAll() {
  ScrollTrigger.refresh()
  measureChapters()
  trackScroll()
}
