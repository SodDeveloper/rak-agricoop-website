import { MapPin } from '../components/MapPin'
import { about, boardRoles, toConfirm } from '../content/ia'
import { address, contact, cooperative, services } from '../content/site'
import { useLang } from '../lib/i18n'

export function AboutView() {
  const { tr } = useLang()
  const membership = services.items.find((item) => item.id === 'membership')

  return (
    <div className="view">
      <header className="view-intro">
        <p className="eyebrow">{tr(about.eyebrow)}</p>
        <h1 className="display-m">{tr(about.title)}</h1>
        <p className="lede">{tr(about.lead)}</p>
      </header>

      <section className="prose-block" id="about-story">
        <p>{tr(cooperative.mission)}</p>
        <dl className="fact-row">
          {cooperative.facts.map((fact) => (
            <div key={fact.value.en}>
              <dt>{tr(fact.value)}</dt>
              <dd>{tr(fact.label)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about-pillars" aria-labelledby="pillars-title">
        <h2 id="pillars-title">{tr({ en: 'What the cooperative carries', ar: 'ما تحمله الجمعية' })}</h2>
        <ul className="pillar-list is-cards">
          {cooperative.pillars.map((pillar) => (
            <li key={pillar.title.en}>
              <strong>{tr(pillar.title)}</strong>
              <span>{tr(pillar.body)}</span>
            </li>
          ))}
        </ul>
      </section>

      {membership ? (
        <section id="membership" className="draft-card">
          <h2>{tr(about.membershipTitle)}</h2>
          <p>{tr(membership.body)}</p>
        </section>
      ) : null}

      <section id="about-board" aria-labelledby="about-board-title">
        <h2 id="about-board-title">{tr(about.governance)}</h2>
        <p className="lede">{tr(about.governanceLead)}</p>
        <ul className="seat-grid">
          {boardRoles.map((role, index) => (
            <li className="seat" key={`${role.en}-${index}`}>
              <span className="seat-avatar" aria-hidden="true" />
              <p className="seat-role">{tr(role)}</p>
              <p className="seat-name">{tr(toConfirm)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about-visit" className="visit-grid" aria-labelledby="visit-title">
        <div>
          <h2 id="visit-title">{tr(about.visit)}</h2>
          <p>{tr(address)}</p>
          <p>
            <span>{tr(contact.hoursLabel)}: </span>
            {tr(contact.hours)}
          </p>
        </div>
        <MapPin />
      </section>
    </div>
  )
}
