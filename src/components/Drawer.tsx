import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { groups, productById, products, productWhatsApp, shortName, type Product } from '../content/products'
import { spotlight, ui } from '../content/site'
import { photo } from '../content/types'
import { useLang } from '../lib/i18n'
import { setScrollLock } from '../lib/scroll'
import { setState, useStore } from '../lib/store'
import { BadgeList, Grade, Ltr, NpkBars, PackImage } from './Bits'
import { ArrowIcon, CloseIcon, WhatsAppIcon } from './Icons'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function themeVars(product: Product): CSSProperties {
  return {
    '--p-bg': product.theme.bg,
    '--p-bg2': product.theme.bg2,
    '--p-ink': product.theme.ink,
    '--p-accent': product.theme.accent,
  } as CSSProperties
}

export function Makes({ product }: { product: Product }) {
  const { tr } = useLang()
  if (!product.makes || !product.litres) return null
  return (
    <div className="makes">
      <span className="makes-label">{tr(spotlight.makes)}</span>
      <span className="makes-value">
        <Ltr>{product.makes.toLocaleString('en-US')}</Ltr>
        <small>L</small>
      </span>
      <span className="makes-note">
        <Ltr>{`${product.litres} L → ${product.makes.toLocaleString('en-US')} L`}</Ltr>
      </span>
    </div>
  )
}

export function Drawer() {
  const { tr, lang } = useLang()
  const id = useStore((s) => s.drawer)
  const current = id ? productById(id) : undefined
  const [shown, setShown] = useState<Product | undefined>(current)
  const [view, setView] = useState<'studio' | 'photo'>('studio')
  const panel = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const open = Boolean(current)

  useEffect(() => {
    if (current) setShown(current)
    setView('studio')
  }, [current])

  useEffect(() => {
    setScrollLock('drawer', open)
    if (open) {
      if (!returnFocus.current) returnFocus.current = document.activeElement as HTMLElement | null
      const frame = requestAnimationFrame(() =>
        panel.current?.querySelector<HTMLElement>('.drawer-close')?.focus({ preventScroll: true }),
      )
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setState({ drawer: null })
          return
        }
        if (event.key !== 'Tab' || !panel.current) return
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
      window.addEventListener('keydown', onKey)
      return () => {
        cancelAnimationFrame(frame)
        window.removeEventListener('keydown', onKey)
      }
    }
    returnFocus.current?.focus?.({ preventScroll: true })
    returnFocus.current = null
  }, [open])

  useEffect(() => () => setScrollLock('drawer', false), [])

  const close = () => setState({ drawer: null })
  const index = shown ? products.indexOf(shown) : 0
  const go = (delta: number) => {
    const next = products[(index + delta + products.length) % products.length]
    setState({ drawer: next.id })
  }

  return (
    <div className="drawer" data-chrome data-open={open ? '' : undefined} inert={!open}>
      <div className="drawer-backdrop" onClick={close} aria-hidden="true" />
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        ref={panel}
        data-lenis-prevent
        style={shown ? themeVars(shown) : undefined}
      >
        {shown ? (
          <>
            <div className="drawer-media" data-tone={shown.theme.tone} key={`${shown.id}-${view}`}>
              <div className="drawer-top">
                <span className="drawer-count">
                  <Ltr>{`${String(index + 1).padStart(2, '0')} / ${products.length}`}</Ltr>
                </span>
                <button type="button" className="drawer-close" onClick={close} aria-label={tr(ui.close)}>
                  <CloseIcon size={20} />
                </button>
              </div>
              {view === 'photo' && shown.photo ? (
                <img
                  className="drawer-photo"
                  src={photo(shown.id, 'lg')}
                  srcSet={`${photo(shown.id, 'sm')} 640w, ${photo(shown.id, 'lg')} 1080w`}
                  sizes="(max-width: 820px) 90vw, 40vw"
                  width={1080}
                  height={1350}
                  alt={tr(shown.alt)}
                />
              ) : (
                <div className="drawer-pack">
                  <PackImage product={shown} sizes="(max-width: 820px) 60vw, 26vw" eager />
                  <span className="drawer-shadow" aria-hidden />
                </div>
              )}
              {shown.photo ? (
                <div className="drawer-toggle" role="group" aria-label={tr(spotlight.pack)}>
                  <button type="button" aria-pressed={view === 'studio'} onClick={() => setView('studio')}>
                    {tr(ui.studio)}
                  </button>
                  <button type="button" aria-pressed={view === 'photo'} onClick={() => setView('photo')}>
                    {tr(ui.asShot)}
                  </button>
                </div>
              ) : null}
            </div>

            <div className="drawer-body">
              <p className="eyebrow">{tr(groups[shown.group])}</p>
              <h2 id="drawer-title" className="drawer-title">
                {shortName(shown, lang)}
              </h2>
              <p className="drawer-grade">
                <Grade value={shown.grade} />
              </p>
              <p className="drawer-summary">{tr(shown.summary)}</p>

              {shown.npk ? <NpkBars npk={shown.npk} extras={shown.extras} /> : <Makes product={shown} />}

              <dl className="spec-list">
                <div>
                  <dt>{tr(spotlight.form)}</dt>
                  <dd>{tr(shown.form)}</dd>
                </div>
                <div>
                  <dt>{tr(spotlight.pack)}</dt>
                  <dd>{tr(shown.pack)}</dd>
                </div>
                {shown.origin ? (
                  <div>
                    <dt>{tr(spotlight.marks)}</dt>
                    <dd>{tr(shown.origin)}</dd>
                  </div>
                ) : null}
              </dl>

              <h3 className="drawer-sub">{tr(spotlight.printed)}</h3>
              <ul className="printed">
                {shown.printed.map((line) => (
                  <li key={line.en}>{tr(line)}</li>
                ))}
              </ul>

              <BadgeList product={shown} />

              <div className="drawer-actions">
                <a
                  className="btn btn-solid"
                  href={productWhatsApp(shown, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  <span>{tr(spotlight.enquire)}</span>
                </a>
                <div className="drawer-nav">
                  <button type="button" onClick={() => go(-1)} aria-label={tr(ui.previous)}>
                    <ArrowIcon className="is-back" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={tr(ui.next)}>
                    <ArrowIcon />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
