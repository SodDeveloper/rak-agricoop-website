import { privacy } from '../content/site'
import { BASE } from '../content/types'
import { Isolated } from '../components/Bits'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SearchDialog } from '../components/SearchDialog'
import { ArrowIcon } from '../components/Icons'
import { LanguageProvider, useLang, withLang } from '../lib/i18n'
import { SiteProvider } from '../lib/router'

function PrivacyBody() {
  const { tr, lang } = useLang()
  return (
    <>
      <Header />
      <main id="main" className="page">
        <div className="page-head">
          <p className="eyebrow">{tr(privacy.eyebrow)}</p>
          <h1 className="display-l">{tr(privacy.title)}</h1>
          <p className="page-updated">{tr(privacy.updated)}</p>
        </div>
        <div className="page-body">
          <p className="lede">{tr(privacy.intro)}</p>
          {privacy.sections.map((section, index) => (
            <section key={section.title.en} className="page-section">
              <span className="page-num">{String(index + 1).padStart(2, '0')}</span>
              <h2>{tr(section.title)}</h2>
              <p>
                <Isolated text={tr(section.body)} />
              </p>
            </section>
          ))}
          <p className="page-updated">{tr(privacy.place)}</p>
        </div>
        <a className="btn btn-solid" href={withLang(BASE, lang)}>
          <ArrowIcon className="is-back" />
          <span>{tr(privacy.back)}</span>
        </a>
      </main>
      <Footer />
      <SearchDialog />
    </>
  )
}

export function Privacy() {
  return (
    <LanguageProvider page="privacy">
      <SiteProvider embedded>
        <PrivacyBody />
      </SiteProvider>
    </LanguageProvider>
  )
}
