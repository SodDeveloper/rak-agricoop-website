/** Deterministic geometry for the illustrated soil cross-section (viewBox units). */

export const VB_W = 1440
export const VB_H = 3600
export const GROUND = 520
export const TOP_END = 1380
export const SUB_END = 2320
export const DEEP_END = 3120
export const PLANT_X = 930
export const MOBILE_SPAN = 600

export function viewBoxFor(mobile: boolean) {
  const x = mobile ? PLANT_X - MOBILE_SPAN / 2 : 0
  const w = mobile ? MOBILE_SPAN : VB_W
  return { x, w, attr: `${x} 0 ${w} ${VB_H}` }
}

function rng(seed: number) {
  let s = seed
  return () => {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n: number) => Math.round(n * 10) / 10

type Pt = [number, number]

export function smooth(points: Pt[]) {
  let d = `M${f(points[0][0])},${f(points[0][1])}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`
  }
  return d
}

/** A band whose top edge undulates, filled to the bottom of the world. */
export function band(base: number, amp: number, seed: number) {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let x = -40; x <= VB_W + 40; x += 80) {
    pts.push([x, base + Math.sin(x / 190 + seed) * amp + (r() - 0.5) * amp * 0.9])
  }
  return `${smooth(pts)} L${VB_W + 40},${VB_H + 10} L-40,${VB_H + 10} Z`
}

export function ridge(seed: number) {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let x = -40; x <= VB_W + 40; x += 48) {
    const peak = Math.sin(x / 210) * 46 + Math.sin(x / 77 + 1.3) * 18 + (r() - 0.5) * 26
    pts.push([x, 360 - Math.max(0, peak + 60)])
  }
  return `${smooth(pts)} L${VB_W + 40},${GROUND} L-40,${GROUND} Z`
}

export type Blob = { x: number; y: number; rx: number; ry: number; rot: number; tone: number }

export function scatter(seed: number, count: number, y0: number, y1: number, rMin: number, rMax: number): Blob[] {
  const r = rng(seed)
  return Array.from({ length: count }, () => {
    const rx = rMin + r() * (rMax - rMin)
    return {
      x: f(r() * VB_W),
      y: f(y0 + r() * (y1 - y0)),
      rx: f(rx),
      ry: f(rx * (0.55 + r() * 0.4)),
      rot: Math.round(r() * 180),
      tone: r(),
    }
  })
}

export function rocks(seed: number, count: number, y0: number, y1: number) {
  const r = rng(seed)
  return Array.from({ length: count }, () => {
    const cx = r() * VB_W
    const cy = y0 + r() * (y1 - y0)
    const size = 30 + r() * 90
    const sides = 5 + Math.floor(r() * 3)
    const pts: string[] = []
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + r() * 0.4
      const rad = size * (0.6 + r() * 0.4)
      pts.push(`${f(cx + Math.cos(a) * rad)},${f(cy + Math.sin(a) * rad * 0.62)}`)
    }
    return { points: pts.join(' '), tone: r() }
  })
}

export function cracks(seed: number, count: number, y0: number, y1: number) {
  const r = rng(seed)
  return Array.from({ length: count }, () => {
    let x = r() * VB_W
    let y = y0 + r() * (y1 - y0)
    const pts: Pt[] = [[x, y]]
    const steps = 4 + Math.floor(r() * 5)
    for (let i = 0; i < steps; i++) {
      x += (r() - 0.5) * 90
      y += 20 + r() * 50
      pts.push([x, y])
    }
    return smooth(pts)
  })
}

export type RootPath = { d: string; width: number; kind: 'main' | 'lateral' | 'fine'; top: number; bottom: number }

function walk(r: () => number, x0: number, y0: number, angle: number, length: number, step: number, pull: number) {
  const pts: Pt[] = [[x0, y0]]
  let x = x0
  let y = y0
  let a = angle
  const n = Math.max(2, Math.round(length / step))
  for (let i = 0; i < n; i++) {
    a += (r() - 0.5) * 0.32
    a *= pull
    x += Math.sin(a) * step
    y += Math.cos(a) * step
    pts.push([x, y])
  }
  return pts
}

export function roots(seed = 2011): RootPath[] {
  const r = rng(seed)
  const out: RootPath[] = []
  const mains = [
    { a: -1.05, len: 1250 },
    { a: -0.72, len: 1750 },
    { a: -0.42, len: 2250 },
    { a: -0.14, len: 2450 },
    { a: 0.12, len: 2350 },
    { a: 0.4, len: 2100 },
    { a: 0.7, len: 1650 },
    { a: 1.02, len: 1200 },
  ]
  for (const main of mains) {
    const start: Pt = [PLANT_X + (r() - 0.5) * 34, GROUND + 18]
    const pts = walk(r, start[0], start[1], main.a, main.len, 46, 0.965)
    out.push({ d: smooth(pts), width: 3.4, kind: 'main', top: start[1], bottom: pts[pts.length - 1][1] })
    for (let i = 3; i < pts.length - 2; i += 3 + Math.floor(r() * 3)) {
      const [lx, ly] = pts[i]
      const side = r() > 0.5 ? 1 : -1
      const lateral = walk(r, lx, ly, main.a + side * (0.7 + r() * 0.5), 120 + r() * 300, 26, 0.985)
      out.push({ d: smooth(lateral), width: 1.6, kind: 'lateral', top: ly, bottom: lateral[lateral.length - 1][1] })
      const tip = lateral[Math.floor(lateral.length / 2)]
      if (tip && r() > 0.35) {
        const fine = walk(r, tip[0], tip[1], main.a - side * (0.5 + r() * 0.6), 40 + r() * 70, 14, 0.99)
        out.push({ d: smooth(fine), width: 0.9, kind: 'fine', top: tip[1], bottom: fine[fine.length - 1][1] })
      }
    }
  }
  return out
}

export const markers = {
  soil: [
    { x: PLANT_X - 270, y: 860, tone: 'soil' },
    { x: PLANT_X + 230, y: 1120, tone: 'soil' },
  ],
  root: [
    { x: PLANT_X - 150, y: 1860, tone: 'p' },
    { x: PLANT_X + 180, y: 1640, tone: 'soil' },
  ],
  nutrition: [
    { x: PLANT_X - 220, y: 2480, tone: 'n' },
    { x: PLANT_X + 240, y: 2620, tone: 'k' },
    { x: PLANT_X + 30, y: 2820, tone: 'te' },
  ],
} as const
