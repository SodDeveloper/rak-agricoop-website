import { useLayoutEffect, useRef } from 'react'
import { facts, mission } from '../content/site'
import { useLang, useMotion } from '../context/providers'
import { gsap } from '../lib/gsap'

function Words({ text }: { text: string }) {
  const parts = text.split(' ')
  return (
    <>
      {parts.map((word, index) => (
        <span className="word" key={`${word}-${index}`}>
          {word}
          {index < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}

export function Cooperative() {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { lang, tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const build = (pin: boolean) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: pin ? '+=140%' : '+=70%',
            pin,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        tl.to('.word', { opacity: 1, stagger: 0.018, ease: 'none' }, 0)
        tl.fromTo('.fact', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, ease: 'none' }, 0.45)
        tl.fromTo('.coop-rule', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0.1)
      }
      mm.add('(min-width: 769px)', () => build(true))
      mm.add('(max-width: 768px)', () => build(false))
    }, section)
    return () => ctx.revert()
  }, [reduced, lang])

  return (
    <section className="coop" id="cooperative" ref={root}>
      <div className="coop-stage">
        <p className="eyebrow">{tr({ en: 'About the cooperative', ar: 'من نحن' })}</p>
        <hr className="coop-rule" />
        <p className="statement">
          <Words text={tr(mission)} />
        </p>
        <div className="facts">
          {facts.map((fact) => (
            <article className="fact" key={fact.title.en}>
              <h2>{tr(fact.title)}</h2>
              <p>{tr(fact.body)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
