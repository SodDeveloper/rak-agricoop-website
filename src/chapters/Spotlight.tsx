import { useRef, useState, type CSSProperties } from 'react'
import { groups, products, productWhatsApp, shortName, type Product } from '../content/products'
import { spotlight } from '../content/site'
import { useLang } from '../lib/i18n'
import { MOBILE, useMediaQuery } from '../lib/media'
import { useMotion, useScene } from '../lib/motion'
import { gsap, SplitText } from '../lib/gsap'
import { registerAnchor, scrollToY } from '../lib/scroll'
import { setState } from '../lib/store'
import { BadgeList, Grade, Ltr, NpkBars, PackImage } from '../components/Bits'
import { Makes, themeVars } from '../components/Drawer'
import { PlusIcon, WhatsAppIcon } from '../components/Icons'

const SAPRO = ['sapro-1', 'sapro-5', 'sapro-20']
const LINEUP_SCALE: Record<string, number> = { 'sapro-1': 0.64, 'sapro-5': 0.8, 'sapro-20': 1 }
const NPK_MAX = 60

function giantText(product: Product) {
  const match = product.grade.match(/^\d+-\d+-\d+/)
  return match ? match[0] : product.grade
}

function Giant({ product, style }: { product: Product; style?: CSSProperties }) {
  const text = giantText(product)
  return (
    <span className="spot-giant" data-chars={text.length} style={style} aria-hidden="true">
      <bdi dir="ltr">{text}</bdi>
    </span>
  )
}

