import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { brand, chapters, nav, WHATSAPP } from '../content/site'
import { useLang } from '../context/providers'
import { scrollToId } from '../lib/scroll'
import { gsap, ScrollTrigger } from '../lib/gsap'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3 3.5c-.3 0-.7.1-1 .5-.4.5-1 1.2-1 2.4s1 2.5 1.2 2.7c.1.2 2 3.3 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.7-.4l-1.8-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.5-2-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5z"
      />
    </svg>
  )
}

export function SkipLink() {
  const { tr } = useLang()
  return (
    <a className="skip" href="#main">
      {tr({ en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' })}
    </a>
  )
}

function ChapterLink({ id, children, onDone }: { id: string; children: ReactNode; onDone?: () => void }) {
  const location = useLocation()
  if (location.pathname !== '/') {
    return (
      <Link to={`/#${id}`} onClick={onDone}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={`#${id}`}
      onClick={(event) => {
        event.preventDefault()
        scrollToId(id)
        onDone?.()
      }}
    >
      {children}
    </a>
  )
}

export function Header() {
  const { lang, setLang, tr } = useLang()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const header = document.querySelector('.site-header')
    if (!header) return
    if (location.pathname !== '/') {
      header.classList.add('is-solid')
      return
    }
    header.classList.remove('is-solid')
    const trigger = ScrollTrigger.create({
      start: 24,
      onToggle: (self) => header.classList.toggle('is-solid', self.isActive),
    })
    return () => trigger.kill()
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <ChapterLink id="land">
        <span className="brand">
          <img src={brand('agricoop-logo-light.png')} alt="AGRICOOP" width={720} height={648} />
          <span>
            <strong>
              <span className="agr">AGR</span>
              <span className="icoop">ICOOP</span>
            </strong>
            <small>{tr({ en: 'RAK Cooperative Agricultural', ar: 'التعاونية الزراعية' })}</small>
          </span>
        </span>
      </ChapterLink>
      <nav className="desk-nav" aria-label={tr({ en: 'Primary', ar: 'التنقل الرئيسي' })}>
        {nav.map((item) => (
          <ChapterLink key={item.id} id={item.id}>
            {tr(item.label)}
          </ChapterLink>
        ))}
      </nav>
      <div className="header-tools">
        <div className="lang" role="group" aria-label={tr({ en: 'Language', ar: 'اللغة' })}>
          <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            EN
          </button>
          <button type="button" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')}>
            عربي
          </button>
        </div>
        <a className="btn btn-green header-wa" href={WHATSAPP} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          <span>{tr({ en: 'WhatsApp', ar: 'واتساب' })}</span>
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{tr({ en: 'Menu', ar: 'القائمة' })}</span>
          <i />
          <i />
        </button>
      </div>
      {open && (
        <div className="mobile-nav" id="mobile-nav">
          {chapters.map((item) => (
            <ChapterLink key={item.id} id={item.id} onDone={() => setOpen(false)}>
              {tr(item.label)}
            </ChapterLink>
          ))}
        </div>
      )}
    </header>
  )
}

export function ProgressRail() {
  const { tr } = useLang()
  const [active, setActive] = useState(chapters[0].id)

  useEffect(() => {
    const fill = document.querySelector<HTMLElement>('[data-rail-fill]')
    const top = document.querySelector<HTMLElement>('[data-top-fill]')
    const progress = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (fill) fill.style.transform = `scaleY(${self.progress})`
        if (top) top.style.transform = `scaleX(${self.progress})`
      },
    })
    const watches = chapters.map((chapter) =>
      ScrollTrigger.create({
        trigger: `#${chapter.id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActive(chapter.id),
        onEnterBack: () => setActive(chapter.id),
      }),
    )
    return () => {
      progress.kill()
      watches.forEach((watch) => watch.kill())
    }
  }, [])

  return (
    <>
      <div className="top-progress" aria-hidden="true">
        <span data-top-fill />
      </div>
      <nav className="rail" aria-label={tr({ en: 'Chapters', ar: 'الفصول' })}>
        <span className="rail-track" aria-hidden="true">
          <span data-rail-fill />
        </span>
        <ol>
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <button
                type="button"
                className={active === chapter.id ? 'is-active' : undefined}
                aria-current={active === chapter.id ? 'true' : undefined}
                onClick={() => scrollToId(chapter.id)}
              >
                <i />
                <span>
                  {String(index + 1).padStart(2, '0')} {tr(chapter.label)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

export function Footer() {
  const { tr } = useLang()
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src={brand('agricoop-logo-light.png')} alt="" width={720} height={648} />
          <p>
            <strong>{tr({ en: 'AGRICOOP – RAK Cooperative Agricultural', ar: 'جمعية رأس الخيمة التعاونية الزراعية' })}</strong>
            <span>{tr({ en: 'Agricultural expertise, serving our community.', ar: 'الخبرة الزراعية لخدمة مجتمعنا.' })}</span>
          </p>
        </div>
        <div>
          <h2>{tr({ en: 'Explore', ar: 'روابط' })}</h2>
          {nav.map((item) => (
            <ChapterLink key={item.id} id={item.id}>
              {tr(item.label)}
            </ChapterLink>
          ))}
        </div>
        <div>
          <h2>{tr({ en: 'Info', ar: 'معلومات' })}</h2>
          <Link to="/privacy">{tr({ en: 'Privacy Policy', ar: 'سياسة الخصوصية' })}</Link>
          <ChapterLink id="services">{tr({ en: 'Membership', ar: 'العضوية' })}</ChapterLink>
          <ChapterLink id="contact">{tr({ en: 'Contact', ar: 'تواصل معنا' })}</ChapterLink>
        </div>
        <div>
          <h2>{tr({ en: 'Follow', ar: 'تابعنا' })}</h2>
          <a href="https://www.linkedin.com/company/ras-alkhaimah-agricultural-co-operative-society" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://facebook.com/342853923534973" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href="https://www.instagram.com/rakagriccoop/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 AGRICOOP – RAK Cooperative Agricultural · جمعية رأس الخيمة التعاونية الزراعية</span>
        <span>{tr({ en: 'Designed by SOD Infotech', ar: 'تصميم SOD Infotech' })}</span>
      </div>
    </footer>
  )
}

export function WhatsAppFloat() {
  const { tr } = useLang()
  return (
    <a className="wa-float" href={WHATSAPP} target="_blank" rel="noreferrer">
      <WhatsAppIcon />
      <span>{tr({ en: 'WhatsApp', ar: 'واتساب' })}</span>
    </a>
  )
}

export function Intro() {
  const { tr } = useLang()
  const [show, setShow] = useState(() => {
    if (document.documentElement.classList.contains('is-static')) return false
    if (new URLSearchParams(window.location.search).get('intro') === '0') return false
    if (window.location.hash.length > 1) return false
    try {
      if (sessionStorage.getItem('agricoop-intro') === '1') return false
    } catch {
      /* ignore */
    }
    return true
  })

  useEffect(() => {
    if (!show) return
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      try {
        sessionStorage.setItem('agricoop-intro', '1')
      } catch {
        /* ignore */
      }
      setShow(false)
    }
    const root = document.querySelector('.intro')
    if (!root) return
    const shade = root.querySelector<HTMLElement>('.intro-shade')
    const lockup = root.querySelector<HTMLElement>('.intro-lockup')
    const circle = root.querySelector<SVGCircleElement>('circle')
    const swoosh = root.querySelector<SVGPathElement>('path')
    let tween: gsap.core.Timeline | null = null
    let timer = 0
    {
      tween = gsap.timeline({ onComplete: finish })
      if (circle) tween.to(circle, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, 0)
      if (swoosh) tween.to(swoosh, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 0.35)
      if (lockup) tween.fromTo(lockup, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.55)
      if (shade) tween.to(shade, { '--r': '145vmax', duration: 0.7, ease: 'power3.inOut' }, 1.05)
      if (lockup) tween.to(lockup, { autoAlpha: 0, duration: 0.25 }, 1.35)
      if (shade) tween.to(shade, { autoAlpha: 0, duration: 0.2 }, 1.6)
    }
    timer = window.setTimeout(finish, 2600)
    return () => {
      window.clearTimeout(timer)
      tween?.kill()
    }
  }, [show])

  if (!show) return null

  return (
    <div className="intro" role="dialog" aria-label={tr({ en: 'AGRICOOP introduction', ar: 'مقدمة أجريكوب' })}>
      <div className="intro-shade" />
      <div className="intro-lockup">
        <svg className="intro-stroke" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="46" pathLength={1} />
          <path d="M78 74c16 4 24 14 22 28" pathLength={1} />
        </svg>
        <img src={brand('agricoop-logo.png')} alt="AGRICOOP" width={720} height={648} />
      </div>
      <button
        type="button"
        className="intro-skip"
        onClick={() => {
          try {
            sessionStorage.setItem('agricoop-intro', '1')
          } catch {
            /* ignore */
          }
          setShow(false)
        }}
      >
        {tr({ en: 'Skip', ar: 'تخطَّ' })}
      </button>
    </div>
  )
}
