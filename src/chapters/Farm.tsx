import { useRef } from 'react'
import { categories, farm } from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { Illus, SceneImage } from '../components/Bits'
import { ArrowIcon } from '../components/Icons'

const sizes: Record<string, [number, number]> = {
  advisory: [1152, 864],
  seeds: [1024, 1024],
  fertilizer: [1024, 1024],
  irrigation: [1152, 864],
  tools: [1152, 864],
  livestock: [1152, 864],
  poultry: [1152, 864],
  grains: [1024, 1024],
}

export function Farm() {
  const { tr, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const crop = categories.filter((c) => !c.herd)
  const herd = categories.filter((c) => c.herd)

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
            start: 'top top',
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
      })

      return () => split.revert()
    },
    [lang],
  )

  const card = (item: (typeof categories)[number], index: number) => {
    const [w, h] = sizes[item.image]
    return (
      <li className="farm-card" key={item.id}>
        <figure>
          <div className="farm-img">
            <SceneImage name={item.image} alt={tr(item.alt)} width={w} height={h} sizes="(max-width: 820px) 78vw, 30vw" />
          </div>
          <figcaption>
            <span className="farm-num">{String(index + 1).padStart(2, '0')}</span>
            <h3>{tr(item.title)}</h3>
            <p>{tr(item.body)}</p>
            <Illus />
          </figcaption>
        </figure>
      </li>
    )
  }

  return (
    <section id="farm" className="farm" data-tone="light" aria-labelledby="farm-title" ref={root}>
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
          {crop.map((item, index) => card(item, index))}
          <li className="farm-group is-herd">
            <span>{tr(farm.herd)}</span>
            <p>{tr(farm.herdLine)}</p>
          </li>
          {herd.map((item, index) => card(item, crop.length + index))}
        </ol>
        <div className="farm-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
