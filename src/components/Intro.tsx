import { useLayoutEffect, useRef, useState } from 'react'
import { name, ui } from '../content/site'
import { asset } from '../content/types'
import { useLang } from '../lib/i18n'
import { gsap } from '../lib/gsap'
import { setScrollLock } from '../lib/scroll'
import { setState } from '../lib/store'

/** Opening curtain: the emblem settles, then a circular aperture opens onto the grove. */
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
      document.documentElement.classList.remove('is-intro')
      setScrollLock('intro', false)
      setState({ introDone: true })
      setActive(false)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish, delay: 0.1 })
      tl.fromTo('.intro-ring', { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 1.25, ease: 'silk' }, 0)
        .fromTo('.intro-mark', { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'soft' }, 0.15)
        .fromTo(
          '.intro-word > span',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, ease: 'soft', stagger: 0.045 },
          0.35,
        )
        .fromTo('.intro-sub', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'soft' }, 0.7)
        .to('.intro-inner', { autoAlpha: 0, scale: 0.97, duration: 0.5, ease: 'power2.in' }, 1.75)
        .call(() => setState({ introDone: true }), [], 1.95)
        .to(el, { '--hole': '102%', duration: 1.15, ease: 'expo.inOut' }, 1.95)
      timeline.current = tl
    }, el)

    return () => {
      ctx.revert()
      setScrollLock('intro', false)
    }
  }, [active])

  if (!active) return null

  const word = name.short[lang]
  const letters = lang === 'ar' ? [word] : word.split('')

  return (
    <div className="intro" ref={root} data-chrome>
      <div className="intro-inner" aria-hidden="true">
        <div className="intro-badge">
          <svg className="intro-svg" viewBox="0 0 200 200">
            <circle className="intro-ring" cx="100" cy="100" r="97" />
          </svg>
          <img className="intro-mark" src={asset('brand/emblem-light-320.webp')} alt="" width={320} height={288} />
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
