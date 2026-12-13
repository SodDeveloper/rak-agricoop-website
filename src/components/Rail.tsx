import { useEffect, useRef } from 'react'
import { chapters, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { getState, subscribe, useStore } from '../lib/store'
import { jump } from './Header'

/** Chapter rail on the inline-end edge, drawn as a root that grows with the scroll. */
export function Rail() {
  const { tr } = useLang()
  const chapter = useStore((s) => s.chapter)
  const tone = useStore((s) => s.railTone)
  const fill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const paint = () => {
      if (fill.current) fill.current.style.transform = `scaleY(${getState().progress})`
    }
    paint()
    return subscribe(paint)
  }, [])

  return (
    <nav className="rail" data-chrome data-tone={tone} aria-label={tr(ui.chapters)}>
      <span className="rail-root" aria-hidden>
        <span className="rail-fill" ref={fill} />
      </span>
      <ol>
        {chapters.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={chapter === item.id ? 'step' : undefined}
              onClick={(e) => jump(e, item.id)}
            >
              <span className="rail-dot" aria-hidden />
              <span className="rail-label">
                <span className="rail-num" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                {tr(item.label)}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
