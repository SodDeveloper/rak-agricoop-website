import { asset } from '../content/types'

const mark = { src: 'brand/cooperative-mark.png', w: 2432, h: 2190 }
const word = { src: 'brand/agricoop-wordmark.png', w: 1280, h: 658 }

export function BrandLockup({ variant = 'header' }: { variant?: 'header' | 'hero' | 'footer' }) {
  return (
    <span className={`lockup lockup-${variant}`}>
      <img
        className="lockup-mark"
        src={asset(mark.src)}
        width={mark.w}
        height={mark.h}
        alt=""
        decoding="async"
      />
      <img
        className="lockup-word"
        src={asset(word.src)}
        width={word.w}
        height={word.h}
        alt=""
        decoding="async"
      />
    </span>
  )
}
