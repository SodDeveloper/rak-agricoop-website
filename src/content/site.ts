import type { Copy } from './types'

export const PHONE_TEL = '+97172462828'
export const PHONE_DISPLAY = '+971 7 246 2828'
export const WHATSAPP_NUMBER = '971543077936'
export const WHATSAPP_DISPLAY = '+971 54 307 7936'
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}`
export const EMAIL = 'info@rakagriculture.com'
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=E18%20Al%20Digdaga%20Ras%20Al%20Khaimah%20UAE'

export const social = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ras-alkhaimah-agricultural-co-operative-society',
  },
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/342853923534973' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/rakagriccoop/' },
] as const

export const name = {
  short: { en: 'AGRICOOP', ar: 'أجريكوب' },
  full: { en: 'RAK Cooperative Agricultural', ar: 'جمعية رأس الخيمة التعاونية الزراعية' },
  legal: {
    en: 'Ras Al Khaimah Cooperative Agricultural Society',
    ar: 'جمعية رأس الخيمة التعاونية الزراعية',
  },
}

export const address: Copy = {
  en: 'E18, Al Digdaga, Ras Al Khaimah, United Arab Emirates',
  ar: 'E18، الدقداقة، رأس الخيمة، الإمارات العربية المتحدة',
}

export type ChapterId =
  | 'land'
  | 'cooperative'
  | 'soil'
  | 'grade'
  | 'products'
  | 'shelf'
  | 'farm'
  | 'services'
  | 'contact'

export const chapters: { id: ChapterId; label: Copy }[] = [
  { id: 'land', label: { en: 'The land', ar: 'الأرض' } },
  { id: 'cooperative', label: { en: 'The cooperative', ar: 'الجمعية' } },
  { id: 'soil', label: { en: 'Into the soil', ar: 'إلى عمق التربة' } },
  { id: 'grade', label: { en: 'Reading a grade', ar: 'قراءة الدرجة' } },
  { id: 'products', label: { en: 'Ten packs', ar: 'عشر عبوات' } },
  { id: 'shelf', label: { en: 'The full shelf', ar: 'الرف الكامل' } },
  { id: 'farm', label: { en: 'The whole farm', ar: 'المزرعة كاملة' } },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
]

export const nav: { id: ChapterId; label: Copy }[] = [
  { id: 'cooperative', label: { en: 'Cooperative', ar: 'الجمعية' } },
  { id: 'soil', label: { en: 'Soil science', ar: 'علم التربة' } },
  { id: 'products', label: { en: 'Products', ar: 'المنتجات' } },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
]

export const hero = {
  eyebrow: { en: 'Ras Al Khaimah · United Arab Emirates', ar: 'رأس الخيمة · الإمارات العربية المتحدة' },
  lineA: { en: 'Agricultural expertise,', ar: 'الخبرة الزراعية' },
  lineB: { en: 'serving our community.', ar: 'لخدمة مجتمعنا' },
  side: {
    en: 'From the Hajar foothills to the palm groves of Al Digdaga.',
    ar: 'من سفوح جبال الحجر إلى بساتين النخيل في الدقداقة.',
  },
  lead: {
    en: 'Everything a farm and its livestock need, in one cooperative: fertilisers, seeds, crop protection, feed and equipment, backed by technical advice.',
    ar: 'كل ما يحتاجه المزارع ومربي الحلال في مكان واحد: أسمدة، بذور، مبيدات، أعلاف، ومعدات، مع استشارات فنية.',
  },
  ctaPrimary: { en: 'See the ten packs', ar: 'شاهد العبوات العشر' },
  ctaSecondary: { en: 'Our story', ar: 'قصتنا' },
  cue: { en: 'Scroll to descend', ar: 'مرّر للنزول' },
  alt: {
    en: 'Date palms in rows beneath the Hajar mountains at golden hour (illustrative image)',
    ar: 'صفوف من النخيل تحت جبال الحجر في ضوء الغروب (صورة توضيحية)',
  },
}

export const cooperative = {
  eyebrow: { en: 'The cooperative · Founded 2011', ar: 'الجمعية · تأسست عام 2011' },
  titleA: { en: 'Owned by its members.', ar: 'مملوكة لأعضائها.' },
  titleB: { en: 'Rooted in Ras Al Khaimah.', ar: 'متجذّرة في رأس الخيمة.' },
  mission: {
    en: 'Founded in 2011 as a public-benefit cooperative, we exist to grow the spirit of cooperation between our members and shareholders, and to improve their economic and social wellbeing in line with the laws of the UAE.',
    ar: 'تأسست الجمعية عام 2011 كجهة نفع عام، لتنمية روح التعاون بين الأعضاء والمساهمين، وتحسين أوضاعهم الاقتصادية والاجتماعية وفق قوانين دولة الإمارات.',
  },
  facts: [
    {
      value: { en: '2011', ar: '2011' },
      label: { en: 'Founded as a public-benefit cooperative', ar: 'تأسست كجمعية نفع عام' },
    },
    {
      value: { en: 'Member-owned', ar: 'ملك الأعضاء' },
      label: { en: 'By its members and shareholders', ar: 'لأعضائها ومساهميها' },
    },
    {
      value: { en: 'Al Digdaga', ar: 'الدقداقة' },
      label: { en: 'E18, Ras Al Khaimah, UAE', ar: 'E18، رأس الخيمة، الإمارات' },
    },
  ],
  pillars: [
    {
      title: { en: 'Production inputs', ar: 'مدخلات الإنتاج' },
      body: {
        en: 'Organic, chemical and compound fertilisers, seeds, plant nutrients and soil conditioners.',
        ar: 'أسمدة عضوية وكيماوية ومركبة، وبذور، ومغذيات للنبات، ومحسّنات للتربة.',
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
  ],
  archAlt: {
    en: 'Palm grove beneath the mountains, framed in an arch (illustrative image)',
    ar: 'بستان نخيل تحت الجبال داخل إطار مقوّس (صورة توضيحية)',
  },
}

export type Callout = { title: Copy; body: Copy; tone: 'n' | 'p' | 'k' | 'te' | 'soil' }

export type Beat = {
  id: 'soil' | 'root' | 'nutrition' | 'harvest'
  num: string
  title: Copy
  headline: Copy
  body: Copy
  callouts: Callout[]
  product: { id: string; note: Copy }
  sample?: { image: string; alt: Copy; label: Copy }
}

export const descent = {
  eyebrow: { en: 'Chapter 03 · From soil to harvest', ar: 'الفصل 03 · من التربة إلى الحصاد' },
  titleA: { en: 'How good nutrition', ar: 'كيف تصل التغذية الجيدة' },
  titleB: { en: 'goes deep.', ar: 'إلى العمق.' },
  intro: {
    en: 'Follow one season downward: through living soil, along the roots, to the nutrients that come back up as fruit.',
    ar: 'تتبّع موسماً واحداً نحو الأسفل: عبر تربة حيّة، على امتداد الجذور، إلى العناصر التي تعود إلى الأعلى ثماراً.',
  },
  depth: { en: 'Depth', ar: 'العمق' },
  illustrative: { en: 'Illustrative cross-section', ar: 'مقطع توضيحي' },
  sampleLabel: { en: 'Sample', ar: 'عيّنة' },
  seeProduct: { en: 'See it in the spotlight', ar: 'شاهده في العرض' },
  strata: [
    { id: 'surface', y: 520, label: { en: 'Surface', ar: 'السطح' } },
    { id: 'topsoil', y: 560, label: { en: 'Topsoil', ar: 'التربة السطحية' } },
    { id: 'subsoil', y: 1380, label: { en: 'Subsoil', ar: 'التربة التحتية' } },
    { id: 'deep', y: 2320, label: { en: 'Deep layer', ar: 'الطبقة العميقة' } },
    { id: 'bedrock', y: 3120, label: { en: 'Bedrock', ar: 'الصخر الأم' } },
  ],
}

export const beats: Beat[] = [
  {
    id: 'soil',
    num: '01',
    title: { en: 'Soil', ar: 'التربة' },
    headline: { en: 'It starts below the surface.', ar: 'كل شيء يبدأ تحت السطح.' },
    body: {
      en: 'Healthy soil holds water, air and life. Conditioners and biostimulants help rebuild that structure, season after season.',
      ar: 'التربة الصحية تحتفظ بالماء والهواء والحياة. وتساعد المحسّنات والمنشطات الحيوية على إعادة بناء هذا التركيب موسماً بعد موسم.',
    },
    callouts: [
      {
        tone: 'soil',
        title: { en: 'Structure', ar: 'البنية' },
        body: {
          en: 'Crumbly soil lets air and water reach the roots.',
          ar: 'التربة المفككة تسمح للهواء والماء بالوصول إلى الجذور.',
        },
      },
      {
        tone: 'soil',
        title: { en: 'Life', ar: 'الحياة' },
        body: {
          en: 'Organic matter feeds the microbes that keep soil working.',
          ar: 'المادة العضوية تغذّي الكائنات الدقيقة التي تُبقي التربة نشطة.',
        },
      },
    ],
    product: {
      id: 'sapro-1',
      note: {
        en: 'Sapropel biostimulant. On the label: restores soil fertility.',
        ar: 'منشط حيوي بالسابروبيل. على الملصق: يعيد خصوبة التربة.',
      },
    },
    sample: {
      image: 'hands-soil',
      alt: {
        en: 'Hands holding dark soil with a seedling (illustrative image)',
        ar: 'يدان تحملان تربة داكنة وشتلة (صورة توضيحية)',
      },
      label: { en: 'Topsoil', ar: 'التربة السطحية' },
    },
  },
  {
    id: 'root',
    num: '02',
    title: { en: 'Root', ar: 'الجذر' },
    headline: { en: 'Roots reach for what the plant needs.', ar: 'الجذور تمتد نحو ما يحتاجه النبات.' },
    body: {
      en: 'Roots take up water and the nutrients dissolved in it. A strong root zone is where yield begins.',
      ar: 'تمتص الجذور الماء والعناصر الذائبة فيه. ومن منطقة جذور قوية يبدأ المحصول.',
    },
    callouts: [
      {
        tone: 'p',
        title: { en: 'Phosphorus · P', ar: 'الفوسفور · P' },
        body: {
          en: 'Supports root growth and the energy a young plant runs on.',
          ar: 'يدعم نمو الجذور والطاقة التي يعتمد عليها النبات الصغير.',
        },
      },
      {
        tone: 'soil',
        title: { en: 'Uptake', ar: 'الامتصاص' },
        body: {
          en: 'Nutrients travel to the roots dissolved in soil water.',
          ar: 'تنتقل العناصر إلى الجذور ذائبةً في ماء التربة.',
        },
      },
    ],
    product: {
      id: 'alpha',
      note: {
        en: 'Liquid PK 0-45-55+TE, as printed on the bottle.',
        ar: 'سماد PK سائل 0-45-55+TE كما هو مطبوع على العبوة.',
      },
    },
  },
  {
    id: 'nutrition',
    num: '03',
    title: { en: 'Nutrition', ar: 'التغذية' },
    headline: { en: 'Three numbers feed a crop.', ar: 'ثلاثة أرقام تغذّي المحصول.' },
    body: {
      en: 'Nitrogen, phosphorus and potassium, plus trace elements, in the balance the crop needs, through the soil or the irrigation line.',
      ar: 'النيتروجين والفوسفور والبوتاسيوم، مع العناصر الصغرى، بالتوازن الذي يحتاجه المحصول، عبر التربة أو خط الري.',
    },
    callouts: [
      {
        tone: 'n',
        title: { en: 'Nitrogen · N', ar: 'النيتروجين · N' },
        body: { en: 'Drives leaf and shoot growth.', ar: 'يدفع نمو الأوراق والسيقان.' },
      },
      {
        tone: 'k',
        title: { en: 'Potassium · K', ar: 'البوتاسيوم · K' },
        body: {
          en: 'Supports water balance, fruit fill and quality.',
          ar: 'يدعم توازن الماء وامتلاء الثمار وجودتها.',
        },
      },
      {
        tone: 'te',
        title: { en: 'Trace elements · TE', ar: 'العناصر الصغرى · TE' },
        body: {
          en: 'Small amounts with big roles, such as iron, zinc and manganese.',
          ar: 'كميات صغيرة بأدوار كبيرة، مثل الحديد والزنك والمنغنيز.',
        },
      },
    ],
    product: {
      id: 'agri-20',
      note: {
        en: 'The cooperative’s own balanced grade: 20-20-20 with trace elements.',
        ar: 'درجة الجمعية المتوازنة: 20-20-20 مع العناصر الصغرى.',
      },
    },
    sample: {
      image: 'irrigation',
      alt: {
        en: 'Drip irrigation line beside young plants (illustrative image)',
        ar: 'خط ري بالتنقيط بجانب نباتات صغيرة (صورة توضيحية)',
      },
      label: { en: 'Drip line', ar: 'خط التنقيط' },
    },
  },
  {
    id: 'harvest',
    num: '04',
    title: { en: 'Harvest', ar: 'الحصاد' },
    headline: { en: 'Everything shows in the harvest.', ar: 'كل شيء يظهر في الحصاد.' },
    body: {
      en: 'What goes into the soil comes back as fruit. For the date palm, the cooperative carries dedicated palm nutrition.',
      ar: 'ما يدخل التربة يعود ثماراً. ولنخيل التمر، توفّر الجمعية تغذية مخصّصة للنخيل.',
    },
    callouts: [],
    product: {
      id: 'palm',
      note: {
        en: 'Printed on the bag: composting specialist for the palm tree.',
        ar: 'مطبوع على الكيس: مختص بتسميد النخلة.',
      },
    },
    sample: {
      image: 'dates',
      alt: {
        en: 'Ripe dates hanging from a palm (illustrative image)',
        ar: 'تمر ناضج متدلٍّ من نخلة (صورة توضيحية)',
      },
      label: { en: 'Date harvest', ar: 'حصاد التمر' },
    },
  },
]

export const grade = {
  eyebrow: { en: 'Chapter 04 · Reading a grade', ar: 'الفصل 04 · قراءة الدرجة' },
  titleA: { en: 'Three numbers on every bag.', ar: 'ثلاثة أرقام على كل كيس.' },
  titleB: { en: 'Here is how to read them.', ar: 'وهكذا تُقرأ.' },
  body: {
    en: 'A fertiliser grade lists nitrogen, phosphate and potash as percentages of the pack’s weight, always in that order. “+TE” means trace elements are added.',
    ar: 'تُدرج درجة السماد النيتروجين والفوسفات والبوتاس كنِسب مئوية من وزن العبوة، وبهذا الترتيب دائماً. وتعني «+TE» إضافة العناصر الصغرى.',
  },
  rows: [
    {
      symbol: 'N',
      name: { en: 'Nitrogen', ar: 'النيتروجين' },
      role: { en: 'Leaf & shoot growth', ar: 'نمو الأوراق والسيقان' },
      tone: 'n',
    },
    {
      symbol: 'P₂O₅',
      name: { en: 'Phosphate', ar: 'الفوسفات' },
      role: { en: 'Roots & flowering', ar: 'الجذور والإزهار' },
      tone: 'p',
    },
    {
      symbol: 'K₂O',
      name: { en: 'Potash', ar: 'البوتاس' },
      role: { en: 'Fruit fill & quality', ar: 'امتلاء الثمار وجودتها' },
      tone: 'k',
    },
    {
      symbol: '+TE',
      name: { en: 'Trace elements', ar: 'العناصر الصغرى' },
      role: { en: 'Micronutrients', ar: 'مغذيات دقيقة' },
      tone: 'te',
    },
  ] as const,
  exampleLabel: { en: 'Worked example · AGRICOOP 25 kg bag', ar: 'مثال محسوب · كيس أجريكوب 25 كغ' },
  exampleSum: {
    en: 'In a 25 kg bag of 20-20-20+TE, that is 5 kg each of N, P₂O₅ and K₂O, plus trace elements.',
    ar: 'في كيس 25 كغ من 20-20-20+TE يعني ذلك 5 كغ من كلٍّ من N وP₂O₅ وK₂O، مع العناصر الصغرى.',
  },
  liquidNote: {
    en: 'On a liquid such as ALPHA, “w/v” means the figures are weight per volume.',
    ar: 'على السوائل مثل ألفا، تعني «w/v» أن الأرقام محسوبة وزناً إلى حجم.',
  },
  rest: { en: 'Rest of the bag', ar: 'باقي وزن الكيس' },
  kg: { en: 'kg', ar: 'كغ' },
  bagTotal: { en: '25 kg bag', ar: 'كيس 25 كغ' },
  alt: {
    en: 'Fertiliser granules pouring from a wooden scoop onto dark soil (illustrative image)',
    ar: 'حبيبات سماد تنسكب من مغرفة خشبية على تربة داكنة (صورة توضيحية)',
  },
}

export const spotlight = {
  eyebrow: { en: 'Chapter 05 · The ten packs', ar: 'الفصل 05 · العبوات العشر' },
  titleA: { en: 'Ten packs.', ar: 'عشر عبوات.' },
  titleB: { en: 'Straight from the shelf.', ar: 'مباشرة من الرف.' },
  intro: {
    en: 'Real products supplied by the cooperative. Every grade, size and mark below is read from the pack itself.',
    ar: 'منتجات حقيقية من الجمعية. كل درجة وحجم وعلامة أدناه مقروءة من العبوة نفسها.',
  },
  grade: { en: 'Grade', ar: 'الدرجة' },
  form: { en: 'Form', ar: 'الشكل' },
  pack: { en: 'Pack', ar: 'العبوة' },
  printed: { en: 'Printed on the pack', ar: 'مطبوع على العبوة' },
  marks: { en: 'On the pack', ar: 'على العبوة' },
  makes: { en: 'Makes', ar: 'يكفي لـ' },
  enquire: { en: 'Enquire on WhatsApp', ar: 'استفسر عبر واتساب' },
  enquireShort: { en: 'Enquire', ar: 'استفسر' },
  specs: { en: 'Full specs', ar: 'المواصفات' },
  lineup: { en: 'Size line-up', ar: 'تشكيلة الأحجام' },
}

export const shelf = {
  eyebrow: { en: 'Chapter 06 · The full shelf', ar: 'الفصل 06 · الرف الكامل' },
  titleA: { en: 'Every pack,', ar: 'كل العبوات،' },
  titleB: { en: 'side by side.', ar: 'جنباً إلى جنب.' },
  filterLabel: { en: 'Filter packs', ar: 'تصفية العبوات' },
  showing: { en: 'Showing {n} of 10', ar: 'عرض {n} من 10' },
  view: { en: 'View specs', ar: 'المواصفات' },
  noPrices: {
    en: 'No prices online. Ask the cooperative on WhatsApp about availability.',
    ar: 'لا أسعار على الموقع. اسأل الجمعية عبر واتساب عن التوفر.',
  },
}

export const farm = {
  eyebrow: { en: 'Chapter 07 · Beyond the bag', ar: 'الفصل 07 · أبعد من الكيس' },
  titleA: { en: 'Everything the farm needs,', ar: 'كل ما تحتاجه المزرعة،' },
  titleB: { en: 'in one cooperative.', ar: 'في جمعية واحدة.' },
  intro: {
    en: 'Eight shelves, from crop protection to feed grains. Photographs in this chapter are illustrative until the cooperative’s own are supplied.',
    ar: 'ثمانية رفوف، من وقاية المحاصيل إلى الحبوب العلفية. صور هذا الفصل توضيحية إلى حين توفير صور الجمعية.',
  },
  crop: { en: 'For the crop', ar: 'للمحصول' },
  herd: { en: 'For the herd', ar: 'للقطيع' },
  herdLine: {
    en: 'Feed for sheep, cattle and poultry, from the same counter.',
    ar: 'أعلاف للأغنام والأبقار والدواجن، من المكان نفسه.',
  },
  drag: { en: 'Swipe', ar: 'اسحب' },
}

export const categories: {
  id: string
  herd?: boolean
  title: Copy
  body: Copy
  image: string
  alt: Copy
}[] = [
  {
    id: 'pesticides',
    title: { en: 'Pesticides', ar: 'مبيدات' },
    body: { en: 'Insecticides, fungicides and herbicides', ar: 'مبيدات حشرية وفطرية ومبيدات حشائش' },
    image: 'advisory',
    alt: {
      en: 'Two growers inspecting tomato plants (illustrative image)',
      ar: 'مزارعان يتفقدان نباتات الطماطم (صورة توضيحية)',
    },
  },
  {
    id: 'seeds',
    title: { en: 'Seeds', ar: 'بذور' },
    body: {
      en: 'Cucumber, tomato, okra and other vegetable seeds',
      ar: 'بذور الخيار والطماطم والبامية وغيرها من الخضروات',
    },
    image: 'seeds',
    alt: { en: 'Assorted seeds on linen (illustrative image)', ar: 'بذور متنوعة على قماش (صورة توضيحية)' },
  },
  {
    id: 'fertilisers',
    title: { en: 'Fertilisers', ar: 'أسمدة' },
    body: { en: 'NPK compounds, MAP, MKP and organic manure', ar: 'مركبات NPK وMAP وMKP والأسمدة العضوية' },
    image: 'fertilizer',
    alt: { en: 'Fertiliser granules on soil (illustrative image)', ar: 'حبيبات سماد على التربة (صورة توضيحية)' },
  },
  {
    id: 'nutrients',
    title: { en: 'Nutrients', ar: 'مغذيات' },
    body: { en: 'Liquid and soluble nutrients, EM products', ar: 'مغذيات سائلة وقابلة للذوبان ومنتجات EM' },
    image: 'irrigation',
    alt: { en: 'Drip irrigation in a field (illustrative image)', ar: 'ري بالتنقيط في حقل (صورة توضيحية)' },
  },
  {
    id: 'tools',
    title: { en: 'Tools & equipment', ar: 'أدوات ومعدات' },
    body: { en: 'Hoses, sprayers and red palm weevil traps', ar: 'خراطيم ومرشات ومصائد سوسة النخيل الحمراء' },
    image: 'tools',
    alt: {
      en: 'Sprayer, hose and hand tools on a bench (illustrative image)',
      ar: 'مرشة وخرطوم وأدوات يدوية على طاولة (صورة توضيحية)',
    },
  },
  {
    id: 'sheep-cattle',
    herd: true,
    title: { en: 'Sheep & cattle feed', ar: 'أعلاف الأغنام والأبقار' },
    body: {
      en: 'Sheep and ruminant feed, including Himlan pellet 25 kg',
      ar: 'أعلاف الأغنام والمجترات، ومنها علف الحملان بيليت 25 كغ',
    },
    image: 'livestock',
    alt: {
      en: 'Sheep and goats grazing near palms (illustrative image)',
      ar: 'أغنام وماعز ترعى قرب النخيل (صورة توضيحية)',
    },
  },
  {
    id: 'poultry',
    herd: true,
    title: { en: 'Poultry & birds feed', ar: 'أعلاف الدواجن والطيور' },
    body: { en: 'Broiler and layer feed', ar: 'أعلاف الدجاج اللاحم والبياض' },
    image: 'poultry',
    alt: { en: 'Free-range chickens in a yard (illustrative image)', ar: 'دجاج في فناء مفتوح (صورة توضيحية)' },
  },
  {
    id: 'grains',
    herd: true,
    title: { en: 'Feed grains', ar: 'حبوب علفية' },
    body: { en: 'Barley, crushed maize and mixed grains', ar: 'الشعير والذرة المجروشة والحبوب المخلوطة' },
    image: 'grains',
    alt: { en: 'Barley and maize in a sack (illustrative image)', ar: 'شعير وذرة في كيس (صورة توضيحية)' },
  },
]

export const services = {
  eyebrow: { en: 'Chapter 08 · Services & membership', ar: 'الفصل 08 · الخدمات والعضوية' },
  titleA: { en: 'Expertise beside', ar: 'خبرة بجانب' },
  titleB: { en: 'every product.', ar: 'كل منتج.' },
  items: [
    {
      id: 'advice',
      title: { en: 'Technical advice', ar: 'استشارات فنية' },
      body: {
        en: 'Technical consultation in agricultural and livestock production, from choosing a grade to planning a season.',
        ar: 'استشارات فنية في الإنتاج الزراعي والحيواني، من اختيار الدرجة المناسبة إلى تخطيط الموسم.',
      },
      cta: { en: 'Ask an adviser', ar: 'اسأل مستشاراً' },
    },
    {
      id: 'whatsapp',
      title: { en: 'Orders on WhatsApp', ar: 'الطلب عبر واتساب' },
      body: {
        en: 'Message the cooperative on WhatsApp to ask about products and place an order.',
        ar: 'راسل الجمعية عبر واتساب للاستفسار عن المنتجات وتقديم الطلب.',
      },
      cta: { en: 'Open WhatsApp', ar: 'افتح واتساب' },
    },
    {
      id: 'membership',
      title: { en: 'Cooperative membership', ar: 'عضوية الجمعية' },
      body: {
        en: 'A member-owned cooperative that grows cooperation and improves members’ economic and social wellbeing.',
        ar: 'جمعية مملوكة لأعضائها تنمّي روح التعاون وتحسّن أوضاعهم الاقتصادية والاجتماعية.',
      },
      cta: { en: 'Ask about membership', ar: 'استفسر عن العضوية' },
    },
    {
      id: 'visit',
      title: { en: 'Visit us in Al Digdaga', ar: 'زورونا في الدقداقة' },
      body: {
        en: 'Everything farmers and livestock keepers need, in one place.',
        ar: 'كل احتياجات المزارعين ومربي الحلال في مكان واحد.',
      },
      cta: { en: 'Get directions', ar: 'احصل على الاتجاهات' },
    },
  ],
  adviceAlt: {
    en: 'Adviser and grower among tomato plants in a greenhouse (illustrative image)',
    ar: 'مستشار ومزارع بين نباتات الطماطم في بيت محمي (صورة توضيحية)',
  },
  visitAlt: {
    en: 'Aerial view of farms and palm groves below the mountains (illustrative image)',
    ar: 'منظر جوي لمزارع وبساتين نخيل أسفل الجبال (صورة توضيحية)',
  },
  chatHello: {
    en: 'Hello AGRICOOP, I would like to order…',
    ar: 'مرحباً أجريكوب، أود أن أطلب…',
  },
  chatReply: { en: 'Welcome. Which product and how many?', ar: 'أهلاً بك. أي منتج وكم الكمية؟' },
  chatNote: { en: 'Illustration of a WhatsApp chat', ar: 'رسم توضيحي لمحادثة واتساب' },
  membershipMsg: {
    en: 'Hello AGRICOOP, I would like to ask about cooperative membership.',
    ar: 'مرحباً أجريكوب، أود الاستفسار عن عضوية الجمعية.',
  },
  adviceMsg: {
    en: 'Hello AGRICOOP, I would like technical advice about my farm.',
    ar: 'مرحباً أجريكوب، أود الحصول على استشارة فنية بخصوص مزرعتي.',
  },
}

export const contact = {
  eyebrow: { en: 'Chapter 09 · Visit · Call · Message', ar: 'الفصل 09 · زيارة · اتصال · رسالة' },
  titleA: { en: 'Let’s grow the future', ar: 'لنزرع المستقبل' },
  titleB: { en: 'together.', ar: 'معاً.' },
  addressLabel: { en: 'Address', ar: 'العنوان' },
  phoneLabel: { en: 'Phone', ar: 'الهاتف' },
  whatsappLabel: { en: 'WhatsApp & orders', ar: 'واتساب والطلبات' },
  emailLabel: { en: 'Email', ar: 'البريد الإلكتروني' },
  hoursLabel: { en: 'Opening hours', ar: 'ساعات العمل' },
  hours: { en: '[Opening hours to confirm]', ar: '[ساعات العمل قيد التأكيد]' },
  mapNote: { en: 'Map placeholder · exact pin to confirm', ar: 'خريطة مؤقتة · الموقع الدقيق قيد التأكيد' },
  mapPlace: { en: 'Al Digdaga', ar: 'الدقداقة' },
  openMap: { en: 'Open in Google Maps', ar: 'افتح في خرائط Google' },
  formTitle: { en: 'Send an enquiry', ar: 'أرسل استفساراً' },
  formName: { en: 'Your name', ar: 'الاسم' },
  formPhone: { en: 'Phone (optional)', ar: 'الهاتف (اختياري)' },
  formInterest: { en: 'I’m interested in', ar: 'أرغب في' },
  formProduct: { en: 'A specific pack (optional)', ar: 'عبوة محددة (اختياري)' },
  formProductNone: { en: 'No specific pack', ar: 'لا عبوة محددة' },
  formMessage: { en: 'Message', ar: 'الرسالة' },
  formSend: { en: 'Send on WhatsApp', ar: 'أرسل عبر واتساب' },
  formNote: {
    en: 'This opens WhatsApp with your message on your device. Nothing is sent to a server.',
    ar: 'يفتح هذا واتساب برسالتك على جهازك. لا يُرسل شيء إلى أي خادم.',
  },
  formRequired: { en: 'Please add your name and a message.', ar: 'يرجى كتابة الاسم والرسالة.' },
  formDone: { en: 'WhatsApp should now be open with your message.', ar: 'يُفترض أن واتساب مفتوح الآن برسالتك.' },
  formFallback: { en: 'Didn’t open? Use this link', ar: 'لم يُفتح؟ استخدم هذا الرابط' },
}

export const interests: { value: string; label: Copy }[] = [
  { value: 'Fertilisers', label: { en: 'Fertilisers', ar: 'الأسمدة' } },
  { value: 'Biostimulants', label: { en: 'Biostimulants', ar: 'المنشطات الحيوية' } },
  { value: 'Seeds', label: { en: 'Seeds', ar: 'البذور' } },
  { value: 'Crop protection', label: { en: 'Crop protection', ar: 'وقاية المحاصيل' } },
  { value: 'Animal feed', label: { en: 'Animal feed', ar: 'الأعلاف' } },
  { value: 'Tools & equipment', label: { en: 'Tools & equipment', ar: 'الأدوات والمعدات' } },
  { value: 'Technical advice', label: { en: 'Technical advice', ar: 'الاستشارات الفنية' } },
  { value: 'Membership', label: { en: 'Membership', ar: 'العضوية' } },
]

export const footer = {
  tagline: { en: 'Agricultural expertise, serving our community.', ar: 'الخبرة الزراعية لخدمة مجتمعنا.' },
  explore: { en: 'Explore', ar: 'استكشف' },
  reach: { en: 'Reach us', ar: 'تواصل معنا' },
  follow: { en: 'Follow', ar: 'تابعنا' },
  privacy: { en: 'Privacy policy (draft)', ar: 'سياسة الخصوصية (مسودة)' },
  preview: { en: 'Preview site · not indexed', ar: 'موقع معاينة · غير مفهرس' },
  rights: {
    en: '© 2026 AGRICOOP – RAK Cooperative Agricultural',
    ar: '© 2026 أجريكوب – جمعية رأس الخيمة التعاونية الزراعية',
  },
  credit: { en: 'Designed by SOD Infotech', ar: 'تصميم SOD Infotech' },
  arDraft: { en: '', ar: 'النص العربي مسودة بانتظار مراجعة الجمعية.' },
  top: { en: 'Back to the top', ar: 'العودة إلى الأعلى' },
}

export const ui = {
  skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
  langSwitch: { en: 'عربي', ar: 'English' },
  langLabel: { en: 'Switch to Arabic', ar: 'التبديل إلى الإنجليزية' },
  chapters: { en: 'Chapters', ar: 'الفصول' },
  illustrative: { en: 'Illustrative image', ar: 'صورة توضيحية' },
  skipIntro: { en: 'Skip intro', ar: 'تخطَّ المقدمة' },
  previous: { en: 'Previous', ar: 'السابق' },
  next: { en: 'Next', ar: 'التالي' },
  studio: { en: 'Studio cut-out', ar: 'صورة مفرغة' },
  asShot: { en: 'As photographed', ar: 'كما صُوّرت' },
}

export const privacy = {
  eyebrow: { en: 'Privacy policy · Draft for approval', ar: 'سياسة الخصوصية · مسودة للاعتماد' },
  title: { en: 'Privacy policy', ar: 'سياسة الخصوصية' },
  updated: { en: 'Draft prepared December 2026', ar: 'مسودة أُعدّت في ديسمبر 2026' },
  back: { en: 'Back to the website', ar: 'العودة إلى الموقع' },
  sections: [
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
  ],
}

export const notFound = {
  code: '404',
  title: { en: 'This path isn’t part of the field.', ar: 'هذا المسار ليس ضمن الحقل.' },
  body: {
    en: 'The page you asked for does not exist on this preview. Head back to the story, or reach the cooperative directly.',
    ar: 'الصفحة المطلوبة غير موجودة في موقع المعاينة هذا. عُد إلى القصة، أو تواصل مع الجمعية مباشرة.',
  },
  home: { en: 'Back to the story', ar: 'العودة إلى القصة' },
}
