import type { Copy, Lang } from './types'
import { WHATSAPP } from './site'

export type GroupId = 'own' | 'npk' | 'palm' | 'bio' | 'liquid'

export type CatalogId =
  | 'fertilizers'
  | 'pesticides'
  | 'seeds'
  | 'feeds'
  | 'soil'
  | 'irrigation'
  | 'equipment'

/** Where each photographed pack actually belongs. Ranges without a pack stay empty rather than inventing products. */
export const productCatalog = {
  'agri-20': 'fertilizers',
  'agri-12': 'fertilizers',
  'agri-13': 'fertilizers',
  optimal: 'fertilizers',
  farmer: 'fertilizers',
  palm: 'fertilizers',
  'sapro-1': 'soil',
  'sapro-5': 'soil',
  'sapro-20': 'soil',
  alpha: 'fertilizers',
} as const satisfies Record<string, CatalogId>

export function catalogFor(id: string): CatalogId {
  const value = productCatalog[id as keyof typeof productCatalog]
  if (!value) throw new Error(`Missing catalog for ${id}`)
  return value
}

export type BadgeId =
  | 'made-uae'
  | 'made-eu'
  | 'ecocert'
  | 'organic'
  | 'basf'
  | 'astrachem'
  | 'certified'
  | 'premium'

export type Theme = {
  bg: string
  bg2: string
  ink: string
  accent: string
  tone: 'dark' | 'light'
}

export type Product = {
  id: string
  brand: string
  name: Copy
  grade: string
  npk?: [number, number, number]
  extras?: string
  group: GroupId
  form: Copy
  pack: Copy
  packKind: 'bag' | 'bottle' | 'jerrycan'
  litres?: number
  makes?: number
  origin?: Copy
  storage?: Copy
  summary: Copy
  printed: Copy[]
  marks?: string[]
  badges: BadgeId[]
  theme: Theme
  size: { w: number; h: number }
  photo?: boolean
  alt: Copy
}

export const groups: Record<GroupId, Copy> = {
  own: { en: 'AGRICOOP own brand', ar: 'علامة أجريكوب' },
  npk: { en: 'Granular & soluble NPK', ar: 'أسمدة NPK حبيبية وذائبة' },
  palm: { en: 'Palm nutrition', ar: 'تغذية النخيل' },
  bio: { en: 'Biostimulant', ar: 'منشط حيوي' },
  liquid: { en: 'Liquid nutrition', ar: 'تغذية سائلة' },
}

export const badges: Record<BadgeId, { label: Copy; note?: Copy }> = {
  'made-uae': { label: { en: 'Made in UAE', ar: 'صنع في الإمارات' } },
  'made-eu': { label: { en: 'Made in EU', ar: 'صنع في الاتحاد الأوروبي' } },
  ecocert: {
    label: { en: 'ECOCERT Inputs', ar: 'ECOCERT Inputs' },
    note: { en: 'Approved by', ar: 'معتمد من' },
  },
  organic: { label: { en: 'Organic · 100% natural', ar: 'عضوي · 100% طبيعي' } },
  basf: {
    label: { en: 'BASF', ar: 'BASF' },
    note: { en: 'Chelated trace elements by', ar: 'عناصر صغرى مخلبية من' },
  },
  astrachem: { label: { en: 'ASTRACHEM', ar: 'ASTRACHEM' } },
  certified: { label: { en: 'Certified quality', ar: 'جودة معتمدة' } },
  premium: { label: { en: 'Premium quality goods', ar: 'منتج عالي الجودة' } },
}

const keepDry: Copy = {
  en: 'Keep dry – keep away from heat & moisture',
  ar: 'يُحفظ جافاً وبعيداً عن الحرارة والرطوبة',
}
const madeUae: Copy = { en: 'Made in UAE', ar: 'صنع في الإمارات' }
const madeEu: Copy = { en: 'Made in EU', ar: 'صنع في الاتحاد الأوروبي' }
const kg25: Copy = { en: '25 kg', ar: '25 كغ' }

const sapropel: Copy = { en: 'Sapropel biostimulant', ar: 'منشط حيوي بالسابروبيل' }

