import { MapPin } from '../components/MapPin'
import { about, boardMembers, home, numbers } from '../content/ia'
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
        <h2>{tr(home.aboutTitle)}</h2>
        {home.aboutBody.map((paragraph) => (
          <p key={paragraph.en}>{tr(paragraph)}</p>
        ))}
      </section>

      <section className="band band-sage">
        <div className="band-inner split">
          <article id="vision">
            <h2>{tr(home.visionHeading)}</h2>
            <p className="lede">{tr(home.visionOfficial)}</p>
          </article>
          <article id="mission">
            <h2>{tr(home.missionHeading)}</h2>
            <p className="lede">{tr(home.missionOfficial)}</p>
          </article>
        </div>
      </section>

      <section className="numbers band band-white" id="numbers">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.numbersEyebrow)}</p>
            <h2 className="display-m">{tr(home.numbersTitle)}</h2>
            <p className="lede">{tr(home.numbersLead)}</p>
          </header>
          <ul className="stat-grid">
            {numbers.map((item) => (
              <li className="stat-card" key={item.value}>
                <strong className="stat-value" dir="ltr">
                  {item.value}
                </strong>
                <span className="stat-label">{tr(item.label)}</span>
              </li>
            ))}
          </ul>
        </div>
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
        <ol className="board-list">
          {boardMembers.map((member) => (
            <li className="board-member" key={member.name.en}>
              <span className="board-name">{tr(member.name)}</span>
              <span className="board-role">{tr(member.role)}</span>
            </li>
          ))}
        </ol>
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
