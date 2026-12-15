import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', notify)
      return () => list.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
  )
}

export const MOBILE = '(max-width: 820px)'

/** Viewports roomy enough for the hero to pin and fold into the arch; smaller ones keep the stacked layout. */
export const HERO_PIN = '(min-width: 981px) and (min-height: 600px)'