function Lineup({ active }: { active?: string }) {
  const { tr } = useLang()
  return (
    <div className="lineup" aria-label={tr(spotlight.lineup)}>
      <p className="lineup-label">{tr(spotlight.lineup)}</p>
      <ul>
        {SAPRO.map((id) => {
          const product = products.find((p) => p.id === id)!
          return (
            <li key={id} data-on={active === id ? '' : undefined} style={{ '--s': LINEUP_SCALE[id] } as CSSProperties}>
              <PackImage product={product} size="xs" decorative />
              <span>
                <Ltr>{product.grade}</Ltr>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Info({ product, index }: { product: Product; index: number }) {
  const { tr, lang } = useLang()
  return (
    <>
      <p className="spot-meta">
        <span className="spot-index">
          <Ltr>{`${String(index + 1).padStart(2, '0')} / ${products.length}`}</Ltr>
        </span>
        <span className="spot-group">{tr(groups[product.group])}</span>
      </p>
      <p className="spot-brand">
        <span className="r">{product.brand}</span>
      </p>
      <h3 className="spot-name">
        <span className="r">{shortName(product, lang)}</span>
      </h3>
      <p className="spot-grade">
        <span className="r">
          <Grade value={product.grade} />
        </span>
      </p>
      <dl className="spot-specs r-fade">
        <div>
          <dt>{tr(spotlight.form)}</dt>
          <dd>{tr(product.form)}</dd>
        </div>
        <div>
          <dt>{tr(spotlight.pack)}</dt>
          <dd>{tr(product.pack)}</dd>
        </div>
      </dl>
      <div className="spot-printed r-fade">
        <p className="spot-printed-label">{tr(spotlight.printed)}</p>
        <ul>
          {product.printed.slice(0, 3).map((line) => (
            <li key={line.en}>{tr(line)}</li>
          ))}
        </ul>
      </div>
      <BadgeList product={product} className="r-fade" />
      <div className="spot-actions r-fade">
        <a className="btn btn-solid" href={productWhatsApp(product, lang)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          <span className="label-long">{tr(spotlight.enquire)}</span>
          <span className="label-short">{tr(spotlight.enquireShort)}</span>
        </a>
        <button type="button" className="btn btn-ghost" onClick={() => setState({ drawer: product.id })}>
          <span>{tr(spotlight.specs)}</span>
          <PlusIcon size={16} />
        </button>
      </div>
    </>
  )
}

function Head() {
  const { tr } = useLang()
  return (
    <header className="spot-head">
      <p className="eyebrow">{tr(spotlight.eyebrow)}</p>
      <h2 id="products-title" className="spot-title display-l">
        <span className="line">{tr(spotlight.titleA)}</span> <span className="line accent">{tr(spotlight.titleB)}</span>
      </h2>
      <p className="lede">{tr(spotlight.intro)}</p>
    </header>
  )
}

function StaticSpotlight() {
  return (
    <section id="products" className="spot is-static-list" aria-labelledby="products-title">
      <Head />
      <ol className="spot-list">
        {products.map((product, index) => (
          <li
            key={product.id}
            id={`product-${product.id}`}
            className="spot-panel"
            style={themeVars(product)}
            data-tone={product.theme.tone}
          >
            <div className="spot-panel-media">
              <Giant product={product} />
              <PackImage product={product} sizes="(max-width: 820px) 60vw, 28vw" />
            </div>
            <div className="spot-panel-info spot-info">
              <Info product={product} index={index} />
            </div>
            <div className="spot-panel-data">
              {product.npk ? <NpkBars npk={product.npk} extras={product.extras} /> : <Makes product={product} />}
              {SAPRO.includes(product.id) ? <Lineup active={product.id} /> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function PinnedSpotlight() {
  const { tr, lang } = useLang()
  const mobile = useMediaQuery(MOBILE)
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const seek = useRef<(index: number) => void>(() => {})
  const current = products[active]

  useScene(
    root,
    (el) => {
      const stage = el.querySelector<HTMLElement>('.spot-stage')!
      const bgs = Array.from(el.querySelectorAll<HTMLElement>('.spot-bg'))
      const packs = Array.from(el.querySelectorAll<HTMLElement>('.spot-pack'))
      const infos = Array.from(el.querySelectorAll<HTMLElement>('.spot-info'))
      const giants = Array.from(el.querySelectorAll<HTMLElement>('.spot-giant'))
      const fills = Array.from(el.querySelectorAll<HTMLElement>('.spot-readout .npk-fill'))
      const values = Array.from(el.querySelectorAll<HTMLElement>('.spot-readout .npk-value'))
      const npkBox = el.querySelector<HTMLElement>('.spot-readout .npk')!
      const makesBoxes = Array.from(el.querySelectorAll<HTMLElement>('.spot-makes'))
      const lineup = el.querySelector<HTMLElement>('.spot-readout .lineup')!
      const rtl = document.documentElement.dir === 'rtl'
      const n = products.length

      const headSplit = SplitText.create(el.querySelectorAll('.spot-title .line'), { type: 'words', mask: 'words', wordsClass: 'w' })
      gsap.from(headSplit.words, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.05,
        ease: 'soft',
        scrollTrigger: { trigger: el.querySelector('.spot-head'), start: 'top 80%', once: true },
      })

      const giantSplits = giants.map((g) => SplitText.create(g.querySelector('bdi'), { type: 'chars', mask: 'chars' }))
      const infoParts = infos.map((info) => Array.from(info.querySelectorAll<HTMLElement>('.r')))
      const infoFades = infos.map((info) => Array.from(info.querySelectorAll<HTMLElement>('.r-fade, .spot-meta')))

      gsap.set(bgs.slice(1), { autoAlpha: 0 })
      gsap.set(packs.slice(1), { autoAlpha: 0, yPercent: 30, scale: 0.9, rotate: rtl ? -4 : 4 })
      gsap.set(infos.slice(1), { autoAlpha: 0 })
      infoParts.slice(1).forEach((parts) => gsap.set(parts, { yPercent: 110 }))
      infoFades.slice(1).forEach((parts) => gsap.set(parts, { autoAlpha: 0, y: 20 }))
      giantSplits.slice(1).forEach((split) => gsap.set(split.chars, { yPercent: 105 }))
      gsap.set(makesBoxes, { autoAlpha: 0 })
      gsap.set(lineup, { autoAlpha: 0 })

      const npkAt = (i: number) => products[i].npk ?? [0, 0, 0]
      const readout = { n: npkAt(0)[0], p: npkAt(0)[1], k: npkAt(0)[2] }
      const paint = () => {
        const vals = [readout.n, readout.p, readout.k]
        fills.forEach((fill, i) => fill.style.setProperty('--v', String(vals[i] / NPK_MAX)))
        values.forEach((node, i) => {
          node.textContent = String(Math.round(vals[i]))
        })
      }
      paint()

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${window.innerHeight * (n - 1) * (mobile ? 0.75 : 0.85)}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const t = self.progress * tl.duration()
            const index = Math.min(n - 1, Math.max(0, Math.round(t - 0.1)))
            setActive((prev) => (prev === index ? prev : index))
          },
        },
      })

      for (let i = 1; i < n; i++) {
        const at = i - 0.68
        const d = 0.36
        const out = i - 1
        tl.to(bgs[i], { autoAlpha: 1, duration: d }, at)
          .to(packs[out], { autoAlpha: 0, yPercent: -26, scale: 0.88, rotate: rtl ? 5 : -5, duration: d * 0.8, ease: 'power2.in' }, at)
          .to(packs[i], { autoAlpha: 1, yPercent: 0, scale: 1, rotate: 0, duration: d, ease: 'power3.out' }, at + d * 0.35)
          .to(giantSplits[out].chars, { yPercent: -105, duration: d * 0.6, stagger: 0.02, ease: 'power2.in' }, at)
          .to(giantSplits[i].chars, { yPercent: 0, duration: d * 0.7, stagger: 0.025, ease: 'power3.out' }, at + d * 0.4)
          .to(infoParts[out], { yPercent: -110, duration: d * 0.5, stagger: 0.02, ease: 'power2.in' }, at)
          .to(infoFades[out], { autoAlpha: 0, y: -16, duration: d * 0.4, ease: 'power1.in' }, at)
          .set(infos[out], { autoAlpha: 0 }, at + d * 0.5)
          .set(infos[i], { autoAlpha: 1 }, at + d * 0.5)
          .to(infoParts[i], { yPercent: 0, duration: d * 0.6, stagger: 0.03, ease: 'power3.out' }, at + d * 0.5)
          .to(infoFades[i], { autoAlpha: 1, y: 0, duration: d * 0.5, stagger: 0.03, ease: 'power2.out' }, at + d * 0.6)
          .to(readout, { n: npkAt(i)[0], p: npkAt(i)[1], k: npkAt(i)[2], duration: d, ease: 'power2.inOut', onUpdate: paint }, at + d * 0.3)
        const hasNpk = Boolean(products[i].npk)
        const hadNpk = Boolean(products[out].npk)
        if (hasNpk !== hadNpk) tl.to(npkBox, { autoAlpha: hasNpk ? 1 : 0, duration: d * 0.5 }, at + d * 0.3)
        const sapIn = SAPRO.indexOf(products[i].id)
        const sapOut = SAPRO.indexOf(products[out].id)
        if (sapOut >= 0) tl.to(makesBoxes[sapOut], { autoAlpha: 0, y: -10, duration: d * 0.4 }, at)
        if (sapIn >= 0) tl.fromTo(makesBoxes[sapIn], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: d * 0.5 }, at + d * 0.5)
        if ((sapIn >= 0) !== (sapOut >= 0)) tl.to(lineup, { autoAlpha: sapIn >= 0 ? 1 : 0, duration: d * 0.5 }, at + d * 0.4)
      }
      tl.to({}, { duration: 0.45 })

      const st = tl.scrollTrigger!
      const timeOf = (index: number) => st.start + ((index + 0.02) / tl.duration()) * (st.end - st.start)
      seek.current = (index: number) => scrollToY(timeOf(index))
      const offs = products.map((product, index) => registerAnchor(`product-${product.id}`, () => timeOf(index)))

      gsap.to(el.querySelectorAll('.spot-glow'), {
        scale: 1.08,
        opacity: 0.85,
        duration: 3.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      return () => {
        offs.forEach((off) => off())
        headSplit.revert()
        giantSplits.forEach((s) => s.revert())
      }
    },
    [lang, mobile],
  )

  return (
    <section id="products" className="spot" aria-labelledby="products-title" ref={root}>
      <Head />
      <div className="spot-stage" style={themeVars(current)} data-tone={current.theme.tone}>
        <div className="spot-bgs" aria-hidden="true">
          {products.map((product) => (
            <span key={product.id} className="spot-bg" style={themeVars(product)} />
          ))}
          <span className="spot-glow" />
          <span className="spot-floor" />
        </div>

        <div className="spot-giants" aria-hidden="true">
          {products.map((product) => (
            <Giant key={product.id} product={product} style={themeVars(product)} />
          ))}
        </div>

        <div className="spot-packs">
          {products.map((product, index) => (
            <figure key={product.id} className={`spot-pack kind-${product.packKind}`} data-index={index}>
              <PackImage
                product={product}
                sizes="(max-width: 820px) 48vw, 30vw"
                eager={index < 2}
                decorative={index !== active}
                style={{ maxHeight: product.size.h }}
              />
              <span className="spot-shadow" />
            </figure>
          ))}
        </div>

        <div className="spot-infos">
          {products.map((product, index) => (
            <div key={product.id} className="spot-info" aria-hidden={index !== active} style={themeVars(product)}>
              <Info product={product} index={index} />
            </div>
          ))}
        </div>

        <aside className="spot-readout" aria-hidden="true">
          <NpkBars npk={products[0].npk ?? [0, 0, 0]} />
          <p className="spot-extras">{current.extras ? <Ltr>{current.extras}</Ltr> : null}</p>
          <div className="spot-makes-wrap">
            {SAPRO.map((id) => (
              <div key={id} className="spot-makes">
                <Makes product={products.find((p) => p.id === id)!} />
              </div>
            ))}
          </div>
          <Lineup active={current.id} />
        </aside>

        <nav className="spot-thumbs" aria-label={tr(spotlight.eyebrow)}>
          <ol>
            {products.map((product, index) => (
              <li key={product.id}>
                <button
                  type="button"
                  aria-current={index === active ? 'true' : undefined}
                  aria-label={`${index + 1}. ${shortName(product, lang)} ${product.grade}`}
                  onClick={() => seek.current(index)}
                >
                  <PackImage product={product} size="xs" decorative />
                </button>
              </li>
            ))}
          </ol>
          <span className="spot-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${(active + 1) / products.length})` }} />
          </span>
        </nav>

        <p className="sr-only" aria-live="polite">
          {`${active + 1} / ${products.length}: ${shortName(current, lang)} ${current.grade}`}
        </p>
      </div>
    </section>
  )
}

export function Spotlight() {
  const motion = useMotion()
  return motion ? <PinnedSpotlight /> : <StaticSpotlight />
}
