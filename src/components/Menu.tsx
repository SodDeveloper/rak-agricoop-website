import { useEffect, useRef, type CSSProperties } from 'react'
import { address, chapters, EMAIL, PHONE_DISPLAY, PHONE_TEL, ui, WHATSAPP, WHATSAPP_DISPLAY } from '../content/site'
import { useLang } from '../lib/i18n'
import { setScrollLock } from '../lib/scroll'
import { setState, useStore } from '../lib/store'
import { jump, LangToggle } from './Header'
import { Ltr } from './Bits'
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons'

export function Menu() {
  const { tr } = useLang()
  const open = useStore((s) => s.menu)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setScrollLock('menu', open)
    if (!open) return
    panel.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setState({ menu: false })
    }
    const onResize = () => {
      if (window.innerWidth > 1100) setState({ menu: false })
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      setScrollLock('menu', false)
    }
  }, [open])

  return (
    <div
      id="menu"
      className="menu"
      data-chrome
      data-tone="dark"
      data-open={open ? '' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={tr(ui.menu)}
      inert={!open}
      ref={panel}
    >
      <ol className="menu-list">
        {chapters.map((item, index) => (
          <li key={item.id} style={{ '--i': index } as CSSProperties}>
            <a href={`#${item.id}`} onClick={(e) => jump(e, item.id)}>
              <span className="menu-num" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{tr(item.label)}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="menu-foot">
        <LangToggle className="is-large" />
        <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          <span>
            {tr(ui.whatsapp)} <Ltr>{WHATSAPP_DISPLAY}</Ltr>
          </span>
        </a>
        <a className="menu-line" href={`tel:${PHONE_TEL}`}>
          <PhoneIcon />
          <Ltr>{PHONE_DISPLAY}</Ltr>
        </a>
        <a className="menu-line" href={`mailto:${EMAIL}`}>
          <MailIcon />
          <span>{EMAIL}</span>
        </a>
        <p className="menu-address">{tr(address)}</p>
      </div>
    </div>
  )
}
