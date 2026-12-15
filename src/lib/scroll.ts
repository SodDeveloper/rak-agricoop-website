import type Lenis from 'lenis'

let lenis: Lenis | null = null

const isMotion = () => document.documentElement.classList.contains('is-motion')

export function setLenis(next: Lenis | null) {
  lenis = next
}

export function getLenis() {
  return lenis
}

const locks = new Set<string>()

/** Overlays (menu, search) hold a named lock; scrolling resumes when none remain. */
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

/** Sections inside pinned scenes register a resolver so jumps land where the section is on screen. */
export function registerAnchor(id: string, resolver: Resolver) {
  resolvers.set(id, resolver)
  return () => {
    if (resolvers.get(id) === resolver) resolvers.delete(id)
  }
}

/** Document top from layout offsets, so a reveal still sliding the element (or a parent) in does not skew it. */
function layoutTop(el: HTMLElement) {
  let top = 0
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    if (!node.offsetParent && node !== document.body && getComputedStyle(node).position === 'fixed') {
      return el.getBoundingClientRect().top + window.scrollY
    }
    top += node.offsetTop
  }
  return top
}

/** Scroll position that brings a section just below the sticky header, honouring its scroll margin. */
export function anchorY(id: string): number | null {
  const resolved = resolvers.get(id)?.()
  if (typeof resolved === 'number') return resolved
  const el = document.getElementById(id)
  if (!el) return null
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return layoutTop(el) - margin
}

export function scrollToY(y: number, opts: { immediate?: boolean } = {}) {
  const top = Math.max(0, Math.round(y))
  if (lenis && isMotion()) {
    // Lenis caches the page height on a debounce; a view that just mounted may be taller than it knows.
    lenis.resize()
    const distance = Math.abs(top - window.scrollY)
    const duration = opts.immediate ? 0 : Math.min(2.4, 0.9 + distance / 9000)
    lenis.scrollTo(top, { immediate: opts.immediate, duration, force: true, lock: false })
    return
  }
  window.scrollTo({ top, behavior: opts.immediate || !isMotion() ? 'auto' : 'smooth' })
}

export function scrollToAnchor(id: string, opts: { immediate?: boolean } = {}) {
  const y = anchorY(id)
  if (y === null) return false
  scrollToY(y, opts)
  return true
}

/** Height of the sticky header; pinned stages sit directly beneath it. */
export function headerHeight() {
  return document.querySelector<HTMLElement>('.site-hdr')?.offsetHeight ?? 0
}

/** Publishes the header's rendered height as --hdr-h: the logo lockup can make it taller than --header-h. */
export function trackHeaderHeight() {
  const header = document.querySelector<HTMLElement>('.site-hdr')
  if (!header) return () => {}
  const apply = () => document.documentElement.style.setProperty('--hdr-h', `${header.offsetHeight}px`)
  apply()
  const observer = new ResizeObserver(apply)
  observer.observe(header)
  return () => observer.disconnect()
}
