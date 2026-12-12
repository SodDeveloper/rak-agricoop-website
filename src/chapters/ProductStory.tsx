import { useLayoutEffect, useRef } from 'react'
import { media, productWa, products, type Product } from '../content/site'
import { useLang, useMotion } from '../context/providers'
import { Grade } from '../components/Grade'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { scrollToProduct } from '../lib/scroll'

function specRows(product: Product) {
  const rows: { label: { en: string; ar: string }; value: { en: string; ar: string } }[] = [
    { label: { en: 'Form', ar: 'الشكل' }, value: product.form },
    { label: { en: 'Pack', ar: 'العبوة' }, value: product.pack },
  ]
  if (product.yield) rows.push({ label: { en: 'On the label', ar: 'على الملصق' }, value: product.yield })
  if (product.origin) rows.push({ label: { en: 'Origin', ar: 'المنشأ' }, value: product.origin })
  if (product.care) rows.push({ label: { en: 'Care', ar: 'الحفظ' }, value: product.care })
  return rows
}

function paintStat(slide: HTMLElement, amount: number) {
  slide.querySelectorAll<HTMLElement>('[data-to]').forEach((node) => {
    const target = Number(node.dataset.to ?? '0')
    node.textContent = String(Math.round(target * amount))
  })
}

export function ProductStory({ onOpen }: { onOpen: (id: string) => void }) {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { lang, tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      const track = section.querySelector<HTMLElement>('.track')
      const slides = gsap.utils.toArray<HTMLElement>('.slide', section)
      const bar = section.querySelector<HTMLElement>('[data-bar]')
      if (!track || slides.length === 0) return

      const paintDesktop = (progress: number) => {
        const span = slides.length - 1
        slides.forEach((slide, index) => {
          const local = progress * span - index
          const amount = index === 0 ? 1 : gsap.utils.clamp(0, 1, (local + 1) / 0.28)
          paintStat(slide, amount)
          const pack = slide.querySelector('.pack, .lineup img.is-hero')
          if (pack) gsap.set(pack, { scale: 1 - Math.min(Math.abs(local), 1) * 0.06 })
        })
        if (bar) bar.style.transform = `scaleX(${progress})`
      }

      const paintMobile = (progress: number) => {
        const count = slides.length
        slides.forEach((slide, index) => {
          const start = index / count
          const end = (index + 1) / count
          let opacity = 0
          if (progress >= start && progress <= end) {
            opacity = 1
            const fade = (end - start) * 0.2
            if (index > 0 && progress < start + fade) opacity = (progress - start) / fade
            if (index < count - 1 && progress > end - fade) opacity = (end - progress) / fade
          }
          gsap.set(slide, { autoAlpha: opacity })
          const local = (progress - start) / Math.max(end - start, 0.0001)
          const amount = index === 0 ? 1 : gsap.utils.clamp(0, 1, (local - 0.04) / 0.2)
          paintStat(slide, amount)
        })
        if (bar) bar.style.transform = `scaleX(${progress})`
      }

      const mm = gsap.matchMedia()
      mm.add('(min-width: 769px)', () => {
        const applyWidths = () => {
          const width = section.clientWidth
          slides.forEach((slide) => {
            slide.style.width = `${width}px`
          })
        }
        applyWidths()
        const onRefresh = () => applyWidths()
        ScrollTrigger.addEventListener('refreshInit', onRefresh)
        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - section.clientWidth),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            id: 'product-story',
            trigger: section,
            start: 'top top',
            end: () => `+=${(slides.length - 1) * window.innerHeight * 0.7}`,
            pin: true,
            scrub: 0.65,
            snap: {
              snapTo: 1 / (slides.length - 1),
              directional: false,
              inertia: false,
              duration: { min: 0.12, max: 0.35 },
              delay: 0.08,
              ease: 'power1.out',
            },
            invalidateOnRefresh: true,
            onUpdate: (self) => paintDesktop(self.progress),
          },
        })
        paintDesktop(0)
        return () => {
          tween.kill()
          ScrollTrigger.removeEventListener('refreshInit', onRefresh)
        }
      })

      mm.add('(max-width: 768px)', () => {
        gsap.set(track, { x: 0, width: '100%' })
        gsap.set(slides, { position: 'absolute', inset: 0, width: '100%', height: '100%', autoAlpha: 0 })
        gsap.set(slides[0], { autoAlpha: 1 })
        const trigger = ScrollTrigger.create({
          id: 'product-story',
          trigger: section,
          start: 'top top',
          end: () => `+=${slides.length * window.innerHeight * 0.5}`,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => paintMobile(self.progress),
        })
        paintMobile(0)
        return () => trigger.kill()
      })
    }, section)
    return () => ctx.revert()
  }, [reduced, lang])

  const lineup = products.filter((item) => item.group === 'biostimulant')

  return (
    <section className="product-story" ref={root} aria-labelledby="product-story-title">
      <div className="product-stage">
        <div className="story-progress" aria-hidden="true">
          <span data-bar />
        </div>
        <h2 id="product-story-title" className="sr-only">
          {tr({ en: 'Ten packs, told in sequence', ar: 'عشر عبوات تُروى بالتتابع' })}
        </h2>
        <div className="track">
          {products.map((product, index) => (
            <article className={`slide theme-${product.theme}`} data-theme={product.theme} key={product.id}>
              <div className="slide-grid">
                <div className={`visual visual-${product.mode}`}>
                  {product.scene ? (
                    <img className="scene" src={media(product.scene)} alt="" width={1280} height={720} />
                  ) : null}
                  {product.mode === 'lineup' ? (
                    <div className="lineup">
                      {lineup.map((item) => (
                        <img
                          key={item.id}
                          className={item.id === product.id ? 'is-hero pack' : 'pack'}
                          src={media(item.image)}
                          alt={item.id === product.id ? tr(product.alt) : ''}
                          width={item.width}
                          height={item.height}
                        />
                      ))}
                    </div>
                  ) : (
                    <img
                      className={`pack pack-${product.mode}`}
                      src={media(product.image)}
                      alt={tr(product.alt)}
                      width={product.width}
                      height={product.height}
                    />
                  )}
                </div>
                <div className="copy">
                  <p className="kicker">
                    <span dir="ltr">{String(index + 1).padStart(2, '0')}</span>
                    <span>{tr(product.groupLabel)}</span>
                    <span dir="ltr">
                      {String(index + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                    </span>
                  </p>
                  <Grade product={product} />
                  <h3>{tr(product.name)}</h3>
                  <p className="meaning">{tr(product.summary)}</p>
                  <ul className="specs">
                    {specRows(product).map((row) => (
                      <li key={row.label.en}>
                        <span>{tr(row.label)}</span>
                        <b dir={row.value.en === row.value.ar ? 'ltr' : undefined}>{tr(row.value)}</b>
                      </li>
                    ))}
                  </ul>
                  <div className="badges">
                    {product.badges.map((badge) => (
                      <span key={badge}>{badge}</span>
                    ))}
                  </div>
                  <div className="copy-actions">
                    <a className="btn btn-green" href={productWa(product, lang)} target="_blank" rel="noreferrer">
                      {tr({ en: 'Enquire on WhatsApp', ar: 'استفسر عبر واتساب' })}
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={() => onOpen(product.id)}>
                      {tr({ en: 'Full details', ar: 'التفاصيل' })}
                    </button>
                  </div>
                  {product.related ? (
                    <button type="button" className="text-link" onClick={() => scrollToProduct(product.related!.id)}>
                      {tr(product.related.label)}
                    </button>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
