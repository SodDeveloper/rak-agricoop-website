import { useMemo, useRef, type CSSProperties, type MouseEvent } from 'react'
import { productById, shortName, type Product } from '../content/products'
import { beats, descent, type Beat } from '../content/site'
import { scene } from '../content/types'
import { useLang } from '../lib/i18n'
import { MOBILE, useMediaQuery } from '../lib/media'
import { useMotion, useScene } from '../lib/motion'
import { gsap, ScrollTrigger, SplitText } from '../lib/gsap'
import { pathFor, useSite } from '../lib/router'
import { headerHeight, scrollToAnchor } from '../lib/scroll'
import { Grade, Illus, NpkBars, PackImage, SceneImage } from '../components/Bits'
import { ArrowIcon } from '../components/Icons'
import {
  band,
  cracks,
  DEEP_END,
  GROUND,
  markers,
  PLANT_X,
  ridge,
  rocks,
  roots,
  scatter,
  SUB_END,
  TOP_END,
  VB_H,
  VB_W,
  viewBoxFor,
} from './soil/world'

const BEAT_WINDOWS: [number, number][] = [
  [0.1, 0.33],
  [0.35, 0.58],
  [0.6, 0.82],
]

const PARTICLE_COLORS = ['#3FAE4A', '#E39A1C', '#D9472F', '#8F7A45']
const BEAT_WEIGHTS = [
  [0.22, 0.08, 0.08, 0.62],
  [0.12, 0.66, 0.08, 0.14],
  [0.32, 0.26, 0.3, 0.12],
]

function makeSprite(color: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, color)
  grad.addColorStop(0.2, color)
  grad.addColorStop(0.45, `${color}55`)
  grad.addColorStop(1, `${color}00`)
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return c
}

function pickColor(weights: number[]) {
  let roll = Math.random()
  for (let i = 0; i < weights.length; i++) {
    roll -= weights[i]
    if (roll <= 0) return i
  }
  return 3
}

type Particle = {
  x: number
  y: number
  vy: number
  amp: number
  phase: number
  freq: number
  color: number
  size: number
  maxY: number
  falling: boolean
}

function spawn(p: Partial<Particle>, weights: number[], fromSky: boolean, anywhere = false): Particle {
  const falling = fromSky && Math.random() < 0.55
  return {
    x: PLANT_X + (Math.random() - 0.5) * 760,
    y: anywhere ? GROUND + Math.random() * (DEEP_END - GROUND) : falling ? GROUND - 60 - Math.random() * 260 : GROUND + 8 + Math.random() * 90,
    vy: 34 + Math.random() * 70,
    amp: 6 + Math.random() * 22,
    phase: Math.random() * Math.PI * 2,
    freq: 0.4 + Math.random() * 0.9,
    color: pickColor(weights),
    size: 0.7 + Math.random() * 1.1,
    maxY: TOP_END - 200 + Math.random() * (DEEP_END + 180 - TOP_END),
    falling,
    ...p,
  }
}

