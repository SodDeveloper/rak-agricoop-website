import { useRef } from 'react'
import { address, MAP_URL, name, services, WHATSAPP, WHATSAPP_DISPLAY } from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { Illus, Ltr, SceneImage } from '../components/Bits'
import { ArrowIcon, PinIcon, WhatsAppIcon } from '../components/Icons'

function waText(text: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export function Services() {
  const { tr, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const [advice, whatsapp, membership, visit] = services.items

  useScene(
    root,
    (el, mm) => {
      const split = SplitText.create(el.querySelectorAll('.svc-title .line'), { type: 'words', mask: 'words', wordsClass: 'w' })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.05,
        ease: 'soft',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
      mm.add('(min-width: 821px)', () => {
        const cards = Array.from(el.querySelectorAll<HTMLElement>('.svc-card'))
        cards.forEach((card, index) => {
          const next = cards[index + 1]
          if (!next) return
          gsap.fromTo(
            card.querySelector('.svc-inner'),
            { scale: 1, yPercent: 0, '--shade': 0 },
            {
              scale: 0.92,
              yPercent: -3,
              '--shade': 0.32,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
            },
          )
        })
      })
      gsap.from(el.querySelectorAll('.chat-bubble'), {
        y: 24,
        autoAlpha: 0,
        scale: 0.94,
        duration: 0.8,
        stagger: 0.45,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: el.querySelector('.chat'), start: 'top 70%', once: true },
      })
      return () => split.revert()
    },
    [lang],
  )

  return (
    <section id="services" className="svc" data-tone="light" aria-labelledby="services-title" ref={root}>
      <header className="svc-head">
        <p className="eyebrow">{tr(services.eyebrow)}</p>
        <h2 id="services-title" className="svc-title display-l">
          <span className="line">{tr(services.titleA)}</span> <span className="line accent">{tr(services.titleB)}</span>
        </h2>
      </header>

      <ol className="svc-stack">
        <li className="svc-card is-ivory" data-tone="light">
          <div className="svc-inner">
            <div className="svc-copy">
              <span className="svc-num">01</span>
              <h3>{tr(advice.title)}</h3>
              <p>{tr(advice.body)}</p>
              <a className="btn btn-solid" href={waText(tr(services.adviceMsg))} target="_blank" rel="noopener noreferrer">
                <span>{tr(advice.cta)}</span>
                <ArrowIcon />
              </a>
            </div>
            <figure className="svc-media">
              <SceneImage name="advisory" alt={tr(services.adviceAlt)} width={1152} height={864} sizes="(max-width: 820px) 90vw, 44vw" />
              <figcaption>
                <Illus />
              </figcaption>
            </figure>
          </div>
        </li>

        <li className="svc-card is-emerald" data-tone="dark">
          <div className="svc-inner">
            <div className="svc-copy">
              <span className="svc-num">02</span>
              <h3>{tr(whatsapp.title)}</h3>
              <p>{tr(whatsapp.body)}</p>
              <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>
                  {tr(whatsapp.cta)} · <Ltr>{WHATSAPP_DISPLAY}</Ltr>
                </span>
              </a>
            </div>
            <figure className="svc-media chat" aria-label={tr(services.chatNote)}>
              <div className="phone">
                <div className="phone-bar">
                  <span className="phone-avatar">
                    <WhatsAppIcon size={16} />
                  </span>
                  <span>{tr(name.short)}</span>
                </div>
                <div className="phone-body">
                  <p className="chat-bubble is-out">{tr(services.chatHello)}</p>
                  <p className="chat-bubble is-in">{tr(services.chatReply)}</p>
                </div>
              </div>
              <figcaption className="illus">{tr(services.chatNote)}</figcaption>
            </figure>
          </div>
        </li>

        <li className="svc-card is-wine" data-tone="dark">
          <div className="svc-inner">
            <div className="svc-copy">
              <span className="svc-num">03</span>
              <h3>{tr(membership.title)}</h3>
              <p>{tr(membership.body)}</p>
              <a className="btn btn-light" href={waText(tr(services.membershipMsg))} target="_blank" rel="noopener noreferrer">
                <span>{tr(membership.cta)}</span>
                <ArrowIcon />
              </a>
            </div>
            <div className="svc-media svc-type" aria-hidden="true">
              <span className="svc-year">2011</span>
              <span className="svc-rings">
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        </li>

        <li className="svc-card is-sand" data-tone="light">
          <div className="svc-inner">
            <div className="svc-copy">
              <span className="svc-num">04</span>
              <h3>{tr(visit.title)}</h3>
              <p>{tr(visit.body)}</p>
              <p className="svc-address">
                <PinIcon />
                <span>{tr(address)}</span>
              </p>
              <a className="btn btn-solid" href={MAP_URL} target="_blank" rel="noopener noreferrer">
                <span>{tr(visit.cta)}</span>
                <ArrowIcon />
              </a>
            </div>
            <figure className="svc-media">
              <SceneImage
                name="aerial"
                alt={tr(services.visitAlt)}
                width={1280}
                height={720}
                sizes="(max-width: 820px) 90vw, 44vw"
              />
              <figcaption>
                <Illus />
              </figcaption>
            </figure>
          </div>
        </li>
      </ol>
    </section>
  )
}
