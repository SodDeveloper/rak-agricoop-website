import { asset } from '../content/types'

const mark = { src: 'brand/cooperative-mark.png', w: 2432, h: 2190 }
const word = { src: 'brand/agricoop-wordmark.png', w: 1280, h: 658 }

/** Header: the cooperative's mark alone. Footer: the AGRICOOP wordmark alone. */
export function BrandLockup({ variant = 'header' }: { variant?: 'header' | 'footer' }) {
  const logo = variant === 'header' ? mark : word
  return (
    <span className={'lockup lockup-' + variant}>
      <img
        className={variant === 'header' ? 'lockup-mark' : 'lockup-word'}
        src={asset(logo.src)}
        width={logo.w}
        height={logo.h}
        alt=""
        decoding="async"
      />
    </span>
  )
}
