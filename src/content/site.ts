export type Lang = 'en' | 'ar'

export type Copy = { en: string; ar: string }

export type Group = 'own' | 'granular' | 'soluble' | 'palm' | 'biostimulant' | 'liquid'

export type Stat =
  | { type: 'npk'; n: number; p: number; k: number; suffix: string }
  | { type: 'volume'; n: number; unit: string }

export type Product = {
  id: string
  image: string
  width: number
  height: number
  alt: Copy
  name: Copy
  grade: string
  group: Group
  groupLabel: Copy
  mode: 'lifestyle' | 'pack' | 'clear' | 'lineup'
  theme: 'red' | 'navy' | 'sky' | 'ink' | 'palm'
  scene?: string
  form: Copy
  pack: Copy
  origin?: Copy
  care?: Copy
  yield?: Copy
  summary: Copy
  meaning: Copy
  claims: Copy[]
  badges: string[]
  stat: Stat
  related?: { id: string; label: Copy }
}

export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`
export const brand = (file: string) => `${import.meta.env.BASE_URL}brand/${file}`

export const PHONE_TEL = '+97172462828'
export const PHONE_DISPLAY = '+971 7 246 2828'
export const WHATSAPP_DISPLAY = '054 307 7936'
export const WHATSAPP = 'https://wa.me/971543077936'
export const EMAIL = 'info@rakagriculture.com'
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=E18%20Al%20Digdaga%20Ras%20Al%20Khaimah'

export const social = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ras-alkhaimah-agricultural-co-operative-society',
  },
  { label: 'Facebook', href: 'https://facebook.com/342853923534973' },
  { label: 'Instagram', href: 'https://www.instagram.com/rakagriccoop/' },
] as const

export function productWa(product: Product, lang: Lang) {
  const text =
    lang === 'ar'
      ? `مرحباً جمعية رأس الخيمة التعاونية الزراعية، أود الاستفسار عن ${product.name.ar}، الدرجة ${product.grade}، العبوة ${product.pack.ar}.`
      : `Hello AGRICOOP, I would like to enquire about ${product.name.en}, grade ${product.grade}, pack ${product.pack.en}.`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

const care: Copy = {
  en: 'Keep dry · Keep away from heat & moisture',
  ar: 'يُحفظ جافاً وبعيداً عن الحرارة والرطوبة',
}

const uae: Copy = { en: 'Made in UAE', ar: 'صنع في الإمارات' }
const eu: Copy = { en: 'Made in EU', ar: 'صنع في الاتحاد الأوروبي' }

export const products: Product[] = [
  {
    id: 'agri-20',
    image: 'agricoop-20.webp',
    width: 960,
    height: 1200,
    alt: {
      en: 'AGRICOOP 20-20-20+TE NPK fertiliser, 25 kg bag, photographed outdoors',
      ar: 'كيس سماد أجريكوب 20-20-20+TE وزن 25 كغ',
    },
    name: { en: 'AGRICOOP NPK 20-20-20+TE', ar: 'أجريكوب NPK 20-20-20+TE' },
    grade: '20-20-20+TE',
    group: 'own',
    groupLabel: { en: 'Own brand', ar: 'العلامة الخاصة' },
    mode: 'lifestyle',
    theme: 'red',
    form: { en: 'NPK fertiliser', ar: 'سماد NPK' },
    pack: { en: '25 kg', ar: '25 كغ' },
    origin: uae,
    care,
    summary: {
      en: 'The cooperative’s own red bag. Printed grade 20-20-20+TE: nitrogen, phosphorus and potassium in balance, plus trace elements.',
      ar: 'كيس الجمعية الأحمر. الدرجة المطبوعة 20-20-20+TE: نيتروجين وفوسفور وبوتاسيوم متوازنة، مع عناصر صغرى.',
    },
    meaning: {
      en: 'The bag is printed 20-20-20+TE NPK fertiliser. On a fertiliser label the three numbers are the nitrogen, phosphorus and potassium grade, then trace elements (TE). Made in UAE. Net 25 kg.',
      ar: 'الكيس مطبوع عليه سماد NPK 20-20-20+TE. في ملصق السماد الأرقام الثلاثة هي درجة النيتروجين والفوسفور والبوتاسيوم، ثم العناصر الصغرى (TE). صنع في الإمارات. الوزن الصافي 25 كغ.',
    },
    claims: [
      { en: '20-20-20+TE NPK fertiliser', ar: 'سماد NPK 20-20-20+TE' },
      uae,
      care,
    ],
    badges: ['Made in UAE', '25 kg', '+TE'],
    stat: { type: 'npk', n: 20, p: 20, k: 20, suffix: '+TE' },
    related: {
      id: 'farmer',
      label: {
        en: 'Also see Farmer 20-20-20+TE, water soluble',
        ar: 'انظر أيضاً فارمر 20-20-20+TE الذائب في الماء',
      },
    },
  },
  {
    id: 'agri-12',
    image: 'agricoop-12.webp',
    width: 960,
    height: 1200,
    alt: {
      en: 'AGRICOOP NPK 12-12-17 fertiliser, 25 kg bag, for UAE fruits and vegetables',
      ar: 'كيس سماد أجريكوب NPK 12-12-17 وزن 25 كغ للفواكه والخضروات',
    },
    name: { en: 'AGRICOOP NPK 12-12-17', ar: 'أجريكوب NPK 12-12-17' },
    grade: '12-12-17',
    group: 'own',
    groupLabel: { en: 'Own brand', ar: 'العلامة الخاصة' },
    mode: 'lifestyle',
    theme: 'navy',
    form: { en: 'Balanced fertiliser', ar: 'سماد متوازن' },
    pack: { en: '25 kg', ar: '25 كغ' },
    origin: uae,
    care,
    summary: {
      en: 'Printed as a balanced fertiliser for UAE fruits and vegetables. Grade NPK 12-12-17, on the cooperative’s navy bag.',
      ar: 'مطبوع كسماد متوازن للفواكه والخضروات الإماراتية. الدرجة NPK 12-12-17 على كيس الجمعية الكحلي.',
    },
    meaning: {
      en: 'The front of the bag reads NPK 12-12-17 and “Balanced fertiliser for UAE fruits & vegetables.” The three numbers are the nitrogen, phosphorus and potassium grade. Made in UAE. Net 25 kg.',
      ar: 'واجهة الكيس تحمل NPK 12-12-17 وعبارة سماد متوازن للفواكه والخضروات الإماراتية. الأرقام الثلاثة هي درجة النيتروجين والفوسفور والبوتاسيوم. صنع في الإمارات. الوزن الصافي 25 كغ.',
    },
    claims: [
      {
        en: 'Balanced fertiliser for UAE fruits & vegetables',
        ar: 'سماد متوازن للفواكه والخضروات الإماراتية',
      },
      { en: 'NPK 12-12-17', ar: 'NPK 12-12-17' },
      uae,
      care,
    ],
    badges: ['UAE fruits & vegetables', 'Made in UAE', '25 kg'],
    stat: { type: 'npk', n: 12, p: 12, k: 17, suffix: '' },
  },
  {
    id: 'agri-13',
    image: 'agricoop-13.webp',
    width: 960,
    height: 1200,
    alt: {
      en: 'AGRICOOP 13-0-46 potassium nitrate, 25 kg bag',
      ar: 'كيس نترات البوتاسيوم أجريكوب 13-0-46 وزن 25 كغ',
    },
    name: { en: 'AGRICOOP 13-0-46 Potassium nitrate', ar: 'أجريكوب 13-0-46 نترات البوتاسيوم' },
    grade: '13-0-46',
    group: 'own',
    groupLabel: { en: 'Own brand', ar: 'العلامة الخاصة' },
    mode: 'lifestyle',
    theme: 'sky',
    form: { en: 'Potassium nitrate', ar: 'نترات البوتاسيوم' },
    pack: { en: '25 kg', ar: '25 كغ' },
    origin: uae,
    care,
    summary: {
      en: 'The front of the light-blue bag names 13-0-46 potassium nitrate. Nitrogen and potassium are in the grade, with no phosphorus figure.',
      ar: 'واجهة الكيس الأزرق الفاتح تحمل 13-0-46 نترات البوتاسيوم. الدرجة تضم النيتروجين والبوتاسيوم دون رقم للفوسفور.',
    },
    meaning: {
      en: 'Printed on the front: 13-0-46 potassium nitrate. The first number is the nitrogen grade, the middle zero is phosphorus, and 46 is the potassium grade. Made in UAE. Net 25 kg.',
      ar: 'مطبوع على الواجهة: 13-0-46 نترات البوتاسيوم. الرقم الأول درجة النيتروجين، والصفر في الوسط للفوسفور، و46 درجة البوتاسيوم. صنع في الإمارات. الوزن الصافي 25 كغ.',
    },
    claims: [
      { en: '13-0-46 potassium nitrate', ar: '13-0-46 نترات البوتاسيوم' },
      uae,
      care,
    ],
    badges: ['Potassium nitrate', 'Made in UAE', '25 kg'],
    stat: { type: 'npk', n: 13, p: 0, k: 46, suffix: '' },
  },
  {
    id: 'optimal',
    image: 'optimal.webp',
    width: 1199,
    height: 1400,
    alt: {
      en: 'Optimal granular NPK 18-18-18+TE, 25 kg bag',
      ar: 'كيس أوبتيمال سماد حبيبي NPK 18-18-18+TE وزن 25 كغ',
    },
    name: { en: 'Optimal granular NPK', ar: 'أوبتيمال سماد حبيبي' },
    grade: '18-18-18+TE',
    group: 'granular',
    groupLabel: { en: 'Granular NPK', ar: 'سماد حبيبي' },
    mode: 'pack',
    theme: 'ink',
    form: { en: 'Granular NPK', ar: 'سماد حبيبي NPK' },
    pack: { en: '25 kg', ar: '25 كغ' },
    summary: {
      en: 'A granular NPK. The bag is printed 18-18-18+TE: a balanced nitrogen, phosphorus and potassium grade with trace elements.',
      ar: 'سماد حبيبي. الكيس مطبوع عليه 18-18-18+TE: درجة متوازنة من النيتروجين والفوسفور والبوتاسيوم مع عناصر صغرى.',
    },
    meaning: {
      en: 'The bag reads Optimal granular NPK, 18-18-18+TE, with the Arabic name أوبتيمال. The three numbers are the nitrogen, phosphorus and potassium grade, plus trace elements. Net weight 25 kg. The pack also carries “Premium quality goods.”',
      ar: 'الكيس يحمل أوبتيمال سماد حبيبي، 18-18-18+TE. الأرقام الثلاثة هي درجة النيتروجين والفوسفور والبوتاسيوم، مع عناصر صغرى. الوزن الصافي 25 كغ. وتظهر على العبوة عبارة منتج عالي الجودة.',
    },
    claims: [
      { en: 'Optimal granular NPK', ar: 'أوبتيمال سماد حبيبي' },
      { en: '18-18-18+TE', ar: '18-18-18+TE' },
      { en: 'Premium quality goods', ar: 'منتج عالي الجودة' },
      { en: '25 kg', ar: '25 كغ' },
    ],
    badges: ['Granular', '18-18-18+TE', '25 kg'],
    stat: { type: 'npk', n: 18, p: 18, k: 18, suffix: '+TE' },
  },
  {
    id: 'farmer',
    image: 'farmer.webp',
    width: 1199,
    height: 1400,
    alt: {
      en: 'Farmer NPK 20-20-20+TE water soluble fertiliser, 25 kg bag, with BASF and ASTRACHEM marks',
      ar: 'كيس فارمر NPK 20-20-20+TE سماد ذائب وزن 25 كغ مع علامتي BASF وASTRACHEM',
    },
    name: { en: 'Farmer NPK', ar: 'فارمر NPK' },
    grade: '20-20-20+TE',
    group: 'soluble',
    groupLabel: { en: 'Water soluble', ar: 'ذائب في الماء' },
    mode: 'pack',
    theme: 'ink',
    form: { en: '100% water soluble fertiliser', ar: 'سماد ذائب في الماء 100%' },
    pack: { en: '25 kg', ar: '25 كغ' },
    summary: {
      en: 'Printed as 100% water soluble fertiliser, grade 20-20-20+TE. The bag carries the BASF and ASTRACHEM marks.',
      ar: 'مطبوع كسماد ذائب في الماء 100%، الدرجة 20-20-20+TE. يحمل الكيس علامتي BASF وASTRACHEM.',
    },
    meaning: {
      en: 'The front of the bag reads Farmer NPK, 100% water soluble fertiliser, Growing Prosperity, and 20-20-20+TE. The three numbers are the nitrogen, phosphorus and potassium grade, plus trace elements. Net weight 25 kg. BASF and ASTRACHEM marks are printed on the pack.',
      ar: 'واجهة الكيس تحمل فارمر NPK، وسماداً ذائباً في الماء 100%، وعبارة Growing Prosperity، والدرجة 20-20-20+TE. الأرقام الثلاثة هي درجة النيتروجين والفوسفور والبوتاسيوم، مع عناصر صغرى. الوزن الصافي 25 كغ. وتظهر علامتا BASF وASTRACHEM على العبوة.',
    },
    claims: [
      { en: '100% water soluble fertiliser', ar: 'سماد ذائب في الماء 100%' },
      { en: 'Growing Prosperity', ar: 'Growing Prosperity' },
      { en: '20-20-20+TE', ar: '20-20-20+TE' },
      { en: 'BASF', ar: 'BASF' },
      { en: 'ASTRACHEM', ar: 'ASTRACHEM' },
      { en: 'Net weight 25 kg', ar: 'الوزن الصافي 25 كغ' },
    ],
    badges: ['Water soluble', 'BASF', 'ASTRACHEM', '25 kg'],
    stat: { type: 'npk', n: 20, p: 20, k: 20, suffix: '+TE' },
    related: {
      id: 'agri-20',
      label: {
        en: 'Also see the AGRICOOP 20-20-20+TE bag',
        ar: 'انظر أيضاً كيس أجريكوب 20-20-20+TE',
      },
    },
  },
  {
    id: 'palm',
    image: 'palm.webp',
    width: 1199,
    height: 1400,
    alt: {
      en: 'Palm Secrets organic mineral fertiliser 12-6-24+6Ha+2MgO+SC+TE, 25 kg bag',
      ar: 'كيس بالم سيكرتس سماد عضوي معدني 12-6-24+6Ha+2MgO+SC+TE وزن 25 كغ',
    },
    name: { en: 'Palm Secrets', ar: 'Palm Secrets' },
    grade: '12-6-24+6Ha+2MgO+SC+TE',
    group: 'palm',
    groupLabel: { en: 'Palm nutrition', ar: 'تغذية النخيل' },
    mode: 'clear',
    theme: 'palm',
    scene: 'dark-fronds.webp',
    form: { en: 'Organic mineral fertiliser', ar: 'سماد عضوي معدني' },
    pack: { en: '25 kg', ar: '25 كغ' },
    summary: {
      en: 'A palm composting grade. The bag is printed 12-6-24+6Ha+2MgO+SC+TE and describes a full range of major and minor elements plus organic materials.',
      ar: 'درجة سماد للنخيل. الكيس مطبوع عليه 12-6-24+6Ha+2MgO+SC+TE ويصف مجموعة من العناصر الكبرى والصغرى مع مواد عضوية.',
    },
    meaning: {
      en: 'The printed grade is 12-6-24+6Ha+2MgO+SC+TE. The sentence on the bag calls it a composting specialist for the palm tree, to provide a full range of major and minor elements and organic materials. It is labelled an organic mineral fertiliser, with ASTRACHEM and Certified quality marks. Net weight 25 kg.',
      ar: 'الدرجة المطبوعة هي 12-6-24+6Ha+2MgO+SC+TE. العبارة على الكيس تصفه كمختص في تسميد النخلة لتوفير مجموعة من العناصر الكبرى والصغرى والمواد العضوية. وهو مذكور كسماد عضوي معدني، مع علامتي ASTRACHEM والجودة المعتمدة. الوزن الصافي 25 كغ.',
    },
    claims: [
      {
        en: 'Composting specialist for the palm tree to provide a full range of major and minor elements and organic materials',
        ar: 'مختص بتسميد النخلة لتوفير مجموعة كاملة من العناصر الكبرى والصغرى والمواد العضوية',
      },
      { en: 'Organic mineral fertiliser', ar: 'سماد عضوي معدني' },
      { en: '12-6-24+6Ha+2MgO+SC+TE', ar: '12-6-24+6Ha+2MgO+SC+TE' },
      { en: 'ASTRACHEM', ar: 'ASTRACHEM' },
      { en: 'Certified quality', ar: 'جودة معتمدة' },
      { en: 'Net weight 25 kg', ar: 'الوزن الصافي 25 كغ' },
    ],
    badges: ['Organic mineral', 'ASTRACHEM', 'Certified quality', '25 kg'],
    stat: { type: 'npk', n: 12, p: 6, k: 24, suffix: '+6Ha+2MgO+SC+TE' },
  },
  {
    id: 'sapro-1',
    image: 'saprogro-1l.webp',
    width: 825,
    height: 1100,
    alt: {
      en: 'SaproGro sapropel biostimulant, 1 litre bottle, makes 400 litres',
      ar: 'زجاجة سابروغرو منشط حيوي من السابروبيل، 1 لتر، تكفي لـ 400 لتر',
    },
    name: { en: 'SaproGro 1 L', ar: 'سابروغرو 1 لتر' },
    grade: 'Sapropel biostimulant',
    group: 'biostimulant',
    groupLabel: { en: 'Biostimulant', ar: 'منشط حيوي' },
    mode: 'lineup',
    theme: 'ink',
    form: { en: 'Sapropel biostimulant', ar: 'منشط حيوي بالسابروبيل' },
    pack: { en: '1 L', ar: '1 لتر' },
    origin: eu,
    yield: { en: 'MAKES 400 LITRE', ar: 'MAKES 400 LITRE' },
    summary: {
      en: 'The 1 L bottle in the SaproGro line. Label: sapropel biostimulant, makes 400 litres, with ECOCERT Inputs and an organic mark.',
      ar: 'زجاجة 1 لتر من سلسلة سابروغرو. الملصق: منشط حيوي بالسابروبيل، يكفي لـ 400 لتر، مع ECOCERT Inputs وعلامة عضوي.',
    },
    meaning: {
      en: 'SaproGro is labelled a sapropel biostimulant. This bottle is 1 L and the badge reads MAKES 400 LITRE. Claims printed on the label: restores soil fertility, boosts plant immunity, active 12 times longer, and +40 natural elements. Marks include Made in EU, ECOCERT Inputs, and عضوي.',
      ar: 'سابروغرو مذكور كمنشط حيوي بالسابروبيل. هذه الزجاجة 1 لتر والشارة تحمل MAKES 400 LITRE. العبارات المطبوعة: يعيد خصوبة التربة، يعزز مناعة النباتات، نشط لمدة أطول 12 مرة، وأكثر من 40 عنصراً طبيعياً. ومن العلامات: صنع في الاتحاد الأوروبي، وECOCERT Inputs، وعضوي.',
    },
    claims: [
      { en: 'Restores soil fertility', ar: 'يعيد خصوبة التربة' },
      { en: 'Boosts plant immunity', ar: 'يعزز مناعة النباتات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: '+40 natural elements', ar: 'أكثر من 40 عنصراً طبيعياً' },
      { en: 'MAKES 400 LITRE', ar: 'MAKES 400 LITRE' },
      eu,
      { en: 'ECOCERT Inputs', ar: 'ECOCERT Inputs' },
      { en: 'عضوي', ar: 'عضوي' },
    ],
    badges: ['ECOCERT Inputs', 'Made in EU', 'عضوي', '1 L'],
    stat: { type: 'volume', n: 1, unit: 'L' },
  },
  {
    id: 'sapro-5',
    image: 'saprogro-5l.webp',
    width: 825,
    height: 1100,
    alt: {
      en: 'SaproGro sapropel biostimulant, 5 litre jerrycan, makes 2000 litres',
      ar: 'عبوة سابروغرو 5 لتر، منشط حيوي من السابروبيل، تكفي لـ 2000 لتر',
    },
    name: { en: 'SaproGro 5 L', ar: 'سابروغرو 5 لتر' },
    grade: 'Sapropel biostimulant',
    group: 'biostimulant',
    groupLabel: { en: 'Biostimulant', ar: 'منشط حيوي' },
    mode: 'lineup',
    theme: 'ink',
    form: { en: 'Sapropel biostimulant', ar: 'منشط حيوي بالسابروبيل' },
    pack: { en: '5 L', ar: '5 لتر' },
    origin: eu,
    yield: { en: 'MAKES 2000 LITRES', ar: 'MAKES 2000 LITRES' },
    summary: {
      en: 'The 5 L jerrycan. Same sapropel biostimulant, with the badge MAKES 2000 LITRES.',
      ar: 'العبوة 5 لتر. نفس المنشط الحيوي من السابروبيل، والشارة MAKES 2000 LITRES.',
    },
    meaning: {
      en: 'The 5 L pack is labelled SaproGro sapropel biostimulant and MAKES 2000 LITRES. Printed claims: restores soil fertility, boosts plant immunity, active 12 times longer, and +40 natural elements. Marks include Made in EU, ECOCERT Inputs, and عضوي.',
      ar: 'عبوة 5 لتر تحمل سابروغرو منشط حيوي بالسابروبيل وشارة MAKES 2000 LITRES. العبارات المطبوعة: يعيد خصوبة التربة، يعزز مناعة النبات، نشط لمدة أطول 12 مرة، وأكثر من 40 عنصراً طبيعياً. ومن العلامات: صنع في الاتحاد الأوروبي، وECOCERT Inputs، وعضوي.',
    },
    claims: [
      { en: 'Restores soil fertility', ar: 'يعيد خصوبة التربة' },
      { en: 'Boosts plant immunity', ar: 'يعزز مناعة النبات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: '+40 natural elements', ar: 'أكثر من 40 عنصراً طبيعياً' },
      { en: 'MAKES 2000 LITRES', ar: 'MAKES 2000 LITRES' },
      eu,
      { en: 'ECOCERT Inputs', ar: 'ECOCERT Inputs' },
      { en: 'عضوي', ar: 'عضوي' },
    ],
    badges: ['ECOCERT Inputs', 'Made in EU', 'عضوي', '5 L'],
    stat: { type: 'volume', n: 5, unit: 'L' },
  },
  {
    id: 'sapro-20',
    image: 'saprogro-20l.webp',
    width: 1200,
    height: 1089,
    alt: {
      en: 'SaproGro sapropel biostimulant, 20 litre jerrycan, makes 8000 litres',
      ar: 'عبوة سابروغرو 20 لتراً، منشط حيوي من السابروبيل، تكفي لـ 8000 لتر',
    },
    name: { en: 'SaproGro 20 L', ar: 'سابروغرو 20 لتراً' },
    grade: 'Sapropel biostimulant',
    group: 'biostimulant',
    groupLabel: { en: 'Biostimulant', ar: 'منشط حيوي' },
    mode: 'lineup',
    theme: 'ink',
    form: { en: 'Sapropel biostimulant', ar: 'منشط حيوي بالسابروبيل' },
    pack: { en: '20 L', ar: '20 لتراً' },
    origin: eu,
    yield: { en: 'MAKES 8000 LITRES', ar: 'MAKES 8000 LITRES' },
    summary: {
      en: 'The 20 L jerrycan closes the size line. The badge reads MAKES 8000 LITRES.',
      ar: 'عبوة 20 لتراً تكمل سلسلة الأحجام. الشارة تحمل MAKES 8000 LITRES.',
    },
    meaning: {
      en: 'The 20 L pack is labelled SaproGro sapropel biostimulant and MAKES 8000 LITRES. The English lines on this can read: increases soil fertility, enhance plant immunity, active 12 times longer, and +40 natural elements. Marks include Made in EU, ECOCERT Inputs, and عضوي.',
      ar: 'عبوة 20 لتراً تحمل سابروغرو منشط حيوي بالسابروبيل وشارة MAKES 8000 LITRES. العبارات العربية على الملصق: يعيد خصوبة التربة، يعزز مناعة النباتات، نشط لمدة أطول 12 مرة، وأكثر من 40 عنصراً طبيعياً. ومن العلامات: صنع في الاتحاد الأوروبي، وECOCERT Inputs، وعضوي.',
    },
    claims: [
      { en: 'Increases soil fertility', ar: 'يعيد خصوبة التربة' },
      { en: 'Enhance plant immunity', ar: 'يعزز مناعة النباتات' },
      { en: 'Active 12 times longer', ar: 'نشط لمدة أطول 12 مرة' },
      { en: '+40 natural elements', ar: 'أكثر من 40 عنصراً طبيعياً' },
      { en: 'MAKES 8000 LITRES', ar: 'MAKES 8000 LITRES' },
      eu,
      { en: 'ECOCERT Inputs', ar: 'ECOCERT Inputs' },
      { en: 'عضوي', ar: 'عضوي' },
    ],
    badges: ['ECOCERT Inputs', 'Made in EU', 'عضوي', '20 L'],
    stat: { type: 'volume', n: 20, unit: 'L' },
  },
  {
    id: 'alpha',
    image: 'alpha.webp',
    width: 720,
    height: 1280,
    alt: {
      en: 'ALPHA PK+ 0-45-55+TE liquid fertiliser bottle with an orange cap',
      ar: 'زجاجة ألفا PK+ 0-45-55+TE سماد سائل بغطاء برتقالي',
    },
    name: { en: 'ALPHA PK+ 0-45-55+TE', ar: 'ألفا PK+ 0-45-55+TE' },
    grade: '0-45-55+TE',
    group: 'liquid',
    groupLabel: { en: 'Liquid nutrition', ar: 'تغذية سائلة' },
    mode: 'pack',
    theme: 'ink',
    form: { en: 'Liquid PK', ar: 'سماد سائل PK' },
    pack: { en: '1 L', ar: '1 لتر' },
    summary: {
      en: 'A liquid PK. The bottle reads ALPHA PK+0-45-55+TE w/v (Liquid): no nitrogen in the grade, high phosphorus and potassium, plus trace elements.',
      ar: 'سماد سائل PK. الزجاجة تحمل ALPHA PK+0-45-55+TE وزن/حجم (سائل): بلا نيتروجين في الدرجة، مع فوسفور وبوتاسيوم مرتفعين، وعناصر صغرى.',
    },
    meaning: {
      en: 'The label reads ALPHA PK+0-45-55+TE w/v (Liquid), with the Arabic name ألفا. The printed grade has no nitrogen, then phosphorus 45 and potassium 55, plus trace elements. w/v means the grade is given by weight to volume. ROBINA and Agrifert marks are on the bottle. Shown pack: 1 L.',
      ar: 'الملصق يحمل ALPHA PK+0-45-55+TE وزن/حجم (سائل)، والاسم ألفا. الدرجة المطبوعة بلا نيتروجين، ثم فوسفور 45 وبوتاسيوم 55، مع عناصر صغرى. وزن/حجم يعني أن الدرجة محسوبة وزناً إلى حجم. وتظهر علامتا ROBINA وAgrifert على الزجاجة. العبوة المعروضة: 1 لتر.',
    },
    claims: [
      { en: 'ALPHA PK+0-45-55+TE w/v (Liquid)', ar: 'ألفا PK+0-45-55+TE (سائل)' },
      { en: 'ROBINA', ar: 'ROBINA' },
      { en: 'Agrifert', ar: 'Agrifert' },
      { en: '1 L bottle', ar: 'زجاجة 1 لتر' },
    ],
    badges: ['Liquid', 'ROBINA', 'Agrifert', '1 L'],
    stat: { type: 'npk', n: 0, p: 45, k: 55, suffix: '+TE' },
  },
]

export const filters: { id: 'all' | Group; label: Copy }[] = [
  { id: 'all', label: { en: 'All ten', ar: 'العشر' } },
  { id: 'own', label: { en: 'AGRICOOP', ar: 'أجريكوب' } },
  { id: 'granular', label: { en: 'Granular', ar: 'حبيبي' } },
  { id: 'soluble', label: { en: 'Water soluble', ar: 'ذائب' } },
  { id: 'palm', label: { en: 'Palm', ar: 'النخيل' } },
  { id: 'biostimulant', label: { en: 'Biostimulant', ar: 'منشط حيوي' } },
  { id: 'liquid', label: { en: 'Liquid', ar: 'سائل' } },
]

export const chapters: { id: string; label: Copy }[] = [
  { id: 'land', label: { en: 'Land', ar: 'الأرض' } },
  { id: 'cooperative', label: { en: 'Cooperative', ar: 'الجمعية' } },
  { id: 'journey', label: { en: 'Soil to harvest', ar: 'من التربة' } },
  { id: 'products', label: { en: 'Products', ar: 'المنتجات' } },
  { id: 'categories', label: { en: 'Categories', ar: 'الفئات' } },
  { id: 'herd', label: { en: 'The herd', ar: 'القطيع' } },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'farms', label: { en: 'Farms', ar: 'المزارع' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
]

export const nav = [
  { id: 'cooperative', label: { en: 'The cooperative', ar: 'الجمعية' } },
  { id: 'products', label: { en: 'Products', ar: 'المنتجات' } },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
]

export const mission: Copy = {
  en: 'Founded in 2011 as a public-benefit cooperative, we exist to grow the spirit of cooperation between our members and shareholders, and to improve their economic and social wellbeing in line with the laws of the UAE.',
  ar: 'تأسست الجمعية عام 2011 كجهة نفع عام، لتنمية روح التعاون بين الأعضاء والمساهمين، وتحسين أوضاعهم الاقتصادية والاجتماعية وفق قوانين دولة الإمارات.',
}

export const facts: { title: Copy; body: Copy }[] = [
  {
    title: { en: 'Production inputs', ar: 'مدخلات الإنتاج' },
    body: {
      en: 'Organic, chemical and compound fertilisers, seeds and plant nutrients.',
      ar: 'أسمدة عضوية وكيماوية ومركبة، بذور ومغذيات للنبات.',
    },
  },
  {
    title: { en: 'Animal feed', ar: 'الأعلاف' },
    body: {
      en: 'Green and dry fodder and concentrated feed grains for cattle, sheep and poultry.',
      ar: 'أعلاف خضراء وجافة وحبوب علفية مركزة للأبقار والأغنام والدواجن.',
    },
  },
  {
    title: { en: 'Technical advice', ar: 'استشارات فنية' },
    body: {
      en: 'Technical consultation in agricultural and livestock production.',
      ar: 'استشارات فنية في الإنتاج الزراعي والحيواني.',
    },
  },
]

export const beats: {
  id: string
  num: string
  title: Copy
  body: Copy
  image: string
  imageAlt: Copy
  pack?: { image: string; alt: Copy; frame: 'plate' | 'photo'; width: number; height: number }
}[] = [
  {
    id: 'soil',
    num: '01',
    title: { en: 'Soil', ar: 'التربة' },
    body: {
      en: 'Soil conditioners and biostimulants for ground that has to hold water and feed a crop. SaproGro, a sapropel biostimulant, is one pack from this shelf.',
      ar: 'مصلحات للتربة ومنشطات حيوية لأرض تحتاج أن تحتفظ بالماء وتغذي المحصول. سابروغرو، منشط من السابروبيل، إحدى عبوات هذا الرف.',
    },
    image: 'hands-soil.webp',
    imageAlt: { en: 'Illustrative close-up of hands holding soil', ar: 'مشهد توضيحي لأيدٍ تحمل تربة' },
    pack: {
      image: 'saprogro-1l.webp',
      alt: { en: 'SaproGro 1 litre bottle', ar: 'زجاجة سابروغرو 1 لتر' },
      frame: 'plate',
      width: 825,
      height: 1100,
    },
  },
  {
    id: 'seed',
    num: '02',
    title: { en: 'Seed', ar: 'البذرة' },
    body: {
      en: 'Vegetable and field-crop seeds chosen for our climate.',
      ar: 'بذور خضروات ومحاصيل حقلية مختارة لمناخنا.',
    },
    image: 'seeds.webp',
    imageAlt: { en: 'Illustrative close-up of seeds', ar: 'مشهد توضيحي لبذور' },
  },
  {
    id: 'nutrition',
    num: '03',
    title: { en: 'Nutrition', ar: 'التغذية' },
    body: {
      en: 'NPK grades with trace elements, beside the irrigation. The AGRICOOP 20-20-20+TE bag is one example from the cooperative’s own range.',
      ar: 'درجات NPK مع العناصر الصغرى، إلى جانب الري. كيس أجريكوب 20-20-20+TE مثال من نطاق الجمعية.',
    },
    image: 'irrigation.webp',
    imageAlt: { en: 'Illustrative irrigation lines in a field', ar: 'مشهد توضيحي لخطوط ري في حقل' },
    pack: {
      image: 'agricoop-20.webp',
      alt: { en: 'AGRICOOP 20-20-20+TE 25 kg bag', ar: 'كيس أجريكوب 20-20-20+TE وزن 25 كغ' },
      frame: 'photo',
      width: 960,
      height: 1200,
    },
  },
  {
    id: 'harvest',
    num: '04',
    title: { en: 'Harvest', ar: 'الحصاد' },
    body: {
      en: 'Crop and date-palm protection, all the way to harvest.',
      ar: 'وقاية للمحاصيل ونخيل التمر حتى موسم الحصاد.',
    },
    image: 'dates.webp',
    imageAlt: { en: 'Illustrative ripe dates on a palm', ar: 'مشهد توضيحي لتمر ناضج على نخلة' },
  },
]

export const categories: { num: string; title: Copy; body: Copy; image: string; alt: Copy }[] = [
  {
    num: '01',
    title: { en: 'Pesticides', ar: 'مبيدات' },
    body: { en: 'Insecticides, fungicides and herbicides', ar: 'مبيدات حشرية وفطرية ومبيدات حشائش' },
    image: 'advisory.webp',
    alt: { en: 'Illustrative scene of agricultural advice', ar: 'مشهد توضيحي لاستشارة زراعية' },
  },
  {
    num: '02',
    title: { en: 'Seeds', ar: 'بذور' },
    body: {
      en: 'Cucumber, tomato, okra and other vegetable seeds',
      ar: 'بذور الخيار والطماطم والبامية وغيرها من الخضروات',
    },
    image: 'seeds.webp',
    alt: { en: 'Illustrative seeds', ar: 'بذور توضيحية' },
  },
  {
    num: '03',
    title: { en: 'Fertilisers', ar: 'أسمدة' },
    body: { en: 'NPK compounds, MAP, MKP and organic manure', ar: 'مركبات NPK وMAP وMKP والأسمدة العضوية' },
    image: 'fertilizer.webp',
    alt: { en: 'Illustrative fertiliser granules', ar: 'حبيبات سماد توضيحية' },
  },
  {
    num: '04',
    title: { en: 'Nutrients', ar: 'مغذيات' },
    body: { en: 'Liquid and soluble nutrients, EM products', ar: 'مغذيات سائلة وقابلة للذوبان ومنتجات EM' },
    image: 'irrigation.webp',
    alt: { en: 'Illustrative irrigation', ar: 'ري توضيحي' },
  },
  {
    num: '05',
    title: { en: 'Tools & equipment', ar: 'أدوات ومعدات' },
    body: { en: 'Hoses, sprayers and date palm weevil traps', ar: 'خراطيم ومرشات ومصائد سوسة النخيل' },
    image: 'tools.webp',
    alt: { en: 'Illustrative farm tools', ar: 'أدوات مزرعة توضيحية' },
  },
  {
    num: '06',
    title: { en: 'Sheep & cattle feed', ar: 'أعلاف أغنام وأبقار' },
    body: {
      en: 'Sheep and ruminant feed, including Himlan pellet 25 kg',
      ar: 'أعلاف الأغنام والمجترات، ومنها علف الحملان بيليت 25 كغ',
    },
    image: 'livestock.webp',
    alt: { en: 'Illustrative sheep and cattle', ar: 'أغنام وأبقار، مشهد توضيحي' },
  },
  {
    num: '07',
    title: { en: 'Poultry & birds feed', ar: 'أعلاف دواجن وطيور' },
    body: { en: 'Broiler and layer feed', ar: 'أعلاف الدجاج اللاحم والبياض' },
    image: 'poultry.webp',
    alt: { en: 'Illustrative poultry', ar: 'دواجن، مشهد توضيحي' },
  },
  {
    num: '08',
    title: { en: 'Feed grains', ar: 'حبوب علفية' },
    body: { en: 'Barley, crushed maize and mixed grains', ar: 'الشعير والذرة المجروشة والحبوب المخلوطة' },
    image: 'grains.webp',
    alt: { en: 'Illustrative feed grains', ar: 'حبوب علفية توضيحية' },
  },
]

export const services: { num: string; title: Copy; body: Copy }[] = [
  {
    num: '01',
    title: { en: 'Technical advice', ar: 'استشارات فنية' },
    body: {
      en: 'Technical consultation in agricultural and livestock production.',
      ar: 'استشارات فنية في الإنتاج الزراعي والحيواني.',
    },
  },
  {
    num: '02',
    title: { en: 'Orders on WhatsApp', ar: 'الطلب عبر واتساب' },
    body: {
      en: 'Message us on WhatsApp to ask about products and place an order.',
      ar: 'راسلنا على واتساب لطلب المنتجات والاستفسار عنها.',
    },
  },
  {
    num: '03',
    title: { en: 'Cooperative membership', ar: 'عضوية الجمعية' },
    body: {
      en: 'A member-owned cooperative that grows cooperation and improves members’ wellbeing.',
      ar: 'جمعية مملوكة للأعضاء لتنمية روح التعاون وتحسين أوضاعهم.',
    },
  },
  {
    num: '04',
    title: { en: 'Visit us in Al Digdaga', ar: 'زيارة الجمعية' },
    body: {
      en: 'Everything farmers and livestock keepers need, in one place.',
      ar: 'كل احتياجات المزارعين ومربي الحلال في مكان واحد.',
    },
  },
]

export const gallery: { image: string; alt: Copy; width: number; height: number }[] = [
  { image: 'dates.webp', width: 864, height: 1152, alt: { en: 'Illustrative ripe dates', ar: 'تمر ناضج، مشهد توضيحي' } },
  { image: 'hands-soil.webp', width: 1152, height: 864, alt: { en: 'Illustrative hands in soil', ar: 'أيدٍ في التربة، مشهد توضيحي' } },
  { image: 'tools.webp', width: 1152, height: 864, alt: { en: 'Illustrative hand tools', ar: 'أدوات يدوية، مشهد توضيحي' } },
  { image: 'aerial.webp', width: 1280, height: 720, alt: { en: 'Illustrative aerial fields', ar: 'حقول من الجو، مشهد توضيحي' } },
  { image: 'irrigation.webp', width: 1152, height: 864, alt: { en: 'Illustrative irrigation', ar: 'ري، مشهد توضيحي' } },
  { image: 'advisory.webp', width: 1152, height: 864, alt: { en: 'Illustrative farm conversation', ar: 'حديث في المزرعة، مشهد توضيحي' } },
  { image: 'seeds.webp', width: 1024, height: 1024, alt: { en: 'Illustrative seeds', ar: 'بذور، مشهد توضيحي' } },
  { image: 'fertilizer.webp', width: 1024, height: 1024, alt: { en: 'Illustrative fertiliser', ar: 'سماد، مشهد توضيحي' } },
  { image: 'fodder.webp', width: 1152, height: 864, alt: { en: 'Illustrative green fodder', ar: 'علف أخضر، مشهد توضيحي' } },
]

export const interests: { value: string; label: Copy }[] = [
  { value: 'Fertilisers', label: { en: 'Fertilisers', ar: 'الأسمدة' } },
  { value: 'Biostimulants', label: { en: 'Biostimulants', ar: 'المنشطات الحيوية' } },
  { value: 'Seeds', label: { en: 'Seeds', ar: 'البذور' } },
  { value: 'Animal feed', label: { en: 'Animal feed', ar: 'الأعلاف' } },
  { value: 'Tools', label: { en: 'Tools & equipment', ar: 'الأدوات والمعدات' } },
  { value: 'Membership', label: { en: 'Membership', ar: 'العضوية' } },
  { value: 'Other', label: { en: 'Something else', ar: 'أمر آخر' } },
]

export const privacySections: { title: Copy; body: Copy }[] = [
  {
    title: { en: 'Who we are', ar: 'من نحن' },
    body: {
      en: 'AGRICOOP – RAK Cooperative Agricultural (جمعية رأس الخيمة التعاونية الزراعية), E18, Al Digdaga, Ras Al Khaimah, UAE. Phone +971 7 246 2828. Email info@rakagriculture.com.',
      ar: 'أجريكوب – جمعية رأس الخيمة التعاونية الزراعية، E18، الدقداقة، رأس الخيمة، الإمارات العربية المتحدة. الهاتف +971 7 246 2828. البريد info@rakagriculture.com.',
    },
  },
  {
    title: { en: 'This page is a draft', ar: 'هذه الصفحة مسودة' },
    body: {
      en: 'This text is a draft so the cooperative has a stable public address for review, including for Meta and WhatsApp Business. It is not the cooperative’s approved privacy policy until the cooperative says so.',
      ar: 'هذا النص مسودة كي يكون للجمعية عنوان عام ثابت للمراجعة، بما في ذلك لمتطلبات ميتا وواتساب للأعمال. وليس سياسة الخصوصية المعتمدة للجمعية إلى أن تعتمدها.',
    },
  },
  {
    title: { en: 'This preview website', ar: 'موقع المعاينة هذا' },
    body: {
      en: 'The site is a static preview. The enquiry form does not send messages to a server or a CRM. It opens WhatsApp with the words you typed, on your own device. If a popup is blocked, use the link shown after you submit.',
      ar: 'الموقع معاينة ثابتة. نموذج الاستفسار لا يرسل الرسائل إلى خادم أو نظام إدارة. إنه يفتح واتساب بالنص الذي كتبته، على جهازك. إذا حُجب الإطار المنبثق، استخدم الرابط الذي يظهر بعد الإرسال.',
    },
  },
  {
    title: { en: 'What is stored on your device', ar: 'ما يُحفظ على جهازك' },
    body: {
      en: 'The site does not set tracking cookies. Your language choice may be saved in local storage on your device so the next visit opens in the same language. You can clear it in your browser.',
      ar: 'لا يضع الموقع ملفات تتبّع. قد يُحفظ اختيار اللغة في التخزين المحلي على جهازك لتُفتح الزيارة التالية باللغة نفسها. يمكنك مسحه من المتصفح.',
    },
  },
  {
    title: { en: 'When you contact us', ar: 'عندما تتواصل معنا' },
    body: {
      en: 'If you email, phone, or message on WhatsApp, we receive what you choose to send. Those services have their own privacy terms. Please do not send passwords, identity documents, or payment card numbers through the form.',
      ar: 'إذا راسلتنا بالبريد أو الهاتف أو واتساب، فإننا نستلم ما تختار إرساله. ولتلك الخدمات شروط خصوصية خاصة بها. يرجى عدم إرسال كلمات المرور أو وثائق الهوية أو أرقام بطاقات الدفع عبر النموذج.',
    },
  },
  {
    title: { en: 'Links that leave this site', ar: 'روابط تغادر هذا الموقع' },
    body: {
      en: 'WhatsApp, maps, and social profiles open outside this website. What happens there is covered by those services, not by this draft.',
      ar: 'واتساب والخرائط وحسابات التواصل تفتح خارج هذا الموقع. وما يجري هناك يخضع لتلك الخدمات، لا لهذه المسودة.',
    },
  },
  {
    title: { en: 'Ask a privacy question', ar: 'سؤال عن الخصوصية' },
    body: {
      en: 'Write to info@rakagriculture.com. This draft can be replaced when the cooperative publishes its approved policy at this same address.',
      ar: 'راسلوا info@rakagriculture.com. يمكن استبدال هذه المسودة عندما تنشر الجمعية سياستها المعتمدة على هذا العنوان نفسه.',
    },
  },
]
