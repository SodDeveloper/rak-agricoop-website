/** The home landing's opening curtain is chosen before first paint (index.html sets `is-intro`); Intro ends it. */
let done = !document.documentElement.classList.contains('is-intro')
const waiting = new Set<() => void>()

export function markIntroDone() {
  if (done) return
  done = true
  for (const play of waiting) play()
  waiting.clear()
}

/** Runs `play` once the curtain starts to open, or straight away when there is none. Returns a canceller. */
export function whenIntroDone(play: () => void) {
  if (done) {
    play()
    return () => {}
  }
  waiting.add(play)
  return () => {
    waiting.delete(play)
  }
}
