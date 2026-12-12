import type { Product } from '../content/site'

export function Grade({ product }: { product: Product }) {
  if (product.stat.type === 'volume') {
    return (
      <p className="grade" dir="ltr" aria-label={`${product.stat.n} ${product.stat.unit}`}>
        <span aria-hidden="true">
          <span data-to={product.stat.n}>{product.stat.n}</span>
          <small className="inline">{product.stat.unit}</small>
        </span>
      </p>
    )
  }
  const { n, p, k, suffix } = product.stat
  const label = `${n}-${p}-${k}${suffix}`
  return (
    <p className="grade" dir="ltr" aria-label={label}>
      <span aria-hidden="true">
        <span data-to={n}>{n}</span>-<span data-to={p}>{p}</span>-<span data-to={k}>{k}</span>
        {suffix ? <small className={suffix.length > 6 ? undefined : 'inline'}>{suffix}</small> : null}
      </span>
    </p>
  )
}
