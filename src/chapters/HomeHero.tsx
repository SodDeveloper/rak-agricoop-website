import { useRef, type MouseEvent } from 'react'
import { Illus, SceneImage } from '../components/Bits'
import { ArrowDownIcon } from '../components/Icons'
import { BrandLockup } from '../components/Lockup'
import { home } from '../content/ia'
import { cooperative, hero, name, type ViewId } from '../content/site'
import { gsap, SplitText } from '../lib/gsap'
import { useLang } from '../lib/i18n'
import { HERO_PIN } from '../lib/media'
import { useScene } from '../lib/motion'
import { revealFades, revealTitle } from '../lib/reveal'
import { pathFor, useSite } from '../lib/router'
import { headerHeight, registerAnchor } from '../lib/scroll'

/** Where the tall palm stands across the photograph; the arch settles on it. */
const PALM_X = 0.64

/**
 * The hero and the cooperative's history share one stage. On roomy screens the stage pins under the
 * header while the framed grove folds into an arch and the history rises beside it; elsewhere the two
 * stack as ordinary bands.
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
      const media = el.querySelector<HTMLElement>('.hero-media')!

      const titleSplit = SplitText.create(el.querySelectorAll('.hero-copy h1 .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })

      gsap
        .timeline({ defaults: { ease: 'soft' } })
        .from(el.querySelectorAll('.hero-media img'), { scale: 1.14, duration: 2.4, ease: 'expo.out' }, 0)
        .from(el.querySelectorAll('.hero-giant .g'), { yPercent: 105, duration: 1.5, stagger: 0.05 }, 0.15)
        .from(titleSplit.words, { yPercent: 118, duration: 1.2, stagger: 0.05 }, 0.3)
        .from(el.querySelectorAll('.hero-reveal'), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08 }, 0.55)

      mm.add(HERO_PIN, () => {
        const win = el.querySelector<HTMLElement>('.hero-window')!
        const frame = el.querySelector<HTMLElement>('.hero-frame-slot')!
        const arch = el.querySelector<HTMLElement>('.hist-arch-slot')!
        const histSplit = SplitText.create(el.querySelector('.hist-copy h2'), {
          type: 'words',
          mask: 'words',
          wordsClass: 'w',
        })

        const inset = (node: HTMLElement, top: number, bottom: number) => {
          const r = node.getBoundingClientRect()
          const w = win.getBoundingClientRect()
          return `inset(${r.top - w.top}px ${w.right - r.right}px ${w.bottom - r.bottom}px ${r.left - w.left}px round ${top}px ${top}px ${bottom}px ${bottom}px)`
        }
        const radius = () => parseFloat(getComputedStyle(frame).borderTopLeftRadius) || 0
        const frameInset = () => inset(frame, radius(), radius())
        const archInset = () => inset(arch, arch.offsetWidth / 2, 0)
        // The grove is sized to cover the arch; at rest it is scaled down to fill the frame exactly.
        const fill = () => frame.offsetWidth / media.offsetWidth
        // The photograph is never mirrored, so the shift is physical in both directions.
        const palm = () => (0.5 - PALM_X) * media.offsetWidth

        gsap.set(histSplit.words, { yPercent: 118 })
        gsap.set(el.querySelectorAll('.hist-fade'), { autoAlpha: 0, y: 28 })
        gsap.set(el.querySelector('.hist-arch-caption'), { autoAlpha: 0 })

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
        tl.to(el.querySelector('.hero-copy'), { yPercent: -16, autoAlpha: 0, duration: 0.28, ease: 'power1.in' }, 0)
          .to(el.querySelector('.hero-cue'), { autoAlpha: 0, duration: 0.1 }, 0)
          .to(el.querySelector('.hero-giant'), { yPercent: -34, duration: 0.42 }, 0)
          .fromTo(media, { scale: fill, x: 0 }, { scale: () => fill() * 1.08, duration: 0.3 }, 0)
          .to(frame, { autoAlpha: 0, duration: 0.08 }, 0.26)
          .to(el.querySelector('.hero-giant'), { autoAlpha: 0, duration: 0.14 }, 0.3)
          .fromTo(win, { clipPath: frameInset }, { clipPath: archInset, duration: 0.46, ease: 'power2.inOut' }, 0.3)
          .to(media, { scale: 1, x: palm, duration: 0.46, ease: 'power2.inOut' }, 0.3)
          .fromTo(stage, { backgroundColor: 'rgba(255, 255, 255, 0)' }, { backgroundColor: 'rgba(255, 255, 255, 1)', duration: 0.4 }, 0.3)
          .to(histSplit.words, { yPercent: 0, duration: 0.3, stagger: 0.012, ease: 'power3.out' }, 0.56)
          .to(el.querySelectorAll('.hist-fade'), { autoAlpha: 1, y: 0, duration: 0.24, stagger: 0.05, ease: 'power2.out' }, 0.64)
          .to(el.querySelector('.hist-arch-caption'), { autoAlpha: 1, duration: 0.12 }, 0.74)
          .to({}, { duration: 0.12 })

        const st = tl.scrollTrigger!
        return registerAnchor('history', () => st.start + (st.end - st.start) * 0.9)
      })

      mm.add(`not all and ${HERO_PIN}`, () => {
        const head = el.querySelector<HTMLElement>('.hist-copy')!
        revealTitle(head.querySelector('h2')!, head)
        revealFades(Array.from(head.querySelectorAll('.hist-fade')), head)
      })

      return () => titleSplit.revert()
    },
    [lang],
  )

  const giant = name.short[lang]
  const letters = lang === 'ar' ? [giant] : giant.split('')

  return (
    <section className="hero-scene" ref={root} data-scene aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hist-layer" id="history">
          <div className="hist-grid">
            <header className="hist-copy">
              <p className="eyebrow hist-fade">{tr(home.historyEyebrow)}</p>
              <h2 className="display-m">{tr(home.historyTitle)}</h2>
              <p className="lede hist-fade">{tr(cooperative.mission)}</p>
            </header>
            <div className="hist-arch" aria-hidden="true">
              <div className="hist-arch-slot">
                <p className="hist-arch-caption">
                  <Illus />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero">
          <div className="hero-copy">
            <span className="hero-reveal">
              <BrandLockup variant="hero" />
            </span>
            <p className="eyebrow hero-reveal">{tr(hero.eyebrow)}</p>
            <h1 className="display-l" id="hero-title">
              <span className="line">{tr(hero.lineA)}</span>
              <span className="line accent">{tr(hero.lineB)}</span>
            </h1>
            <p className="lede hero-reveal">{tr(hero.lead)}</p>
            <p className="hero-side hero-reveal">{tr(hero.side)}</p>
            <div className="hero-actions hero-reveal">
              <a className="btn btn-solid" href={href('products')} onClick={(event) => go(event, 'products')}>
                {tr({ en: 'Browse products', ar: 'تصفح المنتجات' })}
              </a>
              <a className="btn btn-ghost" href={href('about')} onClick={(event) => go(event, 'about')}>
                {tr({ en: 'About the cooperative', ar: 'عن الجمعية' })}
              </a>
            </div>
          </div>

          <figure className="hero-frame hero-window">
            <div className="hero-media">
              <SceneImage
                name="hero-palms"
                alt={tr(hero.alt)}
                width={1280}
                height={720}
                eager
                className="hero-photo"
                sizes="(max-width: 980px) 100vw, 72vw"
              />
              <p className="hero-giant" aria-hidden="true">
                {letters.map((letter, index) => (
                  <span className="g-mask" key={index}>
                    <span className="g">{letter}</span>
                  </span>
                ))}
              </p>
              <SceneImage
                name="hero-palm"
                alt=""
                width={1280}
                height={720}
                eager
                className="hero-palm"
                sizes="(max-width: 980px) 100vw, 72vw"
              />
            </div>
            <Illus className="hero-illus" />
          </figure>
          <div className="hero-frame-slot" aria-hidden="true">
            <Illus className="hero-illus" />
          </div>
        </div>

        <p className="hero-cue hero-reveal" aria-hidden="true">
          <ArrowDownIcon size={16} />
          <span>{tr(hero.cue)}</span>
        </p>
      </div>
    </section>
  )
}
