import type { CSSProperties, ImgHTMLAttributes, ReactNode } from 'react'
import { badges, type Product } from '../content/products'
import { pack, scene } from '../content/types'
import { ui } from '../content/site'
import { useLang } from '../lib/i18n'

/** A grade such as 20-20-20+TE, kept left-to-right inside Arabic text. */
export function Grade({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^(\d+-\d+-\d+)(.*)$/)
  return (
    <bdi dir="ltr" className={`gval ${className ?? ''}`}>
      {match ? (
        <>
          <span className="gval-main">{match[1]}</span>
          {match[2] ? (
            <>
              <wbr />
              <span className="gval-extra">{match[2]}</span>
            </>
          ) : null}
        </>
      ) : (
        <span className="gval-main">{value}</span>
      )}
    </bdi>
  )
}

const LTR_RUN = /(\+?\d[\d ]{5,}\d|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g

/** Wraps phone numbers and email addresses in plain copy so they keep their order in Arabic. */
export function Isolated({ text }: { text: string }) {
  const parts = text.split(LTR_RUN)
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <bdi dir="ltr" key={index}>
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </>
  )
}

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉'

/** Chemical formulas such as P₂O₅, with real subscripts because the Latin font subsets lack those glyphs. */
export function Chem({ text }: { text: string }) {
  const parts = text.split(/([₀-₉]+)/)
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <sub key={index}>{[...part].map((char) => SUBSCRIPTS.indexOf(char)).join('')}</sub> : part,
      )}
    </>
  )
}

/** Left-to-right isolate for phone numbers, codes and Latin strings in Arabic text. */
export function Ltr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={className}>
      {children}
    </bdi>
  )
}

export function PackImage({
  product,
  size = 'lg',
  sizes,
  className,
  style,
  eager,
  decorative,
  ...rest
}: {
  product: Product
  size?: 'lg' | 'sm' | 'xs'
  sizes?: string
  className?: string
  style?: CSSProperties
  eager?: boolean
  decorative?: boolean
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>) {
  const { tr } = useLang()
  const ratio = product.size.h / product.size.w
  const smH = 640
  const smW = Math.round(smH / ratio)
  const srcSet =
    size === 'xs'
      ? undefined
      : `${pack(product.id, 'sm')} ${smW}w, ${pack(product.id, 'lg')} ${product.size.w}w`
  return (
    <img
      className={className}
      style={style}
      src={pack(product.id, size === 'xs' ? 'xs' : size === 'sm' ? 'sm' : 'lg')}
      srcSet={srcSet}
      sizes={sizes}
      width={product.size.w}
      height={product.size.h}
      alt={decorative ? '' : tr(product.alt)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      {...rest}
    />
  )
}

export function SceneImage({
  name,
  alt,
  width,
  height,
  className,
  eager,
  sizes = '100vw',
  style,
}: {
  name: string
  alt: string
  width: number
  height: number
  className?: string
  eager?: boolean
  sizes?: string
  style?: CSSProperties
}) {
  return (
    <img
      className={className}
      src={scene(name)}
      srcSet={`${scene(name, 'sm')} 720w, ${scene(name)} ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
      draggable={false}
    />
  )
}

export function Illus({ className }: { className?: string }) {
  const { tr } = useLang()
  return <span className={`illus ${className ?? ''}`}>{tr(ui.illustrative)}</span>
}

const NPK_MAX = 60

export function NpkBars({ npk, extras, compact }: { npk: [number, number, number]; extras?: string; compact?: boolean }) {
  const labels = ['N', 'P₂O₅', 'K₂O']
  const tones = ['n', 'p', 'k']
  return (
    <div className={`npk ${compact ? 'is-compact' : ''}`}>
      {npk.map((value, index) => (
        <div className={`npk-row tone-${tones[index]}`} key={tones[index]}>
          <span className="npk-label" dir="ltr">
            <Chem text={labels[index]} />
          </span>
          <span className="npk-track">
            <span className="npk-fill" style={{ '--v': value / NPK_MAX } as CSSProperties} />
          </span>
          <span className="npk-value" dir="ltr">
            {value}
          </span>
        </div>
      ))}
      {extras ? (
        <p className="npk-extras" dir="ltr">
          {extras}
        </p>
      ) : null}
    </div>
  )
}

export function BadgeList({ product, className }: { product: Product; className?: string }) {
  const { tr } = useLang()
  if (!product.badges.length && !product.marks?.length) return null
  return (
    <ul className={`badges ${className ?? ''}`}>
      {product.badges.map((id) => {
        const badge = badges[id]
        return (
          <li className={`badge badge-${id}`} key={id}>
            {id === 'made-uae' ? <span className="badge-flag" aria-hidden /> : null}
            {id === 'made-eu' ? <span className="badge-eu" aria-hidden /> : null}
            {badge.note ? <small>{tr(badge.note)}</small> : null}
            <span>{tr(badge.label)}</span>
          </li>
        )
      })}
      {product.marks
        ?.filter((mark) => !product.badges.some((id) => badges[id].label.en === mark))
        .map((mark) => (
          <li className="badge badge-mark" key={mark}>
            <span dir="ltr">{mark}</span>
          </li>
        ))}
    </ul>
  )
}
