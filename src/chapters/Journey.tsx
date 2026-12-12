import { useLayoutEffect, useRef } from 'react'
import { beats, media } from '../content/site'
import { useLang, useMotion } from '../context/providers'
import { gsap, ScrollTrigger } from '../lib/gsap'

export function Journey() {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { lang, tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.beat', section)
      const line = section.querySelector<HTMLElement>('.growth span')
      const paint = (progress: number) => {
        const count = items.length
        items.forEach((item, index) => {
          const start = index / count
          const end = (index + 1) / count
          let opacity = 0
          if (progress >= start && progress <= end) {
            opacity = 1
            const fade = (end - start) * 0.22
            if (index > 0 && progress < start + fade) opacity = (progress - start) / fade
            if (index < count - 1 && progress > end - fade) opacity = (end - progress) / fade
          }
          gsap.set(item, { autoAlpha: opacity, y: (1 - opacity) * 20 })
        })
        if (line) gsap.set(line, { scaleY: 0.06 + progress * 0.94 })
      }
      const mm = gsap.matchMedia()
      const bind = (end: string) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end,
          pin: true,
          scrub: 0.55,
          onUpdate: (self) => paint(self.progress),
        })
        paint(0)
      }
      mm.add('(min-width: 769px)', () => {
        bind('+=300%')
      })
      mm.add('(max-width: 768px)', () => {
        bind('+=190%')
      })
    }, section)
    return () => ctx.revert()
  }, [reduced, lang])

  return (
    <section className="journey" id="journey" ref={root}>
      <div className="journey-stage">
        <div className="growth" aria-hidden="true">
          <span />
        </div>
        {beats.map((beat) => (
          <article className="beat" key={beat.id}>
            <img className="beat-bg" src={media(beat.image)} alt={tr(beat.imageAlt)} width={1280} height={864} />
            <div className="scrim" />
            <div className="beat-copy">
              <p className="eyebrow">{tr({ en: 'From soil to harvest', ar: 'من التربة إلى الحصاد' })}</p>
              <p className="beat-num">{beat.num}</p>
              <h2>{tr(beat.title)}</h2>
              <p>{tr(beat.body)}</p>
              <p className="illus">{tr({ en: 'Illustrative scene', ar: 'مشهد توضيحي' })}</p>
            </div>
            {beat.pack ? (
              <div className={beat.pack.frame === 'plate' ? 'beat-plate' : 'beat-frame'}>
                <img src={media(beat.pack.image)} alt={tr(beat.pack.alt)} width={beat.pack.width} height={beat.pack.height} />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
