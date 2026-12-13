import type { MouseEvent } from 'react'
import { Illus, PackImage, SceneImage } from '../components/Bits'
import { BrandLockup } from '../components/Lockup'
import { achievements, boardRoles, draftFlag, home, newsSlots, toConfirm } from '../content/ia'
import { products } from '../content/products'
import { cooperative, hero, name, type ViewId } from '../content/site'
import { useLang } from '../lib/i18n'
import { pathFor, useSite } from '../lib/router'

export function HomeView() {
  const { tr, lang } = useLang()
  const { navigate, embedded } = useSite()
  const go = (event: MouseEvent, view: ViewId, focus?: string) => {
    event.preventDefault()
    navigate(view, focus)
  }
  const href = (view: ViewId, focus?: string) => pathFor({ view, focus }, lang, embedded)

  return (
    <div className="view">
      <section className="hero">
        <div className="hero-copy">
          <BrandLockup variant="hero" />
          <p className="eyebrow">{tr(hero.eyebrow)}</p>
          <h1 className="display-l">
            <span className="line">{tr(hero.lineA)}</span>
            <span className="line accent">{tr(hero.lineB)}</span>
          </h1>
          <p className="lede">{tr(hero.lead)}</p>
          <p className="hero-side">{tr(hero.side)}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href={href('products')} onClick={(event) => go(event, 'products')}>
              {tr({ en: 'Browse products', ar: 'تصفح المنتجات' })}
            </a>
            <a className="btn btn-ghost" href={href('about')} onClick={(event) => go(event, 'about')}>
              {tr({ en: 'About the cooperative', ar: 'عن الجمعية' })}
            </a>
          </div>
        </div>
        <figure className="hero-frame">
          <SceneImage
            name="hero-palms"
            alt={tr(hero.alt)}
            width={1280}
            height={720}
            eager
            sizes="(max-width: 860px) 100vw, 46vw"
          />
          <Illus />
        </figure>
      </section>

      <section className="band band-white" id="history">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.historyEyebrow)}</p>
            <h2 className="display-m">{tr(home.historyTitle)}</h2>
          </header>
          <p className="lede">{tr(cooperative.mission)}</p>
          <p className="quiet">{tr(home.historyNote)}</p>
          <dl className="fact-row">
            {cooperative.facts.map((fact) => (
              <div key={fact.value.en}>
                <dt>{tr(fact.value)}</dt>
                <dd>{tr(fact.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band band-sage">
        <div className="band-inner split">
          <article id="vision">
            <p className="eyebrow">{tr(home.visionEyebrow)}</p>
            <h2>{tr(home.visionTitle)}</h2>
            <span className="draft-flag">{tr(draftFlag)}</span>
            <p className="lede">{tr(home.vision)}</p>
            <p className="quiet">{tr(home.visionNote)}</p>
          </article>
          <article id="mission">
            <p className="eyebrow">{tr(home.missionEyebrow)}</p>
            <h2>{tr(home.missionTitle)}</h2>
            <p className="lede">{tr(cooperative.mission)}</p>
            <ul className="pillar-list">
              {cooperative.pillars.map((pillar) => (
                <li key={pillar.title.en}>
                  <strong>{tr(pillar.title)}</strong>
                  <span>{tr(pillar.body)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="band band-ivory" id="board">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.boardEyebrow)}</p>
            <h2 className="display-m">{tr(home.boardTitle)}</h2>
            <p className="lede">{tr(home.boardLead)}</p>
          </header>
          <ul className="seat-grid">
            {boardRoles.map((role, index) => (
              <li className="seat" key={`${role.en}-${index}`}>
                <span className="seat-avatar" aria-hidden="true" />
                <p className="seat-role">{tr(role)}</p>
                <p className="seat-name">{tr(toConfirm)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-sand" id="chairman">
        <div className="band-inner quote-wrap">
          <p className="eyebrow">{tr(home.chairmanEyebrow)}</p>
          <h2 className="display-m">{tr(home.chairmanTitle)}</h2>
          <blockquote>
            <p>{tr(home.chairman)}</p>
            <footer>
              <span className="draft-flag">{tr(draftFlag)}</span>
              <cite>{tr(home.chairmanSign)}</cite>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="band band-white" id="partners">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.partnersEyebrow)}</p>
            <h2 className="display-m">{tr(home.partnersTitle)}</h2>
            <p className="lede">{tr(home.partnersLead)}</p>
          </header>
          <ul className="partner-grid">
            {['p1', 'p2', 'p3', 'p4'].map((id) => (
              <li key={id}>
                <span className="partner-mark" aria-hidden="true" />
                <strong>{tr(home.partnerSlot)}</strong>
                <span>{tr(toConfirm)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-sage" id="achievements">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.achieveEyebrow)}</p>
            <h2 className="display-m">{tr(home.achieveTitle)}</h2>
            <p className="lede">{tr(home.achieveLead)}</p>
          </header>
          <ul className="achieve-grid">
            {achievements.map((item) => (
              <li key={item.value.en}>
                <strong>{tr(item.value)}</strong>
                <span>{tr(item.label)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-ivory" id="news">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.newsEyebrow)}</p>
            <h2 className="display-m">{tr(home.newsTitle)}</h2>
            <p className="lede">{tr(home.newsLead)}</p>
          </header>
          <ul className="news-grid">
            {newsSlots.map((id, index) => (
              <li key={id} id={id}>
                <span className="draft-flag">{tr(toConfirm)}</span>
                <h3>
                  {tr(home.newsItemTitle)} {index + 1}
                </h3>
                <p>{tr(home.newsItemBody)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-sand" id="sustainability">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.sustainEyebrow)}</p>
            <h2 className="display-m">{tr(home.sustainTitle)}</h2>
          </header>
          <ul className="sustain-grid">
            {home.sustain.map((item) => (
              <li key={item.title.en}>
                <h3>{tr(item.title)}</h3>
                <p>{tr(item.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-white" id="shelf-tease">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.shelfEyebrow)}</p>
            <h2 className="display-m">{tr(home.shelfTitle)}</h2>
            <p className="lede">{tr(home.shelfLead)}</p>
          </header>
          <ul className="tease-row">
            {products.map((product) => (
              <li key={product.id}>
                <a href={href('products', product.id)} onClick={(event) => go(event, 'products', product.id)}>
                  <span className="tease-stage">
                    <PackImage product={product} size="sm" sizes="120px" />
                  </span>
                  <span>{tr(product.name)}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="quiet">{tr(name.legal)}</p>
        </div>
      </section>
    </div>
  )
}
