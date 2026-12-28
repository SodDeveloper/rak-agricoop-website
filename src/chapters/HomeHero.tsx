import { useRef, type MouseEvent } from 'react'
import { Illus, SceneImage } from '../components/Bits'
import { ArrowDownIcon } from '../components/Icons'
import { home } from '../content/ia'
import { hero, name, type ViewId } from '../content/site'
import { gsap, SplitText } from '../lib/gsap'
import { useLang } from '../lib/i18n'
import { whenIntroDone } from '../lib/intro'
import { MOBILE } from '../lib/media'
import { useScene } from '../lib/motion'
import { revealFades, revealTitle } from '../lib/reveal'
import { pathFor, useSite } from '../lib/router'
import { headerHeight, registerAnchor } from '../lib/scroll'

/** Where the tall palm stands across the photograph; the arch settles on it. */
const PALM_X = 0.64
const PHOTO = { w: 1280, h: 720 }

/** The history beside the arch needs this much screen; phones stack it under the arch, so they need more. */
const canPin = () => window.innerHeight >= (window.matchMedia(MOBILE).matches ? 740 : 600)

/**
 * The hero fills the screen under the header: the grove, the giant name behind the tall palm and the copy on a
 * light haze. Where the screen is tall enough the stage pins while the window folds into an arch and the
 * cooperative's history rises beside it; elsewhere the two stack as ordinary bands.
 */
