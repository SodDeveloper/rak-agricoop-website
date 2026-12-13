export type Lang = 'en' | 'ar'

export type Copy = { en: string; ar: string }

export const BASE = import.meta.env.BASE_URL

export const asset = (path: string) => `${BASE}${path.replace(/^\//, '')}`

export const scene = (name: string, size: 'lg' | 'sm' = 'lg') =>
  asset(`media/scenes/${name}${size === 'sm' ? '-sm' : ''}.webp`)

export const pack = (id: string, size: 'lg' | 'sm' | 'xs') => asset(`media/packs/${id}-${size}.webp`)

export const photo = (id: string, size: 'lg' | 'sm') => asset(`media/photos/${id}-${size}.webp`)
