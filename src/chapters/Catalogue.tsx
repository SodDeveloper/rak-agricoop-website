import { useState } from 'react'
import { filters, media, products, type Group } from '../content/site'
import { useLang } from '../context/providers'

export function Catalogue({ onOpen }: { onOpen: (id: string) => void }) {
  const { tr } = useLang()
  const [filter, setFilter] = useState<'all' | Group>('all')
  const shown = products.filter((product) => filter === 'all' || product.group === filter)

  return (
    <section className="catalogue" id="catalogue">
      <div className="section-wrap">
        <p className="eyebrow">{tr({ en: 'The shelf', ar: 'الرف' })}</p>
        <h2>{tr({ en: 'All ten packs, ready to read.', ar: 'العبوات العشر، جاهزة للقراءة.' })}</h2>
        <p className="section-lead">
          {tr({
            en: 'Grades and claims are taken from the packaging. No prices are listed.',
            ar: 'الدرجات والعبارات مأخوذة من العبوة. لا أسعار هنا.',
          })}
        </p>
        <p className="draft-note">
          {tr({
            en: 'Arabic product text is a draft for the cooperative to review.',
            ar: 'النص العربي للمنتجات مسودة بانتظار مراجعة الجمعية.',
          })}
        </p>
        <div className="filters" role="toolbar" aria-label={tr({ en: 'Filter packs', ar: 'تصفية العبوات' })}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {tr(item.label)}
            </button>
          ))}
        </div>
        <ul className="pack-grid">
          {shown.map((product) => (
            <li key={product.id} id={`pack-${product.id}`}>
              <article className="pack-card">
                <button type="button" onClick={() => onOpen(product.id)}>
                  <span className={`card-visual mode-${product.mode}`}>
                    {product.scene ? <img className="scene" src={media(product.scene)} alt="" /> : null}
                    <img src={media(product.image)} alt={tr(product.alt)} width={product.width} height={product.height} />
                  </span>
                  <span className="card-copy">
                    <small>{tr(product.groupLabel)}</small>
                    <strong>{tr(product.name)}</strong>
                    <em dir="ltr">{product.grade}</em>
                    <span>{tr(product.pack)}</span>
                  </span>
                </button>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
