import {
  address,
  chapters,
  EMAIL,
  footer,
  name,
  PHONE_DISPLAY,
  PHONE_TEL,
  social,
  WHATSAPP,
  ui,
  WHATSAPP_DISPLAY,
} from '../content/site'
import { BASE } from '../content/types'
import { useLang, withLang } from '../lib/i18n'
import { Ltr } from './Bits'
import { Emblem, jump } from './Header'
import { ArrowIcon, socialIcon } from './Icons'

export function Footer({ home = true }: { home?: boolean }) {
  const { tr, lang } = useLang()
  const homeHref = withLang(BASE, lang)

  return (
    <footer className="ftr" data-tone="dark">
      <div className="ftr-top">
        <div className="ftr-brand">
          <Emblem className="is-light" />
          <p className="ftr-tag">{tr(footer.tagline)}</p>
        </div>
        <div className="ftr-cols">
          <div>
            <h2 className="ftr-head">{tr(footer.explore)}</h2>
            <ul>
              {chapters.slice(1).map((item) => (
                <li key={item.id}>
                  {home ? (
                    <a href={`#${item.id}`} onClick={(e) => jump(e, item.id)}>
                      {tr(item.label)}
                    </a>
                  ) : (
                    <a href={`${homeHref}#${item.id}`}>{tr(item.label)}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="ftr-head">{tr(footer.reach)}</h2>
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
            <h2 className="ftr-head">{tr(footer.follow)}</h2>
            <ul className="ftr-social">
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

      <p className="ftr-word" aria-hidden="true">
        <span>{name.short.en}</span>
        <span lang="ar" dir="rtl">
          {name.short.ar}
        </span>
      </p>

      <div className="ftr-base">
        <p>{tr(footer.rights)}</p>
        <a href={withLang(`${BASE}privacy/`, lang)}>{tr(footer.privacy)}</a>
        <p>{tr(footer.preview)}</p>
        <p>{tr(footer.credit)}</p>
        {home ? (
          <a className="ftr-top-link" href="#land" onClick={(e) => jump(e, 'land')}>
            {tr(footer.top)}
            <ArrowIcon className="is-up" size={16} />
          </a>
        ) : null}
      </div>
      {lang === 'ar' ? <p className="ftr-draft">{footer.arDraft.ar}</p> : null}
    </footer>
  )
}
