import { gsap, SplitText } from './gsap'

/** Display titles rise word by word out of a mask. */
export function revealTitle(title: Element, trigger: Element = title, start = 'top 82%') {
  const split = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'w' })
  gsap.from(split.words, {
    yPercent: 118,
    duration: 1.1,
    stagger: 0.05,
    ease: 'soft',
    scrollTrigger: { trigger, start, once: true },
  })
  return split
}

/** Eyebrows and ledes follow their title up. */
export function revealFades(targets: ArrayLike<Element>, trigger: Element, start = 'top 82%') {
  if (!targets.length) return
  gsap.from(targets, {
    y: 24,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.08,
    delay: 0.15,
    ease: 'soft',
    scrollTrigger: { trigger, start, once: true },
  })
}

/** Cards, facts and list items rise as they enter, staggered across a row of three. */
export function revealItems(items: Element[], start = 'top 88%') {
  items.forEach((item, index) => {
    gsap.from(item, {
      y: 48,
      autoAlpha: 0,
      duration: 1.1,
      ease: 'soft',
      delay: (index % 3) * 0.08,
      scrollTrigger: { trigger: item, start, once: true },
    })
  })
}

/** Photographs drift against the scroll inside their frames. */
export function parallax(img: Element, frame: Element, travel = 8) {
  gsap.fromTo(
    img,
    { yPercent: -travel, scale: 1.12 },
    {
      yPercent: travel,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  )
}

/** Finishes reveals still waiting below the fold, so layout animations start from the resting state. */
export function settleReveals(elements: Iterable<Element>) {
  for (const el of elements) {
    for (const tween of gsap.getTweensOf(el)) {
      if (!tween.scrollTrigger) continue
      tween.progress(1)
      tween.scrollTrigger.kill(false, true)
    }
  }
}

const HEADS = '.view-intro, .section-head, .quote-wrap'

const ITEMS = [
  '.band-inner > .lede',
  '.band-inner > .quiet',
  '.fact-row > div',
  '.split > article',
  '.seat-grid > li',
  '.quote-wrap > blockquote',
  '.partner-grid > li',
  '.achieve-grid > li',
  '.news-grid > li',
  '.sustain-grid > li',
  '.view > section > h2',
  '.view > section > .lede',
  '.prose-block > p',
  '.pillar-list.is-cards > li',
  '#membership',
  '.visit-grid > *',
  '.contact-facts > *',
  '.enquiry-card',
  '.svc-list > li',
  '.project-split > section > *',
  '.case-grid > li',
  '.impact-grid > li',
  '.season-grid > li',
  '.guide-grid > li',
  '.advice-list > article',
  '.video-grid > li',
  '.faq-list > article',
  '.catalogue-tools',
  '.pack-grid > li',
  '.lineup',
  '.range-grid > li',
].join(', ')

/** Drops matches nested inside another match, so a card and its contents do not rise twice. */
function topLevel(list: NodeListOf<Element>) {
  const set = new Set<Element>(list)
  return Array.from(list).filter((el) => {
    for (let parent = el.parentElement; parent; parent = parent.parentElement) {
      if (set.has(parent)) return false
    }
    return true
  })
}

/** The reveals every page shares: titles and their copy, then cards and lists. Pinned scenes run their own. */
export function revealPage(root: HTMLElement) {
  const outsideScenes = (el: Element) => !el.closest('[data-scene]')

  root.querySelectorAll(HEADS).forEach((head) => {
    if (!outsideScenes(head)) return
    const title = head.querySelector(':scope > h1, :scope > h2')
    if (title) revealTitle(title, head)
    const copy = Array.from(head.children).filter((child) => child !== title && child.tagName !== 'BLOCKQUOTE')
    revealFades(copy, head)
  })

  revealItems(topLevel(root.querySelectorAll(ITEMS)).filter(outsideScenes))

  root.querySelectorAll('.range-photo img').forEach((img) => {
    if (img.parentElement) parallax(img, img.parentElement)
  })
}
