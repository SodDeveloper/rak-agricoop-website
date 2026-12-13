import type { MouseEvent } from 'react'
import { nav, name, ui, WHATSAPP, type ChapterId } from '../content/site'
import { asset } from '../content/types'
import { useLang } from '../lib/i18n'
import { scrollToAnchor } from '../lib/scroll'
import { setState, useStore } from '../lib/store'
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons'

const navFor: Record<ChapterId, ChapterId | null> = {
  land: null,
  cooperative: 'cooperative',
  soil: 'soil',
  grade: 'soil',
  products: 'products',
  shelf: 'products',
  farm: 'services',
  services: 'services',
  contact: 'contact',
}

export function jump(event: MouseEvent, id: string) {
  event.preventDefault()
  setState({ menu: false })
  scrollToAnchor(id)
}

export function Emblem({ className }: { className?: string }) {
  return (
    <span className={`emblem ${className ?? ''}`} aria-hidden>
      <img className="emblem-color" src={asset('brand/emblem-320.webp')} alt="" width={320} height={288} />
      <img className="emblem-light" src={asset('brand/emblem-light-320.webp')} alt="" width={320} height={288} />
    </span>
  )
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, tr } = useLang()
  const next = lang === 'en' ? 'ar' : 'en'
  return (
    <button
      type="button"
      className={`lang-toggle ${className ?? ''}`}
      onClick={() => setLang(next)}
      aria-label={tr(ui.langLabel)}
    >
      <span lang={next}>{tr(ui.langSwitch)}</span>
    </button>
  )
}

export function Header() {
  const { tr } = useLang()
  const tone = useStore((s) => s.tone)
  const scrolled = useStore((s) => s.scrolled)
  const chapter = useStore((s) => s.chapter)
  const menu = useStore((s) => s.menu)
  const active = navFor[chapter]

  return (
    <header className="hdr" data-chrome data-tone={menu ? 'dark' : tone} data-scrolled={scrolled ? '' : undefined}>
      <span className="hdr-veil" aria-hidden="true" />
      <a className="skip-link" href="#main">
        {tr(ui.skip)}
      </a>
      <a className="hdr-brand" href="#land" onClick={(e) => jump(e, 'land')}>
        <Emblem />
        <span className="hdr-word">
          <strong>{tr(name.short)}</strong>
          <small>{tr(name.full)}</small>
        </span>
      </a>

      <nav className="hdr-nav" aria-label={tr(ui.chapters)}>
        <ul>
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(e) => jump(e, item.id)}
              >
                {tr(item.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hdr-actions">
        <LangToggle />
        <a className="hdr-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={17} />
          <span>{tr(ui.whatsapp)}</span>
        </a>
        <button
          type="button"
          className="hdr-menu"
          aria-expanded={menu}
          aria-controls="menu"
          aria-label={tr(menu ? ui.close : ui.menu)}
          onClick={() => setState({ menu: !menu })}
        >
          {menu ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>
    </header>
  )
}
