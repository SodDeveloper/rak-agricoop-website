import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import type { ChapterId } from '../content/site'
import { LanguageProvider, useLang } from '../lib/i18n'
import { MotionProvider, SmoothScroll, useMotion } from '../lib/motion'
import { ScrollTrigger } from '../lib/gsap'
import { chapterRange, measureChapters, scrollToAnchor, scrollToY, trackScroll } from '../lib/scroll'
import { getState } from '../lib/store'
import { Header } from '../components/Header'
import { Rail } from '../components/Rail'
import { Menu } from '../components/Menu'
import { Intro } from '../components/Intro'
import { Footer } from '../components/Footer'
import { Drawer } from '../components/Drawer'
import { Land } from '../chapters/Land'
import { Descent } from '../chapters/Descent'
import { GradeChapter } from '../chapters/GradeChapter'
import { Spotlight } from '../chapters/Spotlight'
import { Shelf } from '../chapters/Shelf'
import { Farm } from '../chapters/Farm'
import { Services } from '../chapters/Services'
import { Contact } from '../chapters/Contact'

type Restore = { chapter: ChapterId; fraction: number } | null

function Story({ restore }: { restore: RefObject<Restore> }) {
  const { lang } = useLang()
  const motion = useMotion()
  const first = useRef(true)

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
    measureChapters()
    const pending = restore.current
    if (pending) {
      restore.current = null
      const { start, end } = chapterRange(pending.chapter)
      scrollToY(start + pending.fraction * (end - start), { immediate: true })
    } else if (first.current && window.location.hash.length > 1) {
      const id = decodeURIComponent(window.location.hash.slice(1))
      requestAnimationFrame(() => scrollToAnchor(id, { immediate: true }))
    }
    first.current = false
    trackScroll()
  }, [lang, motion, restore])

  return (
    <>
      <Intro />
      <Header />
      <Rail />
      <Menu />
      <main id="main" key={`${lang}-${motion ? 'motion' : 'static'}`}>
        <Land />
        <Descent />
        <GradeChapter />
        <Spotlight />
        <Shelf />
        <Farm />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Drawer />
    </>
  )
}

export function Home() {
  const restore = useRef<Restore>(null)
  const capture = useCallback(() => {
    const { chapter } = getState()
    const { start, end } = chapterRange(chapter)
    restore.current = { chapter, fraction: end > start ? Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))) : 0 }
  }, [])

  return (
    <MotionProvider>
      <LanguageProvider page="home" onBeforeChange={capture}>
        <SmoothScroll>
          <Story restore={restore} />
        </SmoothScroll>
      </LanguageProvider>
    </MotionProvider>
  )
}
