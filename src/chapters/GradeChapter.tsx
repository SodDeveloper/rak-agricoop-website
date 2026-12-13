import { useRef, type CSSProperties } from 'react'
import { productById } from '../content/products'
import { grade } from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, ScrollTrigger, SplitText } from '../lib/gsap'
import { Chem, Illus, Ltr, PackImage, SceneImage } from '../components/Bits'

const SEGMENTS = [
  { key: 'n', symbol: 'N', kg: 5 },
  { key: 'p', symbol: 'P₂O₅', kg: 5 },
  { key: 'k', symbol: 'K₂O', kg: 5 },
]

export function GradeChapter() {
  const { tr, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const alpha = productById('alpha')!

  useScene(
    root,
    (el) => {
      const spec = el.querySelector<HTMLElement>('.spec')!
      const split = SplitText.create(el.querySelectorAll('.grade-title .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.05,
        ease: 'soft',
        scrollTrigger: { trigger: el.querySelector('.grade-title'), start: 'top 82%', once: true },
      })
      gsap.from(el.querySelectorAll('.spec-seg, .spec-dash'), {
        yPercent: 60,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.07,
        ease: 'soft',
        scrollTrigger: { trigger: spec, start: 'top 85%', once: true },
      })

      el.querySelectorAll<HTMLElement>('.grade-row').forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 64%',
          end: 'bottom 36%',
          onToggle: (self) => {
            row.classList.toggle('is-on', self.isActive)
            if (self.isActive) spec.dataset.active = String(index)
            else if (spec.dataset.active === String(index)) delete spec.dataset.active
          },
        })
        gsap.from(row.querySelector('.row-fill'), {
          scaleX: 0,
          duration: 1.2,
          ease: 'soft',
          scrollTrigger: { trigger: row, start: 'top 80%', once: true },
        })
      })

      const bag = el.querySelector<HTMLElement>('.bag')!
      gsap.from(bag.querySelectorAll('.bag-seg'), {
        scaleY: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: bag, start: 'top 78%', once: true },
      })
      bag.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count)
        const counter = { v: 0 }
        gsap.to(counter, {
          v: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: bag, start: 'top 78%', once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.v))
          },
        })
      })
      gsap.fromTo(
        el.querySelector('.grade-photo img'),
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: el.querySelector('.grade-photo'), start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )

      return () => split.revert()
    },
    [lang],
  )

  return (
    <section id="grade" className="grade" data-tone="light" aria-labelledby="grade-title" ref={root}>
      <div className="grade-inner">
        <div className="grade-specimen">
          <p className="eyebrow">{tr(grade.eyebrow)}</p>
          <p className="spec" dir="ltr">
            <span className="spec-seg tone-n" data-i="0">
              20
            </span>
            <span className="spec-dash">-</span>
            <span className="spec-seg tone-p" data-i="1">
              20
            </span>
            <span className="spec-dash">-</span>
            <span className="spec-seg tone-k" data-i="2">
              20
            </span>
            <span className="spec-seg tone-te" data-i="3">
              +TE
            </span>
          </p>
          <ul className="spec-keys" aria-hidden="true">
            {grade.rows.map((row) => (
              <li key={row.symbol} className={`tone-${row.tone}`}>
                <bdi dir="ltr">
                  <Chem text={row.symbol} />
                </bdi>
              </li>
            ))}
          </ul>
          <figure className="grade-photo">
            <SceneImage name="fertilizer" alt={tr(grade.alt)} width={1024} height={1024} sizes="(max-width: 820px) 90vw, 36vw" />
            <figcaption>
              <Illus />
            </figcaption>
          </figure>
        </div>

        <div className="grade-text">
          <h2 id="grade-title" className="grade-title display-l">
            <span className="line">{tr(grade.titleA)}</span>
            <span className="line accent">{tr(grade.titleB)}</span>
          </h2>
          <p className="lede">{tr(grade.body)}</p>

          <ol className="grade-rows">
            {grade.rows.map((row, index) => (
              <li key={row.symbol} className={`grade-row tone-${row.tone}`}>
                <span className="row-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="row-symbol">
                  <bdi dir="ltr">
                    <Chem text={row.symbol} />
                  </bdi>
                </span>
                <span className="row-text">
                  <strong>{tr(row.name)}</strong>
                  <span>{tr(row.role)}</span>
                </span>
                <span className="row-bar" aria-hidden="true">
                  <span className="row-fill" style={{ '--v': index === 3 ? 0.18 : 0.62 } as CSSProperties} />
                </span>
              </li>
            ))}
          </ol>

          <div className="worked">
            <p className="eyebrow">{tr(grade.exampleLabel)}</p>
            <div className="worked-grid">
              <div className="bag" role="img" aria-label={tr(grade.exampleSum)}>
                <span className="bag-total">{tr(grade.bagTotal)}</span>
                <div className="bag-body">
                  <span className="bag-seg bag-rest" style={{ flexGrow: 10 }}>
                    <span>
                      {tr(grade.rest)} · <Ltr>10</Ltr> {tr(grade.kg)}
                    </span>
                  </span>
                  {[...SEGMENTS].reverse().map((seg) => (
                    <span key={seg.key} className={`bag-seg tone-${seg.key}`} style={{ flexGrow: seg.kg }}>
                      <span>
                        <bdi dir="ltr">
                          <Chem text={seg.symbol} />
                        </bdi>{' '}
                        ·{' '}
                        <Ltr>
                          <span data-count={seg.kg}>{seg.kg}</span>
                        </Ltr>{' '}
                        {tr(grade.kg)}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="worked-copy">
                <p className="worked-sum">
                  <Chem text={tr(grade.exampleSum)} />
                </p>
                <div className="liquid">
                  <span className="liquid-pack">
                    <PackImage product={alpha} size="xs" decorative />
                  </span>
                  <p>{tr(grade.liquidNote)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
