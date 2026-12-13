import { notFound, ui, WHATSAPP } from '../content/site'
import { BASE } from '../content/types'
import { LanguageProvider, useLang, withLang } from '../lib/i18n'
import { Footer } from '../components/Footer'
import { ArrowIcon, WhatsAppIcon } from '../components/Icons'
import { PageHeader } from './Privacy'

function NotFoundBody() {
  const { tr, lang } = useLang()
  return (
    <>
      <PageHeader />
      <main id="main" className="page is-404" data-tone="light">
        <p className="nf-code" aria-hidden="true">
          {notFound.code}
        </p>
        <h1 className="display-l">{tr(notFound.title)}</h1>
        <p className="lede">{tr(notFound.body)}</p>
        <div className="nf-actions">
          <a className="btn btn-solid" href={withLang(BASE, lang)}>
            <ArrowIcon className="is-back" />
            <span>{tr(notFound.home)}</span>
          </a>
          <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>{tr(ui.whatsapp)}</span>
          </a>
        </div>
      </main>
      <Footer home={false} />
    </>
  )
}

export function NotFound() {
  return (
    <LanguageProvider page="notFound">
      <NotFoundBody />
    </LanguageProvider>
  )
}