function World({ mobile }: { mobile: boolean }) {
  const vb = viewBoxFor(mobile)
  const geo = useMemo(
    () => ({
      crumbs: scatter(11, 170, GROUND + 30, TOP_END - 20, 3, 10),
      specks: scatter(12, 260, GROUND + 20, SUB_END, 0.8, 2),
      mottles: scatter(13, 26, TOP_END + 60, SUB_END - 80, 30, 80),
      pebbles: scatter(14, 70, TOP_END + 40, SUB_END - 30, 6, 22),
      gravel: scatter(15, 190, SUB_END + 30, DEEP_END - 20, 3, 11),
      sand: scatter(16, 260, SUB_END + 20, DEEP_END, 0.8, 1.8),
      rocks: rocks(17, 26, DEEP_END + 40, VB_H + 40),
      cracks: cracks(18, 16, DEEP_END + 20, VB_H),
      water: scatter(19, 46, DEEP_END + 60, VB_H - 40, 1.2, 3.2),
      blades: scatter(20, 160, GROUND - 6, GROUND + 2, 6, 22),
      burrows: [
        `M${PLANT_X - 520},${GROUND + 120} C${PLANT_X - 470},${GROUND + 260} ${PLANT_X - 610},${GROUND + 330} ${PLANT_X - 540},${GROUND + 520}`,
        `M${PLANT_X + 360},${GROUND + 210} C${PLANT_X + 430},${GROUND + 300} ${PLANT_X + 330},${GROUND + 430} ${PLANT_X + 410},${GROUND + 600}`,
      ],
    }),
    [],
  )

  return (
    <svg className="descent-strata" viewBox={vb.attr} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EEDF" />
          <stop offset="0.7" stopColor="#EEDDC0" />
          <stop offset="1" stopColor="#E6CDA6" />
        </linearGradient>
        <linearGradient id="topsoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C7A582" />
          <stop offset="1" stopColor="#BC9A77" />
        </linearGradient>
        <linearGradient id="subsoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D5BD9C" />
          <stop offset="1" stopColor="#DCC6A6" />
        </linearGradient>
        <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E5D5BB" />
          <stop offset="1" stopColor="#E9DCC6" />
        </linearGradient>
        <linearGradient id="bedrock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D6CEC2" />
          <stop offset="1" stopColor="#C8BEB0" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFBF0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFBF0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7AA43A" />
          <stop offset="1" stopColor="#4F7E2A" />
        </linearGradient>
      </defs>

      <rect x="-40" y="0" width={VB_W + 80} height={GROUND + 40} fill="url(#sky)" />
      <circle cx={PLANT_X - 520} cy="170" r="210" fill="url(#sun)" />
      <path d={ridge(3)} fill="#D9BE98" opacity="0.6" />
      <path d={ridge(7)} fill="#CBAA80" opacity="0.5" transform="translate(0 46)" />

      <image
        href={scene('hero-palm')}
        x={PLANT_X - 672}
        y={GROUND + 22 - 504}
        width="896"
        height="504"
        preserveAspectRatio="xMidYMid meet"
      />

      <path d={band(GROUND, 6, 1)} fill="url(#topsoil)" />
      {geo.burrows.map((d) => (
        <path key={d} d={d} fill="none" stroke="#8A6848" strokeWidth="9" strokeLinecap="round" opacity="0.22" />
      ))}
      {geo.crumbs.map((c, i) => (
        <ellipse
          key={`c${i}`}
          cx={c.x}
          cy={c.y}
          rx={c.rx}
          ry={c.ry}
          transform={`rotate(${c.rot} ${c.x} ${c.y})`}
          fill={c.tone > 0.5 ? '#A88360' : '#8E6B4C'}
          opacity={0.55}
        />
      ))}
      <path d={band(TOP_END, 26, 2)} fill="url(#subsoil)" />
      {geo.mottles.map((m, i) => (
        <ellipse key={`m${i}`} cx={m.x} cy={m.y} rx={m.rx} ry={m.ry} fill="#C0804C" opacity={0.1 + m.tone * 0.1} />
      ))}
      {geo.pebbles.map((p, i) => (
        <g key={`p${i}`} transform={`rotate(${p.rot} ${p.x} ${p.y})`}>
          <ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={p.tone > 0.5 ? '#B49C84' : '#A38A71'} opacity="0.85" />
          <ellipse cx={p.x - p.rx * 0.25} cy={p.y - p.ry * 0.35} rx={p.rx * 0.45} ry={p.ry * 0.28} fill="#FFF6E8" opacity="0.4" />
        </g>
      ))}
      {geo.specks.map((s, i) => (
        <circle key={`s${i}`} cx={s.x} cy={s.y} r={s.rx} fill="#FFF4DE" opacity={0.3 + s.tone * 0.3} />
      ))}
      <path d={band(SUB_END, 30, 4)} fill="url(#deep)" />
      {geo.gravel.map((g, i) => (
        <ellipse
          key={`g${i}`}
          cx={g.x}
          cy={g.y}
          rx={g.rx}
          ry={g.ry}
          transform={`rotate(${g.rot} ${g.x} ${g.y})`}
          fill={g.tone > 0.66 ? '#CDB89D' : g.tone > 0.33 ? '#BCA588' : '#A99175'}
        />
      ))}
      {geo.sand.map((s, i) => (
        <circle key={`d${i}`} cx={s.x} cy={s.y} r={s.rx} fill="#FFF7E6" opacity={0.35 + s.tone * 0.3} />
      ))}
      <path d={band(DEEP_END, 34, 5)} fill="url(#bedrock)" />
      {geo.rocks.map((r, i) => (
        <polygon key={`r${i}`} points={r.points} fill={r.tone > 0.5 ? '#BFB5A8' : '#B2A899'} stroke="#958B7E" strokeWidth="2" />
      ))}
      {geo.cracks.map((d, i) => (
        <path key={`k${i}`} d={d} fill="none" stroke="#8F8477" strokeWidth="2.4" opacity="0.55" />
      ))}
      {geo.water.map((w, i) => (
        <circle key={`w${i}`} cx={w.x} cy={w.y} r={w.rx} fill="#5E9FB2" opacity={0.25 + w.tone * 0.25} />
      ))}

      <path d={band(GROUND - 14, 4, 9).replace(/L[^Z]*Z$/, `L${VB_W + 40},${GROUND + 14} L-40,${GROUND + 14} Z`)} fill="url(#field)" />
      {geo.blades.map((b, i) => (
        <path
          key={`b${i}`}
          d={`M${b.x},${GROUND + 4} q${(b.tone - 0.5) * 8},${-b.rx * 0.6} ${(b.tone - 0.5) * 14},${-b.rx}`}
          stroke={b.tone > 0.5 ? '#9CC04E' : '#4F7E2A'}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <path d={`M-40,${GROUND - 3} L${VB_W + 40},${GROUND - 3}`} stroke="#2E3A2F" strokeWidth="5" opacity="0.7" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={`e${i}`} cx={i * 64 + 20} cy={GROUND - 3} r="4.5" fill="#3C463C" />
      ))}
    </svg>
  )
}

