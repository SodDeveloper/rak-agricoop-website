import { name, privacy, ui } from '../content/site'
import { BASE } from '../content/types'
import { LanguageProvider, useLang, withLang } from '../lib/i18n'
import { Isolated } from '../components/Bits'
import { Emblem, LangToggle } from '../components/Header'
import { Footer } from '../components/Footer'
import { ArrowIcon } from '../components/Icons'

export function PageHeader() {
  const { tr, lang } = useLang()
  return (
    <header className="page-hdr" data-tone="light">
      <a className="skip-link" href="#main">
        {tr(ui.skip)}
      </a>
      <a className="hdr-brand" href={withLang(BASE, lang)}>
        <Emblem />
        <span className="hdr-word">
          <strong>{tr(name.short)}</strong>
          <small>{tr(name.full)}</small>
        </span>
      </a>
      <LangToggle />
    </header>
  )
}

function PrivacyBody() {
  const { tr, lang } = useLang()
  return (
    <>
      <PageHeader />
      <main id="main" className="page" data-tone="light">
        <div className="page-head">
          <p className="eyebrow">{tr(privacy.eyebrow)}</p>
          <h1 className="display-l">{tr(privacy.title)}</h1>
          <p className="page-updated">{tr(privacy.updated)}</p>
        </div>
        <div className="page-body">
          {privacy.sections.map((section, index) => (
            <section key={section.title.en} className="page-section">
              <span className="page-num">{String(index + 1).padStart(2, '0')}</span>
              <h2>{tr(section.title)}</h2>
              <p>
                <Isolated text={tr(section.body)} />
              </p>
            </section>
          ))}
        </div>
        <a className="btn btn-solid" href={withLang(BASE, lang)}>
          <ArrowIcon className="is-back" />
          <span>{tr(privacy.back)}</span>
        </a>
      </main>
      <Footer home={false} />
    </>
  )
}

export function Privacy() {
  return (
    <LanguageProvider page="privacy">
      <PrivacyBody />
    </LanguageProvider>
  )
}
