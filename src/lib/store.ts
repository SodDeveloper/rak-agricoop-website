import { useSyncExternalStore } from 'react'
import type { ChapterId } from '../content/site'

type State = {
  tone: 'light' | 'dark'
  railTone: 'light' | 'dark'
  chapter: ChapterId
  progress: number
  scrolled: boolean
  drawer: string | null
  menu: boolean
  introDone: boolean
}

let state: State = {
  tone: 'dark',
  railTone: 'dark',
  chapter: 'land',
  progress: 0,
  scrolled: false,
  drawer: null,
  menu: false,
  introDone: !document.documentElement.classList.contains('is-intro'),
}

const listeners = new Set<() => void>()

export function getState() {
  return state
}

export function setState(patch: Partial<State>) {
  let changed = false
  for (const key in patch) {
    const k = key as keyof State
    if (state[k] !== patch[k]) {
      changed = true
      break
    }
  }
  if (!changed) return
  state = { ...state, ...patch }
  listeners.forEach((fn) => fn())
}

export function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state))
}
