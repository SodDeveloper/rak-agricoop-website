import { useRef } from 'react'
import { cooperative, hero, name } from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { registerAnchor, scrollToAnchor } from '../lib/scroll'
import { getState, subscribe } from '../lib/store'
import { Illus, SceneImage } from '../components/Bits'
import { ArrowDownIcon, ArrowIcon, LeafIcon, SeedlingIcon, UsersIcon } from '../components/Icons'

const pillarIcons = [SeedlingIcon, LeafIcon, UsersIcon]

function whenIntroDone(play: () => void) {
  if (getState().introDone) {
    play()
    return () => {}
  }
  let done = false
  const off = subscribe(() => {
    if (!done && getState().introDone) {
      done = true
      play()
      off()
    }
  })
  return off
}

export function Land() {
  const { tr, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const more = useRef<HTMLDivElement>(null)

  useScene(
    root,
    (el) => {
      const stage = el.querySelector<HTMLElement>('.land-stage')!
      const win = el.querySelector<HTMLElement>('.land-window')!
      const media = el.querySelector<HTMLElement>('.land-media')!
      const slot = el.querySelector<HTMLElement>('.coop-arch-slot')!
      const copy = el.querySelector<HTMLElement>('.land-copy')!
      const giant = el.querySelector<HTMLElement>('.land-giant')!
      const cue = el.querySelector<HTMLElement>('.land-foot')!
      const arch = el.querySelector<HTMLElement>('.coop-arch-caption')!

      const titleSplit = SplitText.create(el.querySelectorAll('.land-title .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })
      const coopSplit = SplitText.create(el.querySelectorAll('.coop-title .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })

      // Entrance once the curtain opens.
      gsap.set(titleSplit.words, { yPercent: 118 })
      gsap.set(el.querySelectorAll('.land-reveal'), { autoAlpha: 0, y: 24 })
      gsap.set(el.querySelectorAll('.land-giant .g'), { yPercent: 105 })
      gsap.set(el.querySelectorAll('.land-media img'), { scale: 1.14 })
      const enter = gsap.timeline({ paused: true, defaults: { ease: 'soft' } })
      enter
        .to(el.querySelectorAll('.land-media img'), { scale: 1, duration: 2.4, ease: 'expo.out' }, 0)
        .to(el.querySelectorAll('.land-giant .g'), { yPercent: 0, duration: 1.5, stagger: 0.05 }, 0.15)
        .to(titleSplit.words, { yPercent: 0, duration: 1.2, stagger: 0.05 }, 0.45)
        .to(el.querySelectorAll('.land-reveal'), { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.8)
      const offIntro = whenIntroDone(() => enter.play())

      const archInset = () => {
        const s = slot.getBoundingClientRect()
        const st = stage.getBoundingClientRect()
        const top = s.top - st.top
        const left = s.left - st.left
        const right = st.width - (left + s.width)
        const bottom = st.height - (top + s.height)
        const r = s.width / 2
        return `inset(${top}px ${right}px ${bottom}px ${left}px round ${r}px ${r}px 0px 0px)`
      }

      gsap.set(win, { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' })
      gsap.set(coopSplit.words, { yPercent: 118 })
      gsap.set(el.querySelectorAll('.coop-fade'), { autoAlpha: 0, y: 28 })
      gsap.set(arch, { autoAlpha: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      tl.to(copy, { yPercent: -16, autoAlpha: 0, duration: 0.28, ease: 'power1.in' }, 0)
        .to(cue, { autoAlpha: 0, duration: 0.1 }, 0)
        .to(giant, { yPercent: -34, duration: 0.42 }, 0)
        .to(media, { scale: 1.1, duration: 0.3 }, 0)
        .to(giant, { autoAlpha: 0, duration: 0.14 }, 0.3)
        .to(win, { clipPath: archInset, duration: 0.46, ease: 'power2.inOut' }, 0.3)
        .to(media, { scale: 1, duration: 0.46, ease: 'power2.inOut' }, 0.3)
        .to(el.querySelector('.land-shade'), { autoAlpha: 0.25, duration: 0.4 }, 0.3)
        .to(coopSplit.words, { yPercent: 0, duration: 0.3, stagger: 0.012, ease: 'power3.out' }, 0.56)
        .to(el.querySelectorAll('.coop-fade'), { autoAlpha: 1, y: 0, duration: 0.24, stagger: 0.05, ease: 'power2.out' }, 0.64)
        .to(arch, { autoAlpha: 1, duration: 0.12 }, 0.74)
        .to({}, { duration: 0.12 })

      const st = tl.scrollTrigger!
      const offAnchor = registerAnchor('cooperative', () => st.start + (st.end - st.start) * 0.9)

      // Facts and pillars after the pin.
      const reveal = more.current
      if (reveal) {
        reveal.querySelectorAll<HTMLElement>('.coop-pillar, .coop-fact').forEach((item, index) => {
          gsap.from(item, {
            y: 48,
            autoAlpha: 0,
            duration: 1.1,
            ease: 'soft',
            delay: (index % 3) * 0.08,
            scrollTrigger: { trigger: item, start: 'top 88%', once: true },
          })
        })
      }

      return () => {
        offIntro()
        offAnchor()
        titleSplit.revert()
        coopSplit.revert()
      }
    },
    [lang],
  )

  const giant = name.short[lang]
  const giantLetters = lang === 'ar' ? [giant] : giant.split('')

  return (
    <section id="land" className="land" aria-labelledby="land-title" ref={root}>
      <div className="land-stage">
        <div className="coop-layer" id="cooperative" data-tone="light">
          <div className="coop-grid">
            <div className="coop-copy">
              <p className="eyebrow coop-fade">{tr(cooperative.eyebrow)}</p>
              <h2 className="coop-title display-l">
                <span className="line">{tr(cooperative.titleA)}</span>
                <span className="line accent">{tr(cooperative.titleB)}</span>
              </h2>
              <p className="coop-mission coop-fade">{tr(cooperative.mission)}</p>
            </div>
            <div className="coop-arch">
              <div className="coop-arch-slot">
                <SceneImage
                  name="hero-palms"
                  alt={tr(cooperative.archAlt)}
                  width={1280}
                  height={720}
                  sizes="(max-width: 820px) 80vw, 34vw"
                />
              </div>
              <p className="coop-arch-caption">
                <Illus />
              </p>
            </div>
          </div>
        </div>

        <div className="land-window" data-tone="dark">
          <div className="land-media">
            <SceneImage name="hero-palms" alt={tr(hero.alt)} width={1280} height={720} eager className="land-photo" />
            <p className="land-giant" aria-hidden="true">
              {giantLetters.map((letter, index) => (
                <span className="g-mask" key={index}>
                  <span className="g">{letter}</span>
                </span>
              ))}
            </p>
            <SceneImage name="hero-palm" alt="" width={1280} height={720} eager className="land-palm" />
            <div className="land-shade" />
          </div>

          <div className="land-copy">
            <p className="eyebrow land-reveal">{tr(hero.eyebrow)}</p>
            <h1 id="land-title" className="land-title">
              <span className="sr-only">{tr(name.short)} – </span>
              <span className="line">{tr(hero.lineA)}</span>
              <span className="line accent">{tr(hero.lineB)}</span>
            </h1>
            <div className="land-side">
              <p className="land-lead land-reveal">{tr(hero.lead)}</p>
              <div className="land-ctas land-reveal">
                <a
                  className="btn btn-light"
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToAnchor('products')
                  }}
                >
                  <span>{tr(hero.ctaPrimary)}</span>
                  <ArrowIcon />
                </a>
                <a
                  className="btn btn-ghost"
                  href="#cooperative"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToAnchor('cooperative')
                  }}
                >
                  <span>{tr(hero.ctaSecondary)}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="land-foot">
            <p className="land-cue land-reveal">
              <ArrowDownIcon size={16} />
              <span>{tr(hero.cue)}</span>
            </p>
            <p className="land-note land-reveal">{tr(hero.side)}</p>
            <Illus className="land-reveal" />
          </div>
        </div>
      </div>

      <div className="coop-more" data-tone="light" ref={more}>
        <ul className="coop-facts">
          {cooperative.facts.map((fact) => (
            <li className="coop-fact" key={fact.label.en}>
              <span className="coop-fact-value">{tr(fact.value)}</span>
              <span className="coop-fact-label">{tr(fact.label)}</span>
            </li>
          ))}
        </ul>
        <ol className="coop-pillars">
          {cooperative.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index]
            return (
              <li className="coop-pillar" key={pillar.title.en}>
                <span className="coop-pillar-num">{String(index + 1).padStart(2, '0')}</span>
                <Icon size={30} className="coop-pillar-icon" />
                <h3>{tr(pillar.title)}</h3>
                <p>{tr(pillar.body)}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
