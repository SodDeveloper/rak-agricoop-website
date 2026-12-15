import { useLayoutEffect, useRef, useState } from 'react'
import { name, ui } from '../content/site'
import { asset } from '../content/types'
import { gsap } from '../lib/gsap'
import { useLang } from '../lib/i18n'
import { markIntroDone } from '../lib/intro'
import { refreshAll } from '../lib/motion'
import { setScrollLock } from '../lib/scroll'

/**
 * Opening curtain on the home landing: the cooperative's mark settles inside a drawn ring, the name rises, then
 * an aperture opens onto the grove. index.html only asks for it (`is-intro`) when motion is on and the visit
 * starts on the home page.
 */
export function Intro() {
  const { tr, lang } = useLang()
  const [active, setActive] = useState(() => document.documentElement.classList.contains('is-intro'))
  const root = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!active || !el) return
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    setScrollLock('intro', true)

    const finish = () => {
      const html = document.documentElement
      const width = html.clientWidth
      html.classList.remove('is-intro')
      setScrollLock('intro', false)
      markIntroDone()
      setActive(false)
      // A classic scrollbar comes back with scrolling and narrows the page under the measured scenes.
      if (html.clientWidth !== width) refreshAll()
    }

    const ctx = gsap.context(() => {
      timeline.current = gsap
        .timeline({ paused: true, onComplete: finish })
        .fromTo('.intro-ring', { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 1.25, ease: 'silk' }, 0)
        .fromTo('.intro-mark', { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'soft' }, 0.15)
        .fromTo(
          '.intro-word > span',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, ease: 'soft', stagger: 0.045 },
          0.35,
        )
        .fromTo('.intro-sub', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'soft' }, 0.7)
        .to('.intro-inner', { autoAlpha: 0, scale: 0.97, duration: 0.5, ease: 'power2.in' }, 1.75)
        .call(markIntroDone, [], 1.95)
        .to(el, { '--hole': '102%', duration: 1.15, ease: 'expo.inOut' }, 1.95)
    }, el)

    // Wait for the mark to decode so the ring never draws around an empty badge, but not for long.
    let started = false
    const start = () => {
      if (started) return
      started = true
      timeline.current?.play()
    }
    const mark = el.querySelector<HTMLImageElement>('.intro-mark')
    mark?.decode().then(start, start)
    const fallback = window.setTimeout(start, 1200)

    return () => {
      started = true
      window.clearTimeout(fallback)
      ctx.revert()
      setScrollLock('intro', false)
    }
  }, [active])

  if (!active) return null

  const word = name.short[lang]
  const letters = lang === 'ar' ? [word] : word.split('')

  return (
    <div className="intro" ref={root}>
      <div className="intro-inner" aria-hidden="true">
        <div className="intro-badge">
          <svg className="intro-svg" viewBox="0 0 200 200">
            <circle className="intro-ring" cx="100" cy="100" r="97" />
          </svg>
          <img
            className="intro-mark"
            src={asset('brand/cooperative-mark.png')}
            alt=""
            width={2432}
            height={2190}
          />
        </div>
        <p className="intro-word">
          {letters.map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </p>
        <p className="intro-sub">{tr(name.full)}</p>
      </div>
      <button type="button" className="intro-skip" onClick={() => timeline.current?.progress(1)}>
        {tr(ui.skipIntro)}
      </button>
    </div>
  )
}
