import type { MouseEvent } from 'react'
import { Descent } from '../chapters/Descent'
import { GradeChapter } from '../chapters/GradeChapter'
import { HomeHero } from '../chapters/HomeHero'
import { RangeTrack } from '../chapters/RangeTrack'
import { Spotlight } from '../chapters/Spotlight'
import { PackImage } from '../components/Bits'
import { ArrowIcon } from '../components/Icons'
import { achievements, home, newsSlots, numbers, partners } from '../content/ia'
import { products } from '../content/products'
import { name, type ViewId } from '../content/site'
import { asset } from '../content/types'
import { useLang } from '../lib/i18n'
import { useMotion } from '../lib/motion'
import { pathFor, useSite } from '../lib/router'

export function HomeView() {
  const { tr, lang } = useLang()
  const { navigate, embedded } = useSite()
  const motion = useMotion()
  const go = (event: MouseEvent, view: ViewId, focus?: string) => {
    event.preventDefault()
    navigate(view, focus)
  }
  const href = (view: ViewId, focus?: string) => pathFor({ view, focus }, lang, embedded)

  return (
    <div className="view view-home">
      <HomeHero />

      <section className="numbers band band-white hist-more" id="numbers">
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

      <section className="band band-ivory" id="about-us">
        <div className="band-inner about-grid">
          <header className="section-head">
            <p className="eyebrow">{tr(home.aboutEyebrow)}</p>
            <h2 className="display-m">{tr(home.aboutTitle)}</h2>
            <div className="hero-actions">
              <a className="btn btn-ghost" href={href('about')} onClick={(event) => go(event, 'about')}>
                {tr(home.aboutMore)}
                <ArrowIcon size={18} />
              </a>
            </div>
          </header>
          <div className="about-copy">
            {home.aboutBody.map((paragraph) => (
              <p key={paragraph.en}>{tr(paragraph)}</p>
            ))}
          </div>
        </div>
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

      <section className="band band-sand" id="chairman">
        <div className="band-inner chairman">
          <figure className="chairman-photo">
            <img
              src={asset('media/chairman.jpg')}
              width={371}
              height={371}
              alt={tr(home.chairmanPhotoAlt)}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="chairman-copy">
            <header className="section-head">
              <p className="eyebrow">{tr(home.chairmanEyebrowNew)}</p>
              <h2 className="display-m">{tr(home.chairmanTitleNew)}</h2>
            </header>
            <blockquote>
              {home.chairmanBody.map((paragraph) => (
                <p key={paragraph.en}>{tr(paragraph)}</p>
              ))}
              <footer>
                <p className="chairman-name">{tr(home.chairmanName)}</p>
                <p>{tr(home.chairmanRole)}</p>
                <p>{tr(home.chairmanOrg)}</p>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="band band-white" id="partners">
        <div className="band-inner">
          <header className="section-head">
            <p className="eyebrow">{tr(home.partnersEyebrowNew)}</p>
            <h2 className="display-m">{tr(home.partnersTitleNew)}</h2>
            <p className="lede">{tr(home.partnersLeadNew)}</p>
          </header>
          <ul className="partner-grid">
            {partners.map((partner) => (
              <li key={partner.file}>
                <span className="partner-logo">
                  <img
                    src={asset(`media/partners/${partner.file}`)}
                    width={480}
                    height={240}
                    alt={tr(partner.name)}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="partner-name">{tr(partner.name)}</span>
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
            {newsSlots.map((id) => (
              <li key={id} id={id}>
                <span className="draft-flag">{tr(home.newsSoon)}</span>
                <h3>{tr(home.newsSoonTitle)}</h3>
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

      <Descent />
      <GradeChapter />

      {motion ? (
        <Spotlight />
      ) : (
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
      )}

      <RangeTrack />
    </div>
  )
}
