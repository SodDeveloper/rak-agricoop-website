import type { MouseEvent } from 'react'
import { name, primaryNav, ui, type ViewId } from '../content/site'
import { useLang } from '../lib/i18n'
import { pathFor, useSite } from '../lib/router'
import { BrandLockup } from './Lockup'
import { CloseIcon, MenuIcon, SearchIcon } from './Icons'

const languageLabel = { en: 'Language', ar: 'اللغة' }

function LangSwitch() {
  const { lang, setLang, tr } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={tr(languageLabel)}>
      <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        EN
      </button>
      <button type="button" lang="ar" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')}>
        العربية
      </button>
    </div>
  )
}

export function Header() {
  const { tr, lang } = useLang()
  const { route, navigate, menuOpen, setMenuOpen, searchOpen, setSearchOpen, embedded } = useSite()

  const go = (event: MouseEvent, view: ViewId, focus?: string) => {
    event.preventDefault()
    navigate(view, focus)
  }

  const itemHref = (view: ViewId, focus?: string) => pathFor({ view, focus }, lang, embedded)

  return (
    <header className="site-hdr">
      <a className="skip-link" href="#main">
        {tr(ui.skip)}
      </a>
      <a className="site-brand" href={itemHref('home')} onClick={(event) => go(event, 'home')}>
        <BrandLockup />
        <span className="sr-only">{tr(name.legal)}</span>
      </a>

      <nav className="site-nav" aria-label={tr(ui.navLabel)}>
        <ul>
          {primaryNav.map((item) => (
            <li key={item.id}>
              <a
                href={itemHref(item.id)}
                aria-current={!embedded && route.view === item.id ? 'page' : undefined}
                onClick={(event) => go(event, item.id)}
              >
                {tr(item.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="site-actions">
        <button
          type="button"
          className="search-launch"
          aria-expanded={searchOpen}
          aria-haspopup="dialog"
          onClick={() => {
            setMenuOpen(false)
            setSearchOpen(true)
          }}
        >
          <SearchIcon size={18} />
          <span>{tr(ui.search)}</span>
        </button>
        <LangSwitch />
        <button
          type="button"
          className="menu-launch"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          <span className="sr-only">{tr(menuOpen ? ui.close : ui.menu)}</span>
        </button>
      </div>

      {menuOpen ? (
        <div className="menu-panel" id="site-menu" data-lenis-prevent>
          <nav aria-label={tr(ui.navLabel)}>
            <ul>
              {primaryNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={itemHref(item.id)}
                    aria-current={!embedded && route.view === item.id ? 'page' : undefined}
                    onClick={(event) => go(event, item.id)}
                  >
                    {tr(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-tools">
            <button
              type="button"
              className="search-launch is-wide"
              onClick={() => {
                setMenuOpen(false)
                setSearchOpen(true)
              }}
            >
              <SearchIcon size={18} />
              <span>{tr(ui.openSearch)}</span>
            </button>
            <LangSwitch />
          </div>
        </div>
      ) : null}
    </header>
  )
}
