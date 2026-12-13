import { caseStudies, draftFlag, impactRows, projectCards, projectUi, sampleFigure } from '../content/ia'
import { useLang } from '../lib/i18n'

export function ProjectsView() {
  const { tr } = useLang()
  const government = projectCards.filter((item) => item.group === 'government')
  const privateProjects = projectCards.filter((item) => item.group === 'private')

  return (
    <div className="view">
      <header className="view-intro">
        <p className="eyebrow">{tr(projectUi.eyebrow)}</p>
        <h1 className="display-m">{tr(projectUi.title)}</h1>
        <p className="lede">{tr(projectUi.lead)}</p>
        <span className="draft-flag">{tr(draftFlag)}</span>
      </header>

      <div className="project-split">
        <section id="government" aria-labelledby="gov-title">
          <h2 id="gov-title">{tr(projectUi.government)}</h2>
          {government.map((item) => (
            <article key={item.id} id={item.id} className="draft-card">
              <span className="draft-flag">{tr(draftFlag)}</span>
              <h3>{tr(item.title)}</h3>
              <p>{tr(item.body)}</p>
            </article>
          ))}
        </section>
        <section id="private" aria-labelledby="private-title">
          <h2 id="private-title">{tr(projectUi.private)}</h2>
          {privateProjects.map((item) => (
            <article key={item.id} id={item.id} className="draft-card">
              <span className="draft-flag">{tr(draftFlag)}</span>
              <h3>{tr(item.title)}</h3>
              <p>{tr(item.body)}</p>
            </article>
          ))}
        </section>
      </div>

      <section className="band-tight" id="cases" aria-labelledby="cases-title">
        <h2 id="cases-title">{tr(projectUi.cases)}</h2>
        <ul className="case-grid">
          {caseStudies.map((item) => (
            <li key={item.id} id={item.id}>
              <article className="draft-card">
                <span className="draft-flag">{tr(draftFlag)}</span>
                <h3>{tr(item.title)}</h3>
                <p>{tr(item.body)}</p>
                <p className="sample-figure">
                  <strong>{tr(sampleFigure)}</strong>
                  <span>{tr(item.indicator)}</span>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="band-tight" id="impact" aria-labelledby="impact-title">
        <h2 id="impact-title">{tr(projectUi.impact)}</h2>
        <p className="lede">{tr(projectUi.impactLead)}</p>
        <ul className="impact-grid">
          {impactRows.map((item) => (
            <li key={item.id} id={item.id}>
              <p className="sample-figure">
                <strong>{tr(sampleFigure)}</strong>
                <span>{tr(item.label)}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
