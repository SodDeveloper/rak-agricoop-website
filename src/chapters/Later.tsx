import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import {
  EMAIL,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
  WHATSAPP_DISPLAY,
  categories,
  gallery,
  interests,
  media,
  services,
} from '../content/site'
import { useLang, useMotion } from '../context/providers'
import { gsap, ScrollTrigger } from '../lib/gsap'

export function Categories() {
  const root = useRef<HTMLElement>(null)
  const fan = useRef<HTMLDivElement>(null)
  const reduced = useMotion()
  const { lang, tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    const board = fan.current
    if (!section || !board) return
    const cards = Array.from(board.querySelectorAll<HTMLElement>('.cat-card'))
    const apply = (progress: number) => {
      const rtl = document.documentElement.dir === 'rtl'
      const mobile = window.innerWidth <= 768
      const cols = mobile ? 2 : 4
      const gap = 12
      const width = board.clientWidth
      const cardW1 = (width - gap * (cols - 1)) / cols
      const cardH1 = mobile ? 118 : 168
      const cardW0 = Math.min(width, 560)
      const cardH0 = 58
      cards.forEach((card, index) => {
        const col = index % cols
        const row = Math.floor(index / cols)
        const x1 = rtl ? width - (col + 1) * cardW1 - col * gap : col * (cardW1 + gap)
        const y1 = row * (cardH1 + gap)
        const x0 = rtl ? width - cardW0 : 0
        const y0 = index * (cardH0 + 8)
        const x = x0 + (x1 - x0) * progress
        const y = y0 + (y1 - y0) * progress
        const w = cardW0 + (cardW1 - cardW0) * progress
        const h = cardH0 + (cardH1 - cardH0) * progress
        card.style.transform = `translate(${x}px, ${y}px)`
        card.style.width = `${w}px`
        card.style.height = `${h}px`
        const image = card.querySelector('img')
        const blurb = card.querySelector('p')
        if (image) image.style.opacity = String(progress)
        if (blurb) blurb.style.opacity = String(Math.max(0, (progress - 0.4) / 0.6))
      })
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=145%',
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
      })
      apply(0)
    }, section)
    return () => ctx.revert()
  }, [reduced, lang])

  return (
    <section className="categories" id="categories" ref={root}>
      <div className="cat-stage">
        <header>
          <p className="eyebrow">{tr({ en: 'What we supply', ar: 'المنتجات' })}</p>
          <h2>{tr({ en: 'Eight shelves. One cooperative.', ar: 'ثمانية رفوف. جمعية واحدة.' })}</h2>
          <p>
            {tr({
              en: 'The photographs here are illustrative. The category names are the cooperative’s own range.',
              ar: 'الصور هنا توضيحية. أسماء الفئات من نطاق الجمعية.',
            })}
          </p>
        </header>
        <div className="fan" ref={fan}>
          {categories.map((item) => (
            <article className="cat-card" key={item.num}>
              <img src={media(item.image)} alt={tr(item.alt)} width={400} height={300} />
              <div>
                <span>{item.num}</span>
                <h3>{tr(item.title)}</h3>
                <p>{tr(item.body)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Herd() {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.to('.herd-bg img', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.float-a', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.float-b', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, section)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="herd" id="herd" ref={root}>
      <div className="herd-bg">
        <img src={media('livestock.webp')} alt={tr({ en: 'Illustrative sheep and cattle', ar: 'أغنام وأبقار، مشهد توضيحي' })} width={1152} height={864} />
      </div>
      <div className="herd-copy">
        <p className="eyebrow">{tr({ en: 'For the herd', ar: 'للقطيع' })}</p>
        <h2>{tr({ en: 'Feed beside the fertiliser.', ar: 'علف إلى جانب السماد.' })}</h2>
        <p>
          {tr({
            en: 'Green and dry fodder, concentrated feed grains, and rations for sheep, cattle and poultry.',
            ar: 'أعلاف خضراء وجافة، وحبوب علفية مركزة، وعلائق للأغنام والأبقار والدواجن.',
          })}
        </p>
        <ul>
          <li>{tr({ en: 'Sheep and ruminant feed, including Himlan pellet 25 kg', ar: 'أعلاف الأغنام والمجترات، ومنها علف الحملان بيليت 25 كغ' })}</li>
          <li>{tr({ en: 'Broiler and layer feed', ar: 'أعلاف الدجاج اللاحم والبياض' })}</li>
          <li>{tr({ en: 'Barley, crushed maize and mixed grains', ar: 'الشعير والذرة المجروشة والحبوب المخلوطة' })}</li>
        </ul>
        <p className="illus">{tr({ en: 'Illustrative scene', ar: 'مشهد توضيحي' })}</p>
      </div>
      <img className="float float-a" src={media('poultry.webp')} alt="" width={1152} height={864} />
      <img className="float float-b" src={media('grains.webp')} alt="" width={1024} height={1024} />
    </section>
  )
}

export function Services() {
  const { tr } = useLang()
  return (
    <section className="services" id="services">
      <div className="section-wrap">
        <p className="eyebrow">{tr({ en: 'Services', ar: 'الخدمات' })}</p>
        <h2>{tr({ en: 'Know-how beside every product.', ar: 'خبرة بجانب كل منتج.' })}</h2>
      </div>
      <div className="stack">
        {services.map((service, index) => (
          <article className="stack-card" key={service.num} style={{ top: `calc(5.2rem + ${index} * 0.85rem)` }}>
            <span>{service.num}</span>
            <h3>{tr(service.title)}</h3>
            <p>{tr(service.body)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Farms() {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { tr } = useLang()
  const columns = [gallery.slice(0, 3), gallery.slice(3, 6), gallery.slice(6, 9)]

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.farm-col', section).forEach((col) => {
        const speed = Number(col.dataset.speed ?? 40)
        gsap.fromTo(
          col,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    }, section)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="farms" id="farms" ref={root}>
      <div className="section-wrap">
        <p className="eyebrow">{tr({ en: 'From the farms of Ras Al Khaimah', ar: 'من مزارع رأس الخيمة' })}</p>
        <h2>{tr({ en: 'A landscape still waiting for the cooperative’s own pictures.', ar: 'مشهد ينتظر صور الجمعية نفسها.' })}</h2>
        <p className="section-lead">
          {tr({
            en: 'These photographs are illustrative stand-ins, to be replaced with the cooperative’s own pictures.',
            ar: 'هذه الصور مشاهد توضيحية، وتُستبدل بصور الجمعية عند توفرها.',
          })}
        </p>
      </div>
      <div className="farm-cols">
        {columns.map((column, index) => (
          <div className="farm-col" data-speed={index === 1 ? 70 : 36} key={column[0]?.image ?? index}>
            {column.map((item) => (
              <figure key={item.image}>
                <img src={media(item.image)} alt={tr(item.alt)} width={item.width} height={item.height} loading="lazy" />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const { lang, tr } = useLang()
  const [href, setHref] = useState<string | null>(null)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const interest = String(data.get('interest') ?? '')
    const message = String(data.get('message') ?? '').trim()
    const text =
      lang === 'ar'
        ? `مرحباً جمعية رأس الخيمة التعاونية الزراعية\nالاسم: ${name}\nالهاتف: ${phone}\nالاهتمام: ${interest}\nالرسالة: ${message}`
        : `Hello AGRICOOP\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\nMessage: ${message}`
    const next = `${WHATSAPP}?text=${encodeURIComponent(text)}`
    setHref(next)
    window.open(next, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-hero">
        <h2>
          {tr({ en: 'Let’s grow the future together.', ar: 'لنزرع المستقبل معاً.' })}
        </h2>
        <div className="hero-actions">
          <a className="btn btn-green" href={WHATSAPP} target="_blank" rel="noreferrer">
            {tr({ en: 'WhatsApp us', ar: 'راسلنا على واتساب' })}
          </a>
          <a className="btn btn-ghost" href={MAP_URL} target="_blank" rel="noreferrer">
            {tr({ en: 'Visit the cooperative', ar: 'زيارة الجمعية' })}
          </a>
        </div>
      </div>
      <div className="contact-grid">
        <div>
          <p className="eyebrow">{tr({ en: 'Contact', ar: 'تواصل معنا' })}</p>
          <h3>{tr({ en: 'We’re here to help.', ar: 'نحن هنا للمساعدة.' })}</h3>
          <dl>
            <div>
              <dt>{tr({ en: 'Address', ar: 'العنوان' })}</dt>
              <dd>{tr({ en: 'E18, Al Digdaga, Ras Al Khaimah, UAE', ar: 'E18، الدقداقة، رأس الخيمة، الإمارات العربية المتحدة' })}</dd>
            </div>
            <div>
              <dt>{tr({ en: 'Phone', ar: 'الهاتف' })}</dt>
              <dd>
                <a href={`tel:${PHONE_TEL}`} dir="ltr">
                  {PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt>{tr({ en: 'WhatsApp / orders', ar: 'واتساب / الطلبات' })}</dt>
              <dd>
                <a href={WHATSAPP} dir="ltr" target="_blank" rel="noreferrer">
                  {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt>{tr({ en: 'Email', ar: 'البريد' })}</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>{tr({ en: 'Hours', ar: 'ساعات العمل' })}</dt>
              <dd>
                <span className="unconfirmed">{tr({ en: '[Opening hours to confirm]', ar: '[ساعات العمل بانتظار التأكيد]' })}</span>
              </dd>
            </div>
            <div>
              <dt>{tr({ en: 'Branch', ar: 'الفرع' })}</dt>
              <dd>
                {tr({
                  en: 'The branch on file is Al Digdaga. Further locations will be added when the cooperative publishes them.',
                  ar: 'الفرع المتوفر هو الدقداقة. تُضاف الفروع الأخرى عندما تنشرها الجمعية.',
                })}
              </dd>
            </div>
          </dl>
        </div>
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label htmlFor="enq-name">{tr({ en: 'Name', ar: 'الاسم' })}</label>
            <input id="enq-name" name="name" autoComplete="name" required />
          </div>
          <div className="form-row">
            <label htmlFor="enq-phone">{tr({ en: 'Phone', ar: 'الهاتف' })}</label>
            <input id="enq-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required dir="ltr" />
          </div>
          <div className="form-row">
            <label htmlFor="enq-interest">{tr({ en: 'Interested in', ar: 'الموضوع' })}</label>
            <select id="enq-interest" name="interest" defaultValue={interests[0].value}>
              {interests.map((item) => (
                <option key={item.value} value={item.value}>
                  {tr(item.label)}
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="enq-message">{tr({ en: 'Message', ar: 'الرسالة' })}</label>
            <textarea id="enq-message" name="message" rows={4} required />
          </div>
          <button className="btn btn-green" type="submit">
            {tr({ en: 'Send enquiry', ar: 'أرسل' })}
          </button>
          {href ? (
            <p className="form-note" role="status">
              {tr({
                en: 'WhatsApp is opening with your enquiry. This preview does not store the message.',
                ar: 'سيتم فتح واتساب مع استفسارك. هذه المعاينة لا تحفظ الرسالة.',
              })}{' '}
              <a href={href} target="_blank" rel="noreferrer">
                {tr({ en: 'Open WhatsApp', ar: 'افتح واتساب' })}
              </a>
            </p>
          ) : (
            <p className="form-note">
              {tr({
                en: 'The form opens WhatsApp. Nothing is sent to a server.',
                ar: 'النموذج يفتح واتساب. لا يُرسل شيء إلى خادم.',
              })}
            </p>
          )}
        </form>
      </div>
      <a className="map-card" href={MAP_URL} target="_blank" rel="noreferrer">
        <span className="map-pin" aria-hidden="true" />
        <strong>E18, Al Digdaga</strong>
        <span>Ras Al Khaimah, UAE</span>
        <em>{tr({ en: 'Map will be embedded here', ar: 'ستُضمَّن الخريطة هنا' })}</em>
      </a>
    </section>
  )
}
