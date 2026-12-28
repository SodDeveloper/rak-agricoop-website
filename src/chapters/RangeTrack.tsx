import { useRef, type MouseEvent } from 'react'
import { ranges } from '../content/ia'
import { farm } from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { revealFades } from '../lib/reveal'
import { pathFor, useSite } from '../lib/router'
import { headerHeight } from '../lib/scroll'
import { Illus, SceneImage } from '../components/Bits'
import { ArrowIcon } from '../components/Icons'

type Range = (typeof ranges)[number]

const firstSentence = (text: string) => text.match(/^.+?[.!?؟](?=\s|$)/)?.[0] ?? text

/** The seven product ranges as a horizontal track, pinned on wide screens with motion and swiped elsewhere. */
export function RangeTrack() {
  const { tr, lang } = useLang()
  const { navigate, embedded } = useSite()
  const root = useRef<HTMLElement>(null)
  const crop = ranges.filter((range) => range.id !== 'feeds')
  const herd = ranges.filter((range) => range.id === 'feeds')

  useScene(
    root,
    (el, mm) => {
      const split = SplitText.create(el.querySelectorAll('.farm-title .line'), { type: 'words', mask: 'words', wordsClass: 'w' })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.05,
        ease: 'soft',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
      revealFades(el.querySelectorAll('.farm-intro, .farm-swipe'), el, 'top 75%')

      mm.add('(min-width: 821px)', () => {
        const stage = el.querySelector<HTMLElement>('.farm-stage')!
        const track = el.querySelector<HTMLElement>('.farm-track')!
        const bar = el.querySelector<HTMLElement>('.farm-progress span')!
        const rtl = document.documentElement.dir === 'rtl'
        // scrollWidth leaves out the inline-end padding of a non-scrolling flex row, so measure the last card.
        const distance = () => {
          const last = track.lastElementChild as HTMLElement
          const end = rtl ? track.clientWidth - last.offsetLeft : last.offsetLeft + last.offsetWidth
          const pad = parseFloat(getComputedStyle(track).paddingInlineEnd) || 0
          return Math.max(0, end + pad - track.clientWidth)
        }
        const tween = gsap.to(track, {
          x: () => (rtl ? 1 : -1) * distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${headerHeight()}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              bar.style.transform = `scaleX(${self.progress})`
            },
          },
        })
        el.querySelectorAll<HTMLElement>('.farm-card img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: rtl ? 7 : -7 },
            {
              xPercent: rtl ? -7 : 7,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.farm-card'),
                containerAnimation: tween,
                start: rtl ? 'right left' : 'left right',
                end: rtl ? 'left right' : 'right left',
                scrub: true,
                horizontal: true,
              },
            },
          )
        })
        return () => {
          bar.style.transform = ''
        }
      })

      return () => split.revert()
    },
    [lang],
  )

  const card = (range: Range, index: number) => {
    const focus = `cat-${range.id}`
    const open = (event: MouseEvent) => {
      event.preventDefault()
      navigate('products', focus)
    }
    return (
      <li className="farm-card" key={range.id}>
        <a href={pathFor({ view: 'products', focus }, lang, embedded)} onClick={open}>
          <figure>
            <div className="farm-img">
              <SceneImage
                name={range.image}
                alt={tr(range.alt)}
                width={range.width}
                height={range.height}
                sizes="(max-width: 820px) 78vw, 30vw"
              />
            </div>
            <figcaption>
              <span className="farm-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>
                {tr(range.title)}
                <ArrowIcon size={18} />
              </h3>
              <p>{firstSentence(tr(range.body))}</p>
              {range.real ? null : <Illus />}
            </figcaption>
          </figure>
        </a>
      </li>
    )
  }

  return (
    <section id="ranges" className="farm" aria-labelledby="farm-title" ref={root} data-scene>
      <div className="farm-stage">
        <header className="farm-head">
          <p className="eyebrow">{tr(farm.eyebrow)}</p>
          <h2 id="farm-title" className="farm-title display-l">
            <span className="line">{tr(farm.titleA)}</span> <span className="line accent">{tr(farm.titleB)}</span>
          </h2>
          <p className="farm-intro">{tr(farm.intro)}</p>
          <p className="farm-swipe" aria-hidden="true">
            {tr(farm.drag)} <ArrowIcon size={14} />
          </p>
        </header>
        <ol className="farm-track">
          <li className="farm-group">
            <span>{tr(farm.crop)}</span>
          </li>
          {crop.map((range, index) => card(range, index))}
          <li className="farm-group is-herd">
            <span>{tr(farm.herd)}</span>
            <p>{tr(farm.herdLine)}</p>
          </li>
          {herd.map((range, index) => card(range, crop.length + index))}
        </ol>
        <div className="farm-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