function RootsLayer({ mobile }: { mobile: boolean }) {
  const vb = viewBoxFor(mobile)
  const paths = useMemo(() => roots(), [])
  return (
    <svg className="descent-roots" viewBox={vb.attr} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <g className="roots-glow">
        {paths
          .filter((p) => p.kind === 'main')
          .map((p, i) => (
            <path
              key={`gl${i}`}
              className="root"
              d={p.d}
              strokeWidth={p.width * 4}
              data-top={Math.round(p.top)}
              data-bottom={Math.round(p.bottom)}
            />
          ))}
      </g>
      <g className="roots-lines">
        {paths.map((p, i) => (
          <path
            key={i}
            className={`root root-${p.kind}`}
            d={p.d}
            strokeWidth={p.width}
            data-top={Math.round(p.top)}
            data-bottom={Math.round(p.bottom)}
          />
        ))}
      </g>
      {(Object.keys(markers) as (keyof typeof markers)[]).map((key) => (
        <g className="markers" data-beat={key} key={key}>
          {markers[key].map((m, i) => (
            <g
              key={i}
              className={`marker tone-${m.tone}`}
              transform={`translate(${mobile ? PLANT_X + (m.x - PLANT_X) * 0.76 : m.x} ${m.y})`}
            >
              <circle className="marker-pulse" r="26" />
              <circle className="marker-ring" r="15" />
              <circle className="marker-dot" r="5.5" />
              <text className="marker-num" y="-26" textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

/** In the story the pack link glides to the spotlight further down; without it, it opens the pack on Products. */
function useProductLink(product: Product) {
  const { lang } = useLang()
  const { navigate, embedded } = useSite()
  return {
    href: pathFor({ view: 'products', focus: product.id }, lang, embedded),
    onClick: (event: MouseEvent) => {
      event.preventDefault()
      if (!scrollToAnchor(`product-${product.id}`)) navigate('products', product.id)
    },
  }
}

function BeatCard({ beat }: { beat: Beat }) {
  const { tr, lang } = useLang()
  const product = productById(beat.product.id)!
  const link = useProductLink(product)
  return (
    <article className="beat" data-beat={beat.id}>
      <p className="beat-kicker beat-fade">
        <span className="beat-num">{beat.num}</span>
        <span>{tr(beat.title)}</span>
      </p>
      <h3 className="beat-title">{tr(beat.headline)}</h3>
      <p className="beat-body beat-fade">{tr(beat.body)}</p>
      {beat.callouts.length ? (
        <ol className="callouts">
          {beat.callouts.map((c, i) => (
            <li key={c.title.en} className={`callout tone-${c.tone} beat-fade`}>
              <span className="callout-num" aria-hidden>
                {i + 1}
              </span>
              <span className="callout-text">
                <strong>{tr(c.title)}</strong>
                <span>{tr(c.body)}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      <a className="beat-product beat-fade" {...link}>
        <span className="beat-pack">
          <PackImage product={product} size="xs" decorative />
        </span>
        <span className="beat-product-text">
          <strong>
            {shortName(product, lang)} <Grade value={product.grade} />
          </strong>
          <span>{tr(beat.product.note)}</span>
          {beat.id === 'nutrition' && product.npk ? <NpkBars npk={product.npk} compact /> : null}
          <span className="beat-link">
            {tr(descent.seeProduct)} <ArrowIcon size={14} />
          </span>
        </span>
      </a>
    </article>
  )
}

export function Descent() {
  const { tr, lang } = useLang()
  const motion = useMotion()
  const mobile = useMediaQuery(MOBILE)
  const root = useRef<HTMLElement>(null)
  const vb = viewBoxFor(mobile)
  const harvest = beats[3]
  const palm = productById(harvest.product.id)!
  const palmLink = useProductLink(palm)
  const samples = beats.slice(0, 3).filter((b) => b.sample)

  useScene(
    root,
    (el) => {
      const stage = el.querySelector<HTMLElement>('.descent-stage')!
      const world = el.querySelector<HTMLElement>('.descent-world')!
      const canvas = el.querySelector<HTMLCanvasElement>('.descent-particles')!
      const hud = el.querySelector<HTMLElement>('.descent-hud')!
      const hudName = el.querySelector<HTMLElement>('.hud-name')!
      const harvestEl = el.querySelector<HTMLElement>('.descent-harvest')!
      const rtl = document.documentElement.dir === 'rtl'

      const travel = () => world.offsetHeight - stage.offsetHeight
      const splits = Array.from(el.querySelectorAll<HTMLElement>('.beat-title, .harvest-title')).map((node) =>
        SplitText.create(node, { type: 'words', mask: 'words', wordsClass: 'w' }),
      )
      const introSplit = SplitText.create(el.querySelectorAll('.descent-title .line'), {
        type: 'words',
        mask: 'words',
        wordsClass: 'w',
      })

      gsap.from(introSplit.words, {
        yPercent: 115,
        duration: 1.2,
        stagger: 0.06,
        ease: 'soft',
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      })
      gsap.from(el.querySelectorAll('.descent-intro .intro-fade'), {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'soft',
        scrollTrigger: { trigger: el, start: 'top 60%', once: true },
      })

      const rootPaths = Array.from(el.querySelectorAll<SVGPathElement>('.descent-roots .root'))
      gsap.set(rootPaths, { drawSVG: '0% 0%' })
      gsap.set(harvestEl, { clipPath: 'circle(0px at 64% 22%)', visibility: 'visible' })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: () => `top ${headerHeight()}px`,
          end: () => `+=${travel() / 0.8 + stage.offsetHeight * 0.4}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(world, { y: 0 }, { y: () => -travel(), duration: 0.8 }, 0.04)
        .to(el.querySelector('.descent-intro'), { y: -90, autoAlpha: 0, duration: 0.07, ease: 'power1.in' }, 0.03)
        .fromTo(hud, { '--depth': 0 }, { '--depth': 1, duration: 0.8 }, 0.04)
        .fromTo(hud, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, 0.05)

      // Roots grow with a drawing front held about two thirds down the screen.
      const timeAt = (fraction: number) => Math.min(0.84, Math.max(0.04, 0.04 + (0.8 * (fraction - 0.175)) / 0.75))
      rootPaths.forEach((path) => {
        const top = Number(path.dataset.top ?? GROUND) / VB_H
        const bottom = Number(path.dataset.bottom ?? GROUND) / VB_H
        const at = timeAt(top)
        tl.to(path, { drawSVG: '0% 100%', duration: Math.max(0.02, timeAt(bottom) - at) }, at)
      })

      const markerGroups = el.querySelectorAll<SVGGElement>('.markers')
      const beatCards = el.querySelectorAll<HTMLElement>('.beat')
      const sampleCards = el.querySelectorAll<HTMLElement>('.sample')
      BEAT_WINDOWS.forEach(([a, b], i) => {
        const card = beatCards[i]
        const split = splits[i]
        tl.fromTo(card, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: 'power2.out' }, a)
          .fromTo(split.words, { yPercent: 118 }, { yPercent: 0, duration: 0.05, stagger: 0.004, ease: 'power3.out' }, a)
          .fromTo(
            card.querySelectorAll('.beat-fade'),
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.04, stagger: 0.008, ease: 'power2.out' },
            a + 0.014,
          )
          .fromTo(markerGroups[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, a + 0.01)
        const fills = card.querySelectorAll('.npk-fill')
        if (fills.length) tl.from(fills, { scaleX: 0, duration: 0.06, stagger: 0.01, ease: 'power2.out' }, a + 0.03)
        tl.to(card, { autoAlpha: 0, y: -34, duration: 0.03, ease: 'power1.in' }, b - 0.03)
          .to(markerGroups[i], { autoAlpha: 0, duration: 0.03 }, b - 0.03)
        const sample = Array.from(sampleCards).find((s) => s.dataset.beat === beats[i].id)
        if (sample) {
          tl.fromTo(sample, { autoAlpha: 0, y: 80, rotate: rtl ? 3 : -3 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.05, ease: 'power2.out' }, a + 0.02)
            .to(sample, { y: -60, duration: b - a - 0.06 }, a + 0.07)
            .to(sample, { autoAlpha: 0, duration: 0.03 }, b - 0.03)
        }
      })

      // Harvest: an aperture opens from the deepest roots.
      const origin = () => {
        const rect = stage.getBoundingClientRect()
        const xRatio = (PLANT_X - vb.x) / vb.w
        const x = (rtl ? 1 - xRatio : xRatio) * rect.width
        const worldH = world.offsetHeight
        const y = (2900 / VB_H) * worldH - travel()
        return { x, y: Math.min(Math.max(y, rect.height * 0.15), rect.height * 0.85), r: Math.hypot(rect.width, rect.height) }
      }
      tl.fromTo(
        harvestEl,
        { clipPath: () => { const o = origin(); return `circle(0px at ${o.x}px ${o.y}px)` } },
        { clipPath: () => { const o = origin(); return `circle(${o.r}px at ${o.x}px ${o.y}px)` }, duration: 0.1, ease: 'power2.in' },
        0.84,
      )
        .fromTo(el.querySelector('.harvest-photo'), { scale: 1.3 }, { scale: 1, duration: 0.16, ease: 'power1.out' }, 0.84)
        .fromTo(splits[3].words, { yPercent: 118 }, { yPercent: 0, duration: 0.05, stagger: 0.004, ease: 'power3.out' }, 0.9)
        .fromTo(
          el.querySelectorAll('.harvest-fade'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.04, stagger: 0.01, ease: 'power2.out' },
          0.91,
        )
        .fromTo(
          el.querySelector('.harvest-pack'),
          { yPercent: 40, autoAlpha: 0, rotate: rtl ? 6 : -6 },
          { yPercent: 0, autoAlpha: 1, rotate: 0, duration: 0.07, ease: 'power3.out' },
          0.9,
        )
        .to({}, { duration: 0.05 })

      // Depth readout.
      const strata = descent.strata
      let lastName = ''
      tl.eventCallback('onUpdate', () => {
        const y = -Number(gsap.getProperty(world, 'y'))
        const worldH = world.offsetHeight || 1
        const centre = ((y + stage.offsetHeight * 0.5) / worldH) * VB_H
        let current = strata[0]
        for (const item of strata) if (centre >= item.y) current = item
        if (current.id !== lastName) {
          lastName = current.id
          hudName.textContent = current.label[document.documentElement.lang === 'ar' ? 'ar' : 'en']
        }
      })

      // Nutrients sinking through the soil.
      const ctx2d = canvas.getContext('2d')
      const sprites = PARTICLE_COLORS.map(makeSprite)
      const count = mobile ? 70 : 140
      let weights = BEAT_WEIGHTS[0]
      const particles: Particle[] = Array.from({ length: count }, () => spawn({}, weights, false, true))
      let width = 0
      let height = 0
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const resize = () => {
        width = stage.offsetWidth
        height = stage.offsetHeight
        canvas.width = Math.round(width * dpr)
        canvas.height = Math.round(height * dpr)
        ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
      resize()
      let last = performance.now()
      const draw = () => {
        if (!ctx2d) return
        const now = performance.now()
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        const p = tl.progress()
        weights = BEAT_WEIGHTS[p < 0.35 ? 0 : p < 0.6 ? 1 : 2]
        const offset = Number(gsap.getProperty(world, 'y'))
        const worldH = world.offsetHeight
        const scale = worldH / VB_H
        ctx2d.clearRect(0, 0, width, height)
        const t = now / 1000
        const sky = p < 0.2
        for (let i = 0; i < particles.length; i++) {
          let pt = particles[i]
          if (pt.falling) {
            pt.y += 260 * dt
            if (pt.y >= GROUND + 6) pt.falling = false
          } else {
            pt.y += pt.vy * dt
          }
          if (pt.y > pt.maxY) {
            pt = spawn({}, weights, sky)
            particles[i] = pt
          }
          const wx = pt.x + Math.sin(t * pt.freq + pt.phase) * pt.amp
          const sxRatio = (wx - vb.x) / vb.w
          const sx = (rtl ? 1 - sxRatio : sxRatio) * width
          const sy = pt.y * scale + offset
          if (sy < -20 || sy > height + 20 || sx < -20 || sx > width + 20) continue
          const fade = Math.min(1, (pt.maxY - pt.y) / 160) * (pt.falling ? 0.9 : 1)
          const size = (pt.falling ? 9 : 15) * pt.size * Math.max(0.75, scale)
          ctx2d.globalAlpha = 0.8 * fade
          ctx2d.drawImage(sprites[pt.color], sx - size / 2, sy - size / 2, size, size)
        }
        ctx2d.globalAlpha = 1
      }

      let running = false
      const start = () => {
        if (running) return
        running = true
        last = performance.now()
        gsap.ticker.add(draw)
      }
      const stop = () => {
        running = false
        gsap.ticker.remove(draw)
      }
      const visibility = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? start() : stop()),
        onRefresh: resize,
      })
      if (visibility.isActive) start()

      return () => {
        stop()
        visibility.kill()
        splits.forEach((s) => s.revert())
        introSplit.revert()
      }
    },
    [lang, mobile],
  )

  return (
    <section id="soil" className="descent" aria-labelledby="soil-title" ref={root} data-scene>
      <div className="descent-stage">
        {motion ? (
          <>
            <div className="descent-world" style={{ '--vb-ratio': `${vb.w} / ${VB_H}` } as CSSProperties}>
              <World mobile={mobile} />
              <RootsLayer mobile={mobile} />
              <ol className="descent-labels" aria-hidden="true">
                {descent.strata.slice(1).map((item) => (
                  <li key={item.id} style={{ top: `${(item.y / VB_H) * 100}%` }}>
                    <span>{tr(item.label)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <canvas className="descent-particles" aria-hidden="true" />
          </>
        ) : null}

        <div className="descent-intro">
          <p className="eyebrow intro-fade">{tr(descent.eyebrow)}</p>
          <h2 id="soil-title" className="descent-title display-l">
            <span className="line">{tr(descent.titleA)}</span>
            <span className="line accent">{tr(descent.titleB)}</span>
          </h2>
          <p className="descent-lead intro-fade">{tr(descent.intro)}</p>
        </div>

        {motion ? (
          <div className="descent-hud" aria-hidden="true">
            <span className="hud-label">{tr(descent.depth)}</span>
            <span className="hud-gauge">
              <span className="hud-marker" />
            </span>
            <span className="hud-name">{tr(descent.strata[0].label)}</span>
            <span className="hud-note">{tr(descent.illustrative)}</span>
          </div>
        ) : null}

        <div className="descent-beats">
          {beats.slice(0, 3).map((beat) => (
            <BeatCard key={beat.id} beat={beat} />
          ))}
        </div>

        {motion ? (
          <div className="descent-samples">
            {samples.map((beat) => (
              <figure className="sample" data-beat={beat.id} key={beat.id}>
                <SceneImage name={beat.sample!.image} alt={tr(beat.sample!.alt)} width={1152} height={864} sizes="260px" />
                <figcaption>
                  <span>
                    {tr(descent.sampleLabel)} · {tr(beat.sample!.label)}
                  </span>
                  <Illus />
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        <div className="descent-harvest">
          <SceneImage
            name={harvest.sample!.image}
            alt={tr(harvest.sample!.alt)}
            width={864}
            height={1152}
            className="harvest-photo"
            sizes="100vw"
          />
          <div className="harvest-shade" />
          <div className="harvest-copy">
            <p className="beat-kicker harvest-fade">
              <span className="beat-num">{harvest.num}</span>
              <span>{tr(harvest.title)}</span>
            </p>
            <h3 className="harvest-title display-l">{tr(harvest.headline)}</h3>
            <p className="harvest-body harvest-fade">{tr(harvest.body)}</p>
            <a className="beat-product is-light harvest-fade" {...palmLink}>
              <span className="beat-product-text">
                <strong>
                  {shortName(palm, lang)} <Grade value={palm.grade} />
                </strong>
                <span>{tr(harvest.product.note)}</span>
                <span className="beat-link">
                  {tr(descent.seeProduct)} <ArrowIcon size={14} />
                </span>
              </span>
            </a>
            <Illus className="harvest-fade" />
          </div>
          <div className="harvest-pack">
            <PackImage product={palm} sizes="(max-width: 820px) 46vw, 22vw" />
          </div>
        </div>
      </div>
    </section>
  )
}
