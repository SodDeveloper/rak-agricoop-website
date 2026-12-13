import { useEffect, useState } from 'react'
import { adviceNotes, draftFlag, faqs, guides, knowledgeUi, seasons, videos } from '../content/ia'
import { grade } from '../content/site'
import { Chem } from '../components/Bits'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/router'

export function KnowledgeView() {
  const { tr } = useLang()
  const { route, tick } = useSite()
  const month = new Date().getMonth()
  const [openFaq, setOpenFaq] = useState<string | null>(null)

  useEffect(() => {
    if (route.focus?.startsWith('faq-')) setOpenFaq(route.focus)
  }, [route.focus, tick])

  return (
    <div className="view">
      <header className="view-intro">
        <p className="eyebrow">{tr(knowledgeUi.eyebrow)}</p>
        <h1 className="display-m">{tr(knowledgeUi.title)}</h1>
        <p className="lede">{tr(knowledgeUi.lead)}</p>
        <span className="draft-flag">{tr(draftFlag)}</span>
      </header>

      <section id="calendar" aria-labelledby="calendar-title">
        <h2 id="calendar-title">{tr(knowledgeUi.calendar)}</h2>
        <ul className="season-grid">
          {seasons.map((season) => {
            const current = season.months.includes(month)
            return (
              <li key={season.id} id={season.id} className={current ? 'is-current' : undefined}>
                <article>
                  {current ? <span className="draft-flag">{tr(knowledgeUi.now)}</span> : null}
                  <h3>{tr(season.title)}</h3>
                  <p className="season-when">{tr(season.when)}</p>
                  <p>{tr(season.body)}</p>
                </article>
              </li>
            )
          })}
        </ul>
      </section>

      <section id="guides" aria-labelledby="guides-title">
        <h2 id="guides-title">{tr(knowledgeUi.guides)}</h2>
        <ul className="guide-grid">
          {guides.map((guide) => (
            <li key={guide.id} id={guide.id}>
              <article>
                <h3>{tr(guide.title)}</h3>
                <p>{tr(guide.body)}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="advice" aria-labelledby="advice-title">
        <h2 id="advice-title">{tr(knowledgeUi.advice)}</h2>
        <div className="advice-list">
          {adviceNotes.map((note) => (
            <article key={note.id} id={note.id}>
              <h3>{tr(note.title)}</h3>
              <p>{tr(note.body)}</p>
              {note.id === 'advice-grade' ? (
                <div className="grade-table">
                  <ul>
                    {grade.rows.map((row) => (
                      <li key={row.symbol} className={`tone-${row.tone}`}>
                        <strong dir="ltr">
                          <Chem text={row.symbol} />
                        </strong>
                        <span>{tr(row.name)}</span>
                        <small>{tr(row.role)}</small>
                      </li>
                    ))}
                  </ul>
                  <p>{tr(grade.exampleSum)}</p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section id="videos" aria-labelledby="videos-title">
        <h2 id="videos-title">{tr(knowledgeUi.videos)}</h2>
        <ul className="video-grid">
          {videos.map((video) => (
            <li key={video.id} id={video.id}>
              <article className="video-slot">
                <span className="video-play" aria-hidden="true">
                  ▶
                </span>
                <h3>{tr(video.title)}</h3>
                <p>{tr(knowledgeUi.videoPending)}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="faqs" aria-labelledby="faqs-title">
        <h2 id="faqs-title">{tr(knowledgeUi.faqs)}</h2>
        <div className="faq-list">
          {faqs.map((faq) => {
            const open = openFaq === faq.id
            return (
              <article key={faq.id} id={faq.id} className={open ? 'is-open' : undefined}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => setOpenFaq(open ? null : faq.id)}
                  >
                    {tr(faq.q)}
                    <span aria-hidden="true">{open ? '–' : '+'}</span>
                  </button>
                </h3>
                {open ? (
                  <div id={`${faq.id}-panel`}>
                    <p>{tr(faq.a)}</p>
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