export const products: Product[] = [
  {
    id: 'agri-20',
    brand: 'AGRICOOP',
    name: { en: 'AGRICOOP NPK 20-20-20+TE', ar: 'أجريكوب NPK 20-20-20+TE' },
    grade: '20-20-20+TE',
    npk: [20, 20, 20],
    extras: '+TE',
    group: 'own',
    form: { en: 'NPK fertiliser', ar: 'سماد NPK' },
    pack: kg25,
    packKind: 'bag',
    origin: madeUae,
    storage: keepDry,
    summary: {
      en: 'The cooperative’s own red bag: equal nitrogen, phosphate and potash, with trace elements added.',
      ar: 'كيس الجمعية الأحمر: نيتروجين وفوسفات وبوتاس بنسب متساوية، مع إضافة العناصر الصغرى.',
    },
    printed: [{ en: '20-20-20+TE NPK fertilizer', ar: 'سماد NPK 20-20-20+TE' }, madeUae, keepDry],
    badges: ['made-uae'],
    theme: { bg: '#7E1416', bg2: '#3E070A', ink: '#FBF3EA', accent: '#FF5A4E', tone: 'dark' },
    size: { w: 802, h: 1174 },
    photo: true,
    alt: {
      en: 'AGRICOOP 20-20-20+TE NPK fertiliser, red 25 kg bag',
      ar: 'كيس أجريكوب الأحمر، سماد NPK 20-20-20+TE، وزن 25 كغ',
    },
  },
  {
    id: 'agri-12',
    brand: 'AGRICOOP',
    name: { en: 'AGRICOOP NPK 12-12-17', ar: 'أجريكوب NPK 12-12-17' },
    grade: '12-12-17',
    npk: [12, 12, 17],
    group: 'own',
    form: { en: 'Balanced fertiliser', ar: 'سماد متوازن' },
    pack: kg25,
    packKind: 'bag',
    origin: madeUae,
    storage: keepDry,
    summary: {
      en: 'Printed as a balanced fertiliser for UAE fruits and vegetables, with a little extra potash.',
      ar: 'مطبوع عليه سماد متوازن للفواكه والخضروات الإماراتية، مع زيادة طفيفة في البوتاس.',
    },
    printed: [
      { en: 'Balanced fertilizer for UAE fruits & vegetables', ar: 'سماد متوازن للفواكه والخضروات الإماراتية' },
      { en: 'NPK 12-12-17', ar: 'NPK 12-12-17' },
      madeUae,
      keepDry,
    ],
    badges: ['made-uae'],
    theme: { bg: '#1A2E6A', bg2: '#0A1433', ink: '#F4F2EC', accent: '#8FB0FF', tone: 'dark' },
    size: { w: 802, h: 1179 },
    photo: true,
    alt: {
      en: 'AGRICOOP NPK 12-12-17 balanced fertiliser for UAE fruits and vegetables, navy 25 kg bag',
      ar: 'كيس أجريكوب الكحلي، سماد متوازن NPK 12-12-17 للفواكه والخضروات الإماراتية، وزن 25 كغ',
    },
  },
  {
    id: 'agri-13',
    brand: 'AGRICOOP',
    name: { en: 'AGRICOOP 13-0-46 Potassium Nitrate', ar: 'أجريكوب نترات البوتاسيوم 13-0-46' },
    grade: '13-0-46',
    npk: [13, 0, 46],
    group: 'own',
    form: { en: 'Potassium nitrate', ar: 'نترات البوتاسيوم' },
    pack: kg25,
    packKind: 'bag',
    origin: madeUae,
    storage: keepDry,
    summary: {
      en: 'Nitrogen and a high potash figure, with no phosphate in the grade.',
      ar: 'نيتروجين مع نسبة بوتاس مرتفعة، ودون فوسفات في الدرجة.',
    },
    printed: [{ en: '13-0-46 Potassium nitrate', ar: '13-0-46 نترات البوتاسيوم' }, madeUae, keepDry],
    badges: ['made-uae'],
    theme: { bg: '#D6E5F3', bg2: '#AFC9E6', ink: '#0E2036', accent: '#215FA8', tone: 'light' },
    size: { w: 800, h: 1179 },
    photo: true,
    alt: {
      en: 'AGRICOOP 13-0-46 potassium nitrate, light-blue 25 kg bag',
      ar: 'كيس أجريكوب الأزرق الفاتح، نترات البوتاسيوم 13-0-46، وزن 25 كغ',
    },
  },
  {
    id: 'optimal',
    brand: 'Optimal',
    name: { en: 'Optimal Granular NPK', ar: 'أبتيمال سماد محبب' },
    grade: '18-18-18+TE',
    npk: [18, 18, 18],
    extras: '+TE',
    group: 'npk',
    form: { en: 'Granular NPK', ar: 'سماد NPK محبب' },
    pack: kg25,
    packKind: 'bag',
    summary: {
      en: 'A granular, evenly balanced NPK with trace elements, for spreading on the soil.',
      ar: 'سماد NPK محبب ومتوازن بالتساوي مع عناصر صغرى، للنثر على التربة.',
    },
    printed: [
      { en: 'Granular NPK', ar: 'سماد محبب' },
      { en: '18-18-18+TE', ar: '18-18-18 + ع.ص' },
      { en: 'Premium quality goods', ar: 'منتج عالي الجودة' },
      { en: 'Net weight 25 kg', ar: 'الوزن الصافي 25 كجم' },
    ],
    badges: ['premium'],
    theme: { bg: '#F3E6D3', bg2: '#E6CFAE', ink: '#2A1A0C', accent: '#D9661A', tone: 'light' },
    size: { w: 871, h: 1384 },
    alt: {
      en: 'Optimal granular NPK 18-18-18+TE, white 25 kg bag with orange band',
      ar: 'كيس أبتيمال الأبيض بشريط برتقالي، سماد NPK محبب 18-18-18+TE، وزن 25 كغ',
    },
  },
  {
    id: 'farmer',
    brand: 'Farmer',
    name: { en: 'Farmer NPK', ar: 'فارمر NPK' },
    grade: '20-20-20+TE',
    npk: [20, 20, 20],
    extras: '+TE',
    group: 'npk',
    form: { en: '100% water soluble fertiliser', ar: 'سماد ذائب في الماء 100%' },
    pack: kg25,
    packKind: 'bag',
    summary: {
      en: 'Fully water soluble, for feeding through the irrigation line. Trace elements are chelated by BASF.',
      ar: 'ذائب كلياً في الماء للتسميد عبر خط الري. العناصر الصغرى مخلبية من BASF.',
    },
    printed: [
      { en: '100% water soluble fertilizer', ar: 'سماد ذائب في الماء 100%' },
      { en: 'Growing Prosperity', ar: 'Growing Prosperity' },
      { en: '20-20-20+TE', ar: '20-20-20+TE' },
      { en: 'Chelated trace elements by BASF', ar: 'عناصر صغرى مخلبية من BASF' },
      { en: 'Net weight 25 kg', ar: 'الوزن الصافي 25 كغ' },
    ],
    marks: ['ASTRACHEM', 'BASF'],
    badges: ['basf', 'astrachem'],
    theme: { bg: '#E3E9F2', bg2: '#C6D2E4', ink: '#0F1B33', accent: '#2443A6', tone: 'light' },
    size: { w: 871, h: 1384 },
    alt: {
      en: 'Farmer NPK 20-20-20+TE, 100% water soluble fertiliser, 25 kg bag with BASF and ASTRACHEM marks',
      ar: 'كيس فارمر NPK 20-20-20+TE، سماد ذائب في الماء 100%، وزن 25 كغ مع علامتي BASF وASTRACHEM',
    },
  },
  {
    id: 'palm',
    brand: 'Palm Secrets',
    name: { en: 'Palm Secrets', ar: 'بالم سيكرتس' },
    grade: '12-6-24+6Ha+2MgO+SC+TE',
    npk: [12, 6, 24],
    extras: '+6Ha +2MgO +SC +TE',
    group: 'palm',
    form: { en: 'Organic mineral fertiliser', ar: 'سماد عضوي معدني' },
    pack: kg25,
    packKind: 'bag',
    summary: {
      en: 'Made for the date palm: major and minor elements together with organic materials.',
      ar: 'مخصّص لنخلة التمر: عناصر كبرى وصغرى مع مواد عضوية.',
    },
    printed: [
      {
        en: 'Composting specialist for the palm tree to provide a full range of major and minor elements and organic materials',
        ar: 'مختص بتسميد النخلة لتوفير مجموعة كاملة من العناصر الكبرى والصغرى والمواد العضوية',
      },
      { en: 'Organic Mineral Fertilizer', ar: 'سماد عضوي معدني' },
      { en: '12-6-24+6Ha+2MgO+SC+TE', ar: '12-6-24+6Ha+2MgO+SC+TE' },
      { en: 'Certified quality', ar: 'جودة معتمدة' },
      { en: 'Net weight 25 kg', ar: 'الوزن الصافي 25 كغ' },
    ],
    marks: ['ASTRACHEM'],
    badges: ['astrachem', 'certified'],
    theme: { bg: '#10261A', bg2: '#06120B', ink: '#F3F1E4', accent: '#D7E24C', tone: 'dark' },
    size: { w: 868, h: 1382 },
    alt: {
      en: 'Palm Secrets organic mineral fertiliser 12-6-24+6Ha+2MgO+SC+TE, lime 25 kg bag',
      ar: 'كيس بالم سيكرتس الليموني، سماد عضوي معدني 12-6-24+6Ha+2MgO+SC+TE، وزن 25 كغ',
    },
  },
  {
    id: 'sapro-1',
    brand: 'SaproGro',
    name: { en: 'SaproGro 1 L', ar: 'سابروغرو 1 لتر' },
    grade: '1 L',
    group: 'bio',
    form: sapropel,
    pack: { en: '1 L bottle', ar: 'عبوة 1 لتر' },
    packKind: 'bottle',
    litres: 1,
    makes: 400,
    origin: madeEu,
    summary: {
      en: 'A sapropel biostimulant for the soil. One litre makes 400 litres, as printed on the badge.',
      ar: 'منشط حيوي بالسابروبيل للتربة. اللتر الواحد يكفي لتحضير 400 لتر كما هو مطبوع على الشارة.',
    },
    printed: [
      { en: 'Restores soil fertility', ar: 'يعيد خصوبة التربة' },
      { en: 'Boosts plant immunity', ar: 'يعزز مناعة النباتات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: '+40 natural elements', ar: 'أكثر من 40 عنصراً طبيعياً' },
      { en: 'Makes 400 litre', ar: 'يكفي لـ 400 لتر' },
    ],
    badges: ['ecocert', 'made-eu', 'organic'],
    theme: { bg: '#E4EBD9', bg2: '#C9D8B6', ink: '#11281A', accent: '#178038', tone: 'light' },
    size: { w: 444, h: 1190 },
    alt: {
      en: 'SaproGro sapropel biostimulant, 1 litre bottle, makes 400 litres',
      ar: 'عبوة سابروغرو 1 لتر، منشط حيوي بالسابروبيل، تكفي لـ 400 لتر',
    },
  },
  {
    id: 'sapro-5',
    brand: 'SaproGro',
    name: { en: 'SaproGro 5 L', ar: 'سابروغرو 5 لتر' },
    grade: '5 L',
    group: 'bio',
    form: sapropel,
    pack: { en: '5 L jerrycan', ar: 'عبوة 5 لتر' },
    packKind: 'jerrycan',
    litres: 5,
    makes: 2000,
    origin: madeEu,
    summary: {
      en: 'The same biostimulant in a 5 L jerrycan. The badge reads: makes 2000 litres.',
      ar: 'المنشط الحيوي نفسه في عبوة 5 لتر. الشارة تقول: يكفي لـ 2000 لتر.',
    },
    printed: [
      { en: 'Restores soil fertility', ar: 'يعيد خصوبة التربة' },
      { en: 'Boosts plant immunity', ar: 'يعزز مناعة النباتات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: '+40 natural elements', ar: 'أكثر من 40 عنصراً طبيعياً' },
      { en: 'Makes 2000 litres', ar: 'يكفي لـ 2000 لتر' },
    ],
    badges: ['ecocert', 'made-eu', 'organic'],
    theme: { bg: '#E4EBD9', bg2: '#C9D8B6', ink: '#11281A', accent: '#178038', tone: 'light' },
    size: { w: 732, h: 1113 },
    alt: {
      en: 'SaproGro sapropel biostimulant, 5 litre jerrycan, makes 2000 litres',
      ar: 'عبوة سابروغرو 5 لتر، منشط حيوي بالسابروبيل، تكفي لـ 2000 لتر',
    },
  },
  {
    id: 'sapro-20',
    brand: 'SaproGro',
    name: { en: 'SaproGro 20 L', ar: 'سابروغرو 20 لتراً' },
    grade: '20 L',
    group: 'bio',
    form: sapropel,
    pack: { en: '20 L jerrycan', ar: 'عبوة 20 لتراً' },
    packKind: 'jerrycan',
    litres: 20,
    makes: 8000,
    origin: madeEu,
    summary: {
      en: 'The largest size in the line, with a carry handle. The badge reads: makes 8000 litres.',
      ar: 'أكبر حجم في السلسلة، بمقبض للحمل. الشارة تقول: يكفي لـ 8000 لتر.',
    },
    printed: [
      { en: 'Increases soil fertility', ar: 'يزيد خصوبة التربة' },
      { en: 'Enhance plant immunity', ar: 'يعزز مناعة النبات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: 'Makes 8000 litres', ar: 'يكفي لـ 8000 لتر' },
    ],
    badges: ['ecocert', 'made-eu', 'organic'],
    theme: { bg: '#E4EBD9', bg2: '#C9D8B6', ink: '#11281A', accent: '#178038', tone: 'light' },
    size: { w: 823, h: 1100 },
    alt: {
      en: 'SaproGro sapropel biostimulant, 20 litre jerrycan with handle, makes 8000 litres',
      ar: 'عبوة سابروغرو 20 لتراً بمقبض، منشط حيوي بالسابروبيل، تكفي لـ 8000 لتر',
    },
  },
  {
    id: 'alpha',
    brand: 'ALPHA',
    name: { en: 'ALPHA PK+ 0-45-55+TE', ar: 'ألفا PK+ 0-45-55+TE' },
    grade: '0-45-55+TE',
    npk: [0, 45, 55],
    extras: '+TE',
    group: 'liquid',
    form: { en: 'Liquid PK, w/v', ar: 'سماد PK سائل، وزن/حجم' },
    pack: { en: '1 L bottle', ar: 'عبوة 1 لتر' },
    packKind: 'bottle',
    summary: {
      en: 'A liquid with no nitrogen: high phosphate and potash, plus trace elements. Figures are weight per volume.',
      ar: 'سماد سائل دون نيتروجين: فوسفات وبوتاس مرتفعان مع عناصر صغرى. الأرقام محسوبة وزناً إلى حجم.',
    },
    printed: [
      { en: 'ALPHA PK+0-45-55+TE w/v (Liquid)', ar: 'ألفا PK+0-45-55+TE و/ح (سائل)' },
      { en: 'Marks: ROBINA · Agrifert', ar: 'العلامات: ROBINA · Agrifert' },
    ],
    marks: ['ROBINA', 'Agrifert'],
    badges: [],
    theme: { bg: '#6E2A12', bg2: '#341106', ink: '#FFF3E8', accent: '#FF8A3D', tone: 'dark' },
    size: { w: 405, h: 1110 },
    alt: {
      en: 'ALPHA PK+ 0-45-55+TE liquid fertiliser, white 1 litre bottle with orange cap',
      ar: 'عبوة ألفا البيضاء بغطاء برتقالي، سماد سائل PK+ 0-45-55+TE، سعة 1 لتر',
    },
  },
]

export const productById = (id: string) => products.find((item) => item.id === id)

products.forEach((product) => catalogFor(product.id))

export function productsFor(catalog: CatalogId | 'all') {
  if (catalog === 'all') return products
  return products.filter((product) => catalogFor(product.id) === catalog)
}

export const shelfFilters: { id: 'all' | GroupId; label: Copy }[] = [
  { id: 'all', label: { en: 'All ten', ar: 'العشر كلها' } },
  { id: 'own', label: { en: 'AGRICOOP', ar: 'أجريكوب' } },
  { id: 'npk', label: { en: 'NPK', ar: 'NPK' } },
  { id: 'palm', label: { en: 'Palm', ar: 'النخيل' } },
  { id: 'bio', label: { en: 'Biostimulant', ar: 'منشط حيوي' } },
  { id: 'liquid', label: { en: 'Liquid', ar: 'سائل' } },
]

/** The product name without its grade or volume, for places where the grade is shown on its own line. */
export function shortName(product: Product, lang: Lang) {
  const full = product.name[lang]
  const short = full
    .replace(product.grade, '')
    .replace(/\s*\d+\s*(?:L|لتر|لترات|لتراً)$/u, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return short || full
}

export function productWhatsApp(product: Product, lang: Lang) {
  const text =
    lang === 'ar'
      ? `مرحباً أجريكوب، أود الاستفسار عن ${shortName(product, 'ar')} (${product.grade})، العبوة: ${product.pack.ar}.`
      : `Hello AGRICOOP, I would like to ask about ${shortName(product, 'en')} (${product.grade}), pack: ${product.pack.en}.`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}
