import {
  adviceNotes,
  caseStudies,
  faqs,
  guides,
  home,
  impactRows,
  projectCards,
  ranges,
  seasons,
  serviceList,
  videos,
} from './ia'
import { products } from './products'
import { primaryNav, type ViewId } from './site'
import type { Copy } from './types'

export type SearchHit = {
  key: string
  view: ViewId
  focus?: string
  kind: Copy
  title: Copy
  body: Copy
}

const kind = {
  page: { en: 'Page', ar: 'صفحة' },
  home: { en: 'Home', ar: 'الرئيسية' },
  product: { en: 'Product', ar: 'منتج' },
  range: { en: 'Range', ar: 'رف' },
  service: { en: 'Service', ar: 'خدمة' },
  project: { en: 'Project', ar: 'مشروع' },
  case: { en: 'Case study', ar: 'دراسة حالة' },
  impact: { en: 'Impact', ar: 'أثر' },
  season: { en: 'Season', ar: 'موسم' },
  guide: { en: 'Crop guide', ar: 'دليل محصول' },
  advice: { en: 'Technical advice', ar: 'إرشاد فني' },
  video: { en: 'Video', ar: 'فيديو' },
  faq: { en: 'FAQ', ar: 'سؤال' },
} satisfies Record<string, Copy>

export function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ً-ْ]/g, '')
    .replace(/[^\p{L}\p{N}+.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function textMatches(query: string, parts: string[]) {
  const needle = normalize(query)
  if (!needle) return true
  const hay = normalize(parts.join(' '))
  return needle.split(' ').every((word) => word.length > 0 && hay.includes(word))
}

function hit(entry: SearchHit): SearchHit {
  return entry
}

export function searchIndex(): SearchHit[] {
  const pages = primaryNav.map((item) =>
    hit({
      key: `page-${item.id}`,
      view: item.id,
      kind: kind.page,
      title: item.label,
      body: item.label,
    }),
  )
  const homeSections: SearchHit[] = [
    ['history', home.historyTitleNew, home.historyBody],
    ['numbers', home.numbersTitle, home.numbersLead],
    ['about-us', home.aboutTitle, home.aboutBody[0]],
    ['vision', home.visionHeading, home.visionOfficial],
    ['mission', home.missionHeading, home.missionOfficial],
    ['chairman', home.chairmanTitleNew, home.chairmanBody[0]],
    ['partners', home.partnersTitleNew, home.partnersLeadNew],
    ['achievements', home.achieveTitle, home.achieveLead],
    ['news', home.newsTitle, home.newsLead],
    ['sustainability', home.sustainTitle, home.sustain[0].body],
  ].map(([focus, title, body]) =>
    hit({
      key: `home-${focus as string}`,
      view: 'home',
      focus: focus as string,
      kind: kind.home,
      title: title as Copy,
      body: body as Copy,
    }),
  )
  const packs = products.map((product) =>
    hit({
      key: `product-${product.id}`,
      view: 'products',
      focus: product.id,
      kind: kind.product,
      title: product.name,
      body: {
        en: `${product.brand} ${product.grade}. ${product.summary.en} ${product.form.en} ${product.pack.en}`,
        ar: `${product.brand} ${product.grade}. ${product.summary.ar} ${product.form.ar} ${product.pack.ar}`,
      },
    }),
  )
  const cats = ranges.map((range) =>
    hit({
      key: `range-${range.id}`,
      view: 'products',
      focus: `cat-${range.id}`,
      kind: kind.range,
      title: range.title,
      body: range.body,
    }),
  )
  const services = serviceList.map((item) =>
    hit({
      key: `service-${item.id}`,
      view: 'services',
      focus: item.id,
      kind: kind.service,
      title: item.title,
      body: item.body,
    }),
  )
  const projects = projectCards.map((item) =>
    hit({
      key: item.id,
      view: 'projects',
      focus: item.id,
      kind: kind.project,
      title: item.title,
      body: item.body,
    }),
  )
  const cases = caseStudies.map((item) =>
    hit({
      key: item.id,
      view: 'projects',
      focus: item.id,
      kind: kind.case,
      title: item.title,
      body: item.body,
    }),
  )
  const impact = impactRows.map((item) =>
    hit({
      key: item.id,
      view: 'projects',
      focus: 'impact',
      kind: kind.impact,
      title: item.label,
      body: { en: 'Sample indicator', ar: 'مؤشر تجريبي' },
    }),
  )
  const seasonHits = seasons.map((item) =>
    hit({
      key: item.id,
      view: 'knowledge',
      focus: item.id,
      kind: kind.season,
      title: item.title,
      body: { en: `${item.when.en} ${item.body.en}`, ar: `${item.when.ar} ${item.body.ar}` },
    }),
  )
  const guideHits = guides.map((item) =>
    hit({
      key: item.id,
      view: 'knowledge',
      focus: item.id,
      kind: kind.guide,
      title: item.title,
      body: item.body,
    }),
  )
  const adviceHits = adviceNotes.map((item) =>
    hit({
      key: item.id,
      view: 'knowledge',
      focus: item.id,
      kind: kind.advice,
      title: item.title,
      body: item.body,
    }),
  )
  const videoHits = videos.map((item) =>
    hit({
      key: item.id,
      view: 'knowledge',
      focus: item.id,
      kind: kind.video,
      title: item.title,
      body: { en: 'Video placeholder', ar: 'موضع فيديو' },
    }),
  )
  const faqHits = faqs.map((item) =>
    hit({
      key: item.id,
      view: 'knowledge',
      focus: item.id,
      kind: kind.faq,
      title: item.q,
      body: item.a,
    }),
  )
  return [
    ...pages,
    ...homeSections,
    ...packs,
    ...cats,
    ...services,
    ...projects,
    ...cases,
    ...impact,
    ...seasonHits,
    ...guideHits,
    ...adviceHits,
    ...videoHits,
    ...faqHits,
  ]
}

export function queryHits(query: string, hits: SearchHit[]) {
  const needle = normalize(query)
  if (needle.length < 2) return []
  return hits
    .map((item) => {
      const title = normalize(`${item.title.en} ${item.title.ar}`)
      const body = normalize(`${item.body.en} ${item.body.ar} ${item.kind.en} ${item.kind.ar}`)
      const words = needle.split(' ')
      const ok = words.every((word) => title.includes(word) || body.includes(word))
      if (!ok) return null
      const inTitle = words.every((word) => title.includes(word))
      return { item, score: inTitle ? 0 : 1 }
    })
    .filter((row): row is { item: SearchHit; score: number } => row !== null)
    .sort((a, b) => a.score - b.score)
    .slice(0, 12)
    .map((row) => row.item)
}