export function HomeHero() {
  const { tr, lang } = useLang()
  const { navigate, embedded } = useSite()
  const root = useRef<HTMLElement>(null)

  const href = (view: ViewId) => pathFor({ view }, lang, embedded)
  const go = (event: MouseEvent, view: ViewId) => {
    event.preventDefault()
    navigate(view)
  }

  useScene(
    root,
    (el, mm) => {
      const stage = el.querySelector<HTMLElement>('.hero-stage')!
      const win = el.querySelector<HTMLElement>('.hero-window')!
      const media = el.querySelector<HTMLElement>('.hero-media')!
      const photo = el.querySelector<HTMLElement>('.hero-photo')!
      const giant = el.querySelector<HTMLElement>('.hero-giant')!
      const copy = el.querySelector<HTMLElement>('.hero-copy')!
      const hist = el.querySelector<HTMLElement>('.hist-copy')!

      const titleSplit = SplitText.create(el.querySelectorAll('.hero-title .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })

      const enter = gsap
        .timeline({ paused: true, defaults: { ease: 'soft' } })
        .fromTo(media.querySelectorAll('img'), { scale: 1.14 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0)
        .fromTo(giant.querySelectorAll('.g'), { yPercent: 105 }, { yPercent: 0, duration: 1.5, stagger: 0.05 }, 0.15)
        .fromTo(titleSplit.words, { yPercent: 118 }, { yPercent: 0, duration: 1.2, stagger: 0.05 }, 0.45)
        .fromTo(
          el.querySelectorAll('.hero-reveal'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 },
          0.8,
        )
      const stopWaiting = whenIntroDone(() => enter.play())

      // Keyed on orientation rather than height so a phone's toolbar sliding away never rebuilds the stage.
      mm.add({ portrait: '(orientation: portrait)', landscape: '(orientation: landscape)' }, () => {
        if (!canPin()) {
          revealTitle(hist.querySelector('h2')!, hist)
          revealFades(hist.querySelectorAll('.hist-fade'), hist)
          gsap
            .timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: win, start: () => `top ${headerHeight()}px`, end: 'bottom top', scrub: 0.6 },
            })
            .to(giant, { yPercent: -30, autoAlpha: 0.35 }, 0)
            .to(copy, { yPercent: -12 }, 0)
            .to(media, { scale: 1.06 }, 0)
          return
        }

        el.classList.add('is-pinned')
        const slot = el.querySelector<HTMLElement>('.hist-arch-slot')!
        const caption = el.querySelector<HTMLElement>('.hist-arch-caption')!
        const histSplit = SplitText.create(hist.querySelector('h2'), { type: 'words', mask: 'words', wordsClass: 'w' })

        const archInset = () => {
          const s = slot.getBoundingClientRect()
          const w = win.getBoundingClientRect()
          const r = s.width / 2
          return `inset(${s.top - w.top}px ${w.right - s.right}px ${w.bottom - s.bottom}px ${s.left - w.left}px round ${r}px ${r}px 0px 0px)`
        }
        // The photograph is never mirrored, so the shift that stands the palm in the arch is physical in both directions.
        const palmShift = () => {
          const w = win.getBoundingClientRect()
          const s = slot.getBoundingClientRect()
          const scale = Math.max(w.width / PHOTO.w, w.height / PHOTO.h)
          const focus = (parseFloat(getComputedStyle(photo).objectPosition) || 50) / 100
          const palm = (w.width - PHOTO.w * scale) * focus + PHOTO.w * scale * PALM_X
          return s.left - w.left + s.width / 2 - palm
        }

        gsap.set(histSplit.words, { yPercent: 118 })
        gsap.set(hist.querySelectorAll('.hist-fade'), { autoAlpha: 0, y: 28 })
        gsap.set(caption, { autoAlpha: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${headerHeight()}px`,
            end: () => `+=${window.innerHeight * 2}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(copy, { yPercent: -16, autoAlpha: 0, duration: 0.28, ease: 'power1.in' }, 0)
          .to(el.querySelector('.hero-foot'), { autoAlpha: 0, duration: 0.1 }, 0)
          .to(giant, { yPercent: -34, duration: 0.42 }, 0)
          .to(media, { scale: 1.1, duration: 0.3 }, 0)
          .to(giant, { autoAlpha: 0, duration: 0.14 }, 0.3)
          .fromTo(
            win,
            { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' },
            { clipPath: archInset, duration: 0.46, ease: 'power2.inOut' },
            0.3,
          )
          .to(media, { scale: 1, x: palmShift, duration: 0.46, ease: 'power2.inOut' }, 0.3)
          .to(el.querySelector('.hero-lower'), { autoAlpha: 0, duration: 0.3 }, 0.2)
          .to(histSplit.words, { yPercent: 0, duration: 0.3, stagger: 0.012, ease: 'power3.out' }, 0.56)
          .to(
            hist.querySelectorAll('.hist-fade'),
            { autoAlpha: 1, y: 0, duration: 0.24, stagger: 0.05, ease: 'power2.out' },
            0.64,
          )
          .to(caption, { autoAlpha: 1, duration: 0.12 }, 0.74)
          .to({}, { duration: 0.12 })

        const st = tl.scrollTrigger!
        const dropAnchor = registerAnchor('history', () => st.start + (st.end - st.start) * 0.9)
        return () => {
          dropAnchor()
          histSplit.revert()
          el.classList.remove('is-pinned')
        }
      })

      return () => {
        stopWaiting()
        titleSplit.revert()
      }
    },
    [lang],
  )

  const word = name.short[lang]
  const letters = lang === 'ar' ? [word] : word.split('')

  return (
    <section className="hero-scene" ref={root} data-scene aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hist-layer" id="history">
          <div className="hist-grid">
            <header className="hist-copy">
              <p className="eyebrow hist-fade">{tr(home.historyEyebrowNew)}</p>
              <h2 className="display-m">{tr(home.historyTitleNew)}</h2>
              <p className="hist-tag hist-fade">{tr(home.historyTag)}</p>
              <p className="lede hist-fade">{tr(home.historyBody)}</p>
            </header>
            <div className="hist-arch" aria-hidden="true">
              <div className="hist-arch-slot">
                <SceneImage name="hero-palms" alt="" width={PHOTO.w} height={PHOTO.h} />
              </div>
              <p className="hist-arch-caption">
                <Illus />
              </p>
            </div>
          </div>
        </div>

        <div className="hero-window">
          <div className="hero-media">
            <SceneImage
              name="hero-palms"
              alt={tr(hero.alt)}
              width={PHOTO.w}
              height={PHOTO.h}
              eager
              className="hero-photo"
            />
            <p className="hero-giant" aria-hidden="true">
              {letters.map((letter, index) => (
                <span className="g-mask" key={index}>
                  <span className="g">{letter}</span>
                </span>
              ))}
            </p>
            <SceneImage name="hero-palm" alt="" width={PHOTO.w} height={PHOTO.h} eager className="hero-palm" />
          </div>
          <div className="hero-lower">
            <div className="hero-copy">
              <div className="hero-head">
                <p className="eyebrow hero-reveal">{tr(hero.eyebrow)}</p>
                <h1 className="hero-title" id="hero-title">
                  <span className="line">{tr(hero.lineA)}</span>
                  <span className="line accent">{tr(hero.lineB)}</span>
                </h1>
              </div>
              <div className="hero-side">
                <p className="hero-lead hero-reveal">{tr(hero.lead)}</p>
                <div className="hero-actions hero-reveal">
                  <a className="btn btn-solid" href={href('products')} onClick={(event) => go(event, 'products')}>
                    {tr({ en: 'Browse products', ar: 'تصفح المنتجات' })}
                  </a>
                  <a className="btn btn-ghost" href={href('about')} onClick={(event) => go(event, 'about')}>
                    {tr({ en: 'About the cooperative', ar: 'عن الجمعية' })}
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-foot">
              <p className="hero-cue hero-reveal" aria-hidden="true">
                <ArrowDownIcon size={16} />
                <span>{tr(hero.cue)}</span>
              </p>
              <p className="hero-note hero-reveal">{tr(hero.side)}</p>
              <Illus className="hero-reveal" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
