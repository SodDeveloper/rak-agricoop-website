import './styles/fonts.css'
import './styles/app.css'

document.documentElement.style.setProperty('--grain', `url("${import.meta.env.BASE_URL}media/grain.png")`)

/** Pinned scenes size themselves to the first viewport height so mobile toolbars do not resize them. */
export function trackAppHeight() {
  const root = document.documentElement
  const fine = window.matchMedia('(pointer: fine)').matches
  let width = window.innerWidth
  const apply = () => root.style.setProperty('--app-h', `${window.innerHeight}px`)
  apply()
  window.addEventListener('resize', () => {
    if (fine || window.innerWidth !== width) {
      width = window.innerWidth
      apply()
    }
  })
}
