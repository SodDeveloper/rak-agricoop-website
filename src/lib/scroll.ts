import type Lenis from 'lenis'
import { ScrollTrigger } from './gsap'
import { products } from '../content/site'

let lenis: Lenis | null = null

export function setLenis(next: Lenis | null) {
  lenis = next
}

export function getLenis() {
  return lenis
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = document.documentElement.classList.contains('is-static')
  if (lenis && !reduced) {
    lenis.scrollTo(el, { offset: 0, force: true })
    return
  }
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export function scrollToProduct(id: string) {
  const index = products.findIndex((item) => item.id === id)
  if (index < 0) return
  const reduced = document.documentElement.classList.contains('is-static')
  const trigger = ScrollTrigger.getById('product-story')
  if (!trigger || reduced) {
    document.getElementById('catalogue')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
    const card = document.getElementById(`pack-${id}`)
    card?.focus()
    return
  }
  const span = Math.max(products.length - 1, 1)
  const progress = index / span
  const y = trigger.start + (trigger.end - trigger.start) * progress
  if (lenis) lenis.scrollTo(y, { force: true })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}
