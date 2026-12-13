import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { groups, products, shelfFilters, shortName, type GroupId } from '../content/products'
import { shelf, ui, WHATSAPP } from '../content/site'
import { useLang } from '../lib/i18n'
import { useMotion, useScene } from '../lib/motion'
import { Flip, gsap, SplitText } from '../lib/gsap'
import { setState } from '../lib/store'
import { Grade, PackImage } from '../components/Bits'
import { themeVars } from '../components/Drawer'
import { PlusIcon, WhatsAppIcon } from '../components/Icons'

type Filter = 'all' | GroupId

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  card.style.setProperty('--tx', x.toFixed(3))
  card.style.setProperty('--ty', y.toFixed(3))
}

function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tx', '0')
  event.currentTarget.style.setProperty('--ty', '0')
}

export function Shelf() {
  const { tr, lang } = useLang()
  const motion = useMotion()
  const root = useRef<HTMLElement>(null)
  const grid = useRef<HTMLOListElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const flipState = useRef<Flip.FlipState | null>(null)
  const visible = products.filter((p) => filter === 'all' || p.group === filter)

  const choose = (next: Filter) => {
    if (next === filter) return
    if (motion && grid.current) {
      flipState.current = Flip.getState(grid.current.querySelectorAll('.card'), { props: 'opacity' })
    }
    setFilter(next)
  }

  useLayoutEffect(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    Flip.from(state, {
      duration: 0.75,
      ease: 'soft',
      absolute: true,
      scale: true,
      stagger: 0.025,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.88 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'soft' }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.88, duration: 0.4, ease: 'power2.in' }),
    })
  }, [filter])

  useScene(
    root,
    (el) => {
      const split = SplitText.create(el.querySelectorAll('.shelf-title .line'), { type: 'words', mask: 'words', wordsClass: 'w' })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.05,
        ease: 'soft',
        scrollTrigger: { trigger: el.querySelector('.shelf-title'), start: 'top 82%', once: true },
      })
      gsap.from(el.querySelectorAll('.card'), {
        y: 70,
        autoAlpha: 0,
        duration: 1.1,
        stagger: { each: 0.06, grid: 'auto', from: 'start' },
        ease: 'soft',
        scrollTrigger: { trigger: grid.current, start: 'top 82%', once: true },
      })
      return () => split.revert()
    },
    [lang],
  )

  return (
    <section id="shelf" className="shelf" data-tone="light" aria-labelledby="shelf-title" ref={root}>
      <header className="shelf-head">
        <div>
          <p className="eyebrow">{tr(shelf.eyebrow)}</p>
          <h2 id="shelf-title" className="shelf-title display-l">
            <span className="line">{tr(shelf.titleA)}</span> <span className="line accent">{tr(shelf.titleB)}</span>
          </h2>
        </div>
        <div className="shelf-controls">
          <div className="chips" role="group" aria-label={tr(shelf.filterLabel)}>
            {shelfFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={filter === item.id}
                onClick={() => choose(item.id)}
              >
                {tr(item.label)}
              </button>
            ))}
          </div>
          <p className="shelf-count" aria-live="polite">
            {tr(shelf.showing).replace('{n}', String(visible.length))}
          </p>
        </div>
      </header>

      <ol className="shelf-grid" ref={grid}>
        {products.map((product) => {
          const shown = filter === 'all' || product.group === filter
          return (
            <li
              key={product.id}
              className="card"
              data-flip-id={product.id}
              hidden={!shown}
              style={themeVars(product)}
              onPointerMove={tilt}
              onPointerLeave={untilt}
            >
              <div className="card-media">
                <span className="card-grade-bg" aria-hidden="true">
                  <bdi dir="ltr">{product.grade.match(/^\d+-\d+-\d+/)?.[0] ?? product.grade}</bdi>
                </span>
                <PackImage product={product} size="sm" sizes="(max-width: 820px) 40vw, 15vw" />
                <span className="card-shadow" aria-hidden="true" />
              </div>
              <div className="card-body">
                <p className="card-group">{tr(groups[product.group])}</p>
                <h3 className="card-name">
                  <button type="button" className="card-hit" onClick={() => setState({ drawer: product.id })}>
                    {shortName(product, lang)}
                  </button>
                </h3>
                <p className="card-grade">
                  <Grade value={product.grade} />
                </p>
                <p className="card-foot">
                  <span>{tr(product.pack)}</span>
                  <span className="card-cta" aria-hidden="true">
                    {tr(shelf.view)}
                    <PlusIcon size={14} />
                  </span>
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      <p className="shelf-note">
        <span>{tr(shelf.noPrices)}</span>
        <a className="btn btn-solid is-small" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={16} />
          <span>{tr(ui.whatsapp)}</span>
        </a>
      </p>
    </section>
  )
}
