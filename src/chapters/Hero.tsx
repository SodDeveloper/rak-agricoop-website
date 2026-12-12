import { useLayoutEffect, useRef } from 'react'
import { media } from '../content/site'
import { useLang, useMotion } from '../context/providers'
import { gsap } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduced = useMotion()
  const { tr } = useLang()

  useLayoutEffect(() => {
    if (reduced) return
    const section = root.current
    if (!section) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=60%',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      tl.to('.hero-palms', { scale: 1.14, yPercent: -3, ease: 'none' }, 0)
      tl.to('.hero-aerial', { autoAlpha: 0.85, scale: 1.08, ease: 'none' }, 0.35)
      tl.to('.hero-line-a', { y: -80, ease: 'none' }, 0)
      tl.to('.hero-line-b', { y: -130, ease: 'none' }, 0)
      tl.to('.hero-fade', { autoAlpha: 0, y: -30, ease: 'none' }, 0.15)
      tl.to('.hero-wipe', { yPercent: 0, ease: 'none' }, 0.62)
    }, section)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="hero" id="land" ref={root}>
      <div className="hero-stage">
        <div className="hero-media">
          <img
            className="hero-palms"
            src={media('hero-palms.webp')}
            alt={tr({
              en: 'Illustrative date palms and mountains in warm light',
              ar: 'مشهد توضيحي لنخيل وتمر وجبال في ضوء دافئ',
            })}
            width={1280}
            height={720}
            fetchPriority="high"
          />
          <img
            className="hero-aerial"
            src={media('aerial.webp')}
            alt=""
            width={1280}
            height={720}
          />
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-fade">{tr({ en: 'Ras Al Khaimah · United Arab Emirates', ar: 'رأس الخيمة · الإمارات العربية المتحدة' })}</p>
          <h1>
            <span className="hero-line-a">{tr({ en: 'Agricultural expertise,', ar: 'الخبرة الزراعية،' })}</span>
            <span className="hero-line-b">{tr({ en: 'serving our community.', ar: 'لخدمة مجتمعنا.' })}</span>
          </h1>
          <p className="lead hero-fade">
            {tr({
              en: 'Everything a farm and its livestock need, in one cooperative: fertilisers, seeds, crop protection, feed and equipment, backed by technical advice.',
              ar: 'كل ما يحتاجه المزارع ومربي الحلال في مكان واحد: أسمدة، بذور، مبيدات، أعلاف، ومعدات، مع استشارات فنية.',
            })}
          </p>
          <div className="hero-actions hero-fade">
            <button type="button" className="btn btn-green" onClick={() => scrollToId('products')}>
              {tr({ en: 'Explore products', ar: 'استكشف المنتجات' })}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => scrollToId('cooperative')}>
              {tr({ en: 'Our story', ar: 'تعرّف علينا' })}
            </button>
          </div>
          <p className="illus hero-fade">{tr({ en: 'Illustrative scene', ar: 'مشهد توضيحي' })}</p>
        </div>
        <p className="scroll-hint hero-fade">{tr({ en: 'Scroll', ar: 'مرّر' })}</p>
        <div className="hero-wipe" aria-hidden="true">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
            <path d="M0 90C240 150 480 20 720 90s480 70 720-20V180H0Z" fill="#F4F1E8" />
            <path d="M0 86C240 146 480 16 720 86s480 70 720-24" fill="none" stroke="#FE0000" strokeWidth="8" />
          </svg>
        </div>
      </div>
    </section>
  )
}
