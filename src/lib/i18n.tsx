import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Copy, Lang } from '../content/types'

type LanguageValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (lang: Lang) => void
  tr: (copy: Copy) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)

const titles: Record<string, Copy> = {
  home: {
    en: 'AGRICOOP – RAK Cooperative Agricultural',
    ar: 'أجريكوب – جمعية رأس الخيمة التعاونية الزراعية',
  },
  privacy: { en: 'Privacy policy (draft) – AGRICOOP', ar: 'سياسة الخصوصية (مسودة) – أجريكوب' },
  notFound: { en: 'Page not found – AGRICOOP', ar: 'الصفحة غير موجودة – أجريكوب' },
}

function readLang(): Lang {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'ar' || q === 'en') return q
  try {
    const stored = localStorage.getItem('agricoop-lang')
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* storage can be blocked */
  }
  return document.documentElement.lang === 'ar' ? 'ar' : 'en'
}

export function applyLang(lang: Lang, page: keyof typeof titles) {
  const root = document.documentElement
  root.lang = lang
  root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = titles[page][lang]
}

export function LanguageProvider({
  page,
  children,
  onBeforeChange,
}: {
  page: keyof typeof titles
  children: ReactNode
  onBeforeChange?: (next: Lang) => void
}) {
  const [lang, setLangState] = useState<Lang>(() => {
    const initial = readLang()
    applyLang(initial, page)
    return initial
  })

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      setLang: (next) => {
        if (next === lang) return
        onBeforeChange?.(next)
        try {
          localStorage.setItem('agricoop-lang', next)
        } catch {
          /* ignore */
        }
        const url = new URL(window.location.href)
        url.searchParams.set('lang', next)
        window.history.replaceState(null, '', url)
        applyLang(next, page)
        setLangState(next)
      },
      tr: (copy) => copy[lang],
    }),
    [lang, page, onBeforeChange],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('LanguageProvider is missing')
  return value
}

/** Builds a same-page link that keeps the chosen language in the query string. */
export function withLang(path: string, lang: Lang) {
  return lang === 'ar' ? `${path}?lang=ar` : path
}
