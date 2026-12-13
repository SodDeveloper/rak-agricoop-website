import { useRef, useState, type FormEvent } from 'react'
import { products } from '../content/products'
import {
  address,
  contact,
  EMAIL,
  interests,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
  WHATSAPP_DISPLAY,
} from '../content/site'
import { useLang } from '../lib/i18n'
import { useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { Ltr } from '../components/Bits'
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons'

type Status = { kind: 'idle' } | { kind: 'error'; missing: string[] } | { kind: 'sent'; url: string }

export function Contact() {
  const { tr, lang } = useLang()
  const root = useRef<HTMLElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  useScene(
    root,
    (el) => {
      const split = SplitText.create(el.querySelectorAll('.contact-title .line'), { type: 'words', mask: 'words', wordsClass: 'w' })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.2,
        stagger: 0.06,
        ease: 'soft',
        scrollTrigger: { trigger: el, start: 'top 72%', once: true },
      })
      gsap.from(el.querySelectorAll('.contact-item, .contact-map, .contact-form'), {
        y: 50,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: 'soft',
        scrollTrigger: { trigger: el.querySelector('.contact-grid'), start: 'top 80%', once: true },
      })
      gsap.from(el.querySelector('.map-pin'), {
        y: -40,
        autoAlpha: 0,
        duration: 1,
        ease: 'bounce.out',
        scrollTrigger: { trigger: el.querySelector('.contact-map'), start: 'top 75%', once: true },
      })
      return () => split.revert()
    },
    [lang],
  )

  const invalid = (field: string) => (status.kind === 'error' && status.missing.includes(field) ? true : undefined)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const nameValue = value('name')
    const message = value('message')
    const missing = [!nameValue && 'name', !message && 'message'].filter(Boolean) as string[]
    if (missing.length) {
      setStatus({ kind: 'error', missing })
      form.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus()
      return
    }
    const interest = interests.find((item) => item.value === value('interest'))
    const product = products.find((item) => item.id === value('product'))
    const lines =
      lang === 'ar'
        ? [
            'مرحباً أجريكوب،',
            `الاسم: ${nameValue}`,
            value('phone') ? `الهاتف: ${value('phone')}` : '',
            interest ? `أرغب في: ${interest.label.ar}` : '',
            product ? `العبوة: ${product.name.ar} (${product.grade})` : '',
            `الرسالة: ${message}`,
          ]
        : [
            'Hello AGRICOOP,',
            `Name: ${nameValue}`,
            value('phone') ? `Phone: ${value('phone')}` : '',
            interest ? `Interested in: ${interest.label.en}` : '',
            product ? `Pack: ${product.name.en} (${product.grade})` : '',
            `Message: ${message}`,
          ]
    const url = `${WHATSAPP}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus({ kind: 'sent', url })
  }

  return (
    <section id="contact" className="contact" data-tone="dark" aria-labelledby="contact-title" ref={root}>
      <header className="contact-head">
        <p className="eyebrow">{tr(contact.eyebrow)}</p>
        <h2 id="contact-title" className="contact-title display-xl">
          <span className="line">{tr(contact.titleA)}</span>
          <span className="line accent">{tr(contact.titleB)}</span>
        </h2>
      </header>

      <div className="contact-grid">
        <div className="contact-details">
          <ul className="contact-list">
            <li className="contact-item">
              <PinIcon />
              <span className="contact-label">{tr(contact.addressLabel)}</span>
              <span className="contact-value">{tr(address)}</span>
            </li>
            <li className="contact-item">
              <PhoneIcon />
              <span className="contact-label">{tr(contact.phoneLabel)}</span>
              <a className="contact-value" href={`tel:${PHONE_TEL}`}>
                <Ltr>{PHONE_DISPLAY}</Ltr>
              </a>
            </li>
            <li className="contact-item">
              <WhatsAppIcon />
              <span className="contact-label">{tr(contact.whatsappLabel)}</span>
              <a className="contact-value" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <Ltr>{WHATSAPP_DISPLAY}</Ltr>
              </a>
            </li>
            <li className="contact-item">
              <MailIcon />
              <span className="contact-label">{tr(contact.emailLabel)}</span>
              <a className="contact-value" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li className="contact-item">
              <ClockIcon />
              <span className="contact-label">{tr(contact.hoursLabel)}</span>
              <span className="contact-value is-placeholder">{tr(contact.hours)}</span>
            </li>
          </ul>

          <figure className="contact-map">
            <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
              <rect width="480" height="300" fill="#0F2C1E" />
              <path d="M0 230 C 90 210 150 250 240 228 S 400 196 480 214 L480 300 L0 300 Z" fill="#12382A" />
              <path d="M300 0 C 330 70 300 120 360 170 S 420 260 470 300" stroke="#1E4A36" strokeWidth="22" fill="none" />
              <path d="M0 120 L480 150" stroke="#C4B18B" strokeOpacity="0.35" strokeWidth="3" />
              <path d="M120 0 L170 300" stroke="#C4B18B" strokeOpacity="0.22" strokeWidth="2" />
              <path d="M0 60 C 120 80 220 40 480 90" stroke="#C4B18B" strokeOpacity="0.16" strokeWidth="1.5" fill="none" />
              <g fill="#1F5A3A">
                <circle cx="210" cy="190" r="16" />
                <circle cx="236" cy="176" r="12" />
                <circle cx="190" cy="168" r="10" />
                <circle cx="262" cy="196" r="14" />
              </g>
            </svg>
            <span className="map-pin" aria-hidden="true">
              <PinIcon size={26} />
            </span>
            <span className="map-label" aria-hidden="true">
              <Ltr>E18</Ltr> · {tr(contact.mapPlace)}
            </span>
            <figcaption>
              <span>{tr(contact.mapNote)}</span>
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                {tr(contact.openMap)} <ArrowIcon size={14} />
              </a>
            </figcaption>
          </figure>
        </div>

        <form className="contact-form" ref={form} onSubmit={submit} noValidate>
          <h3 className="form-title">{tr(contact.formTitle)}</h3>
          <div className="field">
            <label htmlFor="f-name">{tr(contact.formName)}</label>
            <input
              id="f-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              dir="auto"
              aria-invalid={invalid('name')}
            />
          </div>
          <div className="field">
            <label htmlFor="f-phone">{tr(contact.formPhone)}</label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="f-interest">{tr(contact.formInterest)}</label>
              <select id="f-interest" name="interest" defaultValue={interests[0].value}>
                {interests.map((item) => (
                  <option key={item.value} value={item.value}>
                    {tr(item.label)}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-product">{tr(contact.formProduct)}</label>
              <select id="f-product" name="product" defaultValue="">
                <option value="">{tr(contact.formProductNone)}</option>
                {products.map((item) => (
                  <option key={item.id} value={item.id}>
                    {`${tr(item.name)} · ${item.grade}`}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-message">{tr(contact.formMessage)}</label>
            <textarea id="f-message" name="message" rows={4} required dir="auto" aria-invalid={invalid('message')} />
          </div>
          <button type="submit" className="btn btn-solid is-wide">
            <WhatsAppIcon />
            <span>{tr(contact.formSend)}</span>
          </button>
          <p className="form-note">{tr(contact.formNote)}</p>
          <div className="form-status" aria-live="polite">
            {status.kind === 'error' ? (
              <p className="is-error" role="alert">
                {tr(contact.formRequired)}
              </p>
            ) : null}
            {status.kind === 'sent' ? (
              <p className="is-sent">
                {tr(contact.formDone)}{' '}
                <a href={status.url} target="_blank" rel="noopener noreferrer">
                  {tr(contact.formFallback)}
                </a>
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  )
}
