import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Footer, Header, SkipLink } from '../components/Chrome'
import { privacySections } from '../content/site'
import { useLang } from '../context/providers'

export function Privacy() {
  const { tr } = useLang()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="privacy">
        <div className="privacy-inner">
          <p className="draft-banner">{tr({ en: 'Draft for approval', ar: 'مسودة بانتظار الاعتماد' })}</p>
          <p className="eyebrow">{tr({ en: 'Privacy Policy', ar: 'سياسة الخصوصية' })}</p>
          <h1>{tr({ en: 'How this preview handles information.', ar: 'كيف تتعامل هذه المعاينة مع المعلومات.' })}</h1>
          {privacySections.map((section) => (
            <section key={section.title.en}>
              <h2>{tr(section.title)}</h2>
              <p>{tr(section.body)}</p>
            </section>
          ))}
          <p>
            <Link to="/">{tr({ en: 'Back to the story', ar: 'العودة إلى القصة' })}</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
