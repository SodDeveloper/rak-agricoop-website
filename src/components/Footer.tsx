import type { MouseEvent } from 'react'
import {
  address,
  EMAIL,
  footer,
  PHONE_DISPLAY,
  PHONE_TEL,
  primaryNav,
  social,
  ui,
  WHATSAPP,
  WHATSAPP_DISPLAY,
  type ViewId,
} from '../content/site'
import { BASE } from '../content/types'
import { useLang, withLang } from '../lib/i18n'
import { pathFor, useSite } from '../lib/router'
import { Ltr } from './Bits'
import { ArrowIcon, socialIcon } from './Icons'
import { BrandLockup } from './Lockup'

export function Footer() {
  const { tr, lang } = useLang()
  const { navigate, embedded } = useSite()

  const go = (event: MouseEvent, view: ViewId) => {
    event.preventDefault()
    navigate(view)
  }

  return (
    <footer className="site-ftr">
      <div className="site-ftr-top">
        <div className="site-ftr-brand">
          <BrandLockup variant="footer" />
          <p>{tr(footer.tagline)}</p>
        </div>
        <div className="site-ftr-cols">
          <div>
            <h2>{tr(footer.explore)}</h2>
            <ul>
              {primaryNav.map((item) => (
                <li key={item.id}>
                  <a href={pathFor({ view: item.id }, lang, embedded)} onClick={(event) => go(event, item.id)}>
                    {tr(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{tr(footer.reach)}</h2>
            <ul>
              <li>{tr(address)}</li>
              <li>
                <a href={`tel:${PHONE_TEL}`}>
                  <Ltr>{PHONE_DISPLAY}</Ltr>
                </a>
              </li>
              <li>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  {tr(ui.whatsapp)} <Ltr>{WHATSAPP_DISPLAY}</Ltr>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>{tr(footer.follow)}</h2>
            <ul className="site-ftr-social">
              {social.map((item) => {
                const Icon = socialIcon[item.id]
                return (
                  <li key={item.id}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="site-ftr-base">
        <p>{tr(footer.rights)}</p>
        <a href={withLang(`${BASE}privacy/`, lang)}>{tr(footer.privacy)}</a>
        <p>{tr(footer.preview)}</p>
        <p>{tr(footer.credit)}</p>
        {embedded ? null : (
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              navigate('home')
            }}
          >
            {tr(footer.top)}
            <ArrowIcon className="is-up" size={16} />
          </a>
        )}
      </div>
      {lang === 'ar' ? <p className="site-ftr-draft">{footer.arDraft.ar}</p> : null}
    </footer>
  )
}
