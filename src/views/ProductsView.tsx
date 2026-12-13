import { useEffect, useState } from 'react'
import { BadgeList, Grade, Illus, NpkBars, PackImage, SceneImage } from '../components/Bits'
import { catalogTabs, productUi, ranges } from '../content/ia'
import { catalogFor, productById, productWhatsApp, productsFor, shortName, type CatalogId, type Product } from '../content/products'
import { textMatches } from '../content/search'
import { shelf, spotlight, WHATSAPP } from '../content/site'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/router'

type Range = (typeof ranges)[number]

const catalogIds = new Set(ranges.map((range) => range.id))

function packHaystack(product: Product, range: Range | undefined) {
  return [
    product.brand,
    product.grade,
    product.name.en,
    product.name.ar,
    product.summary.en,
    product.summary.ar,
    product.form.en,
    product.form.ar,
    product.pack.en,
    product.pack.ar,
    range?.title.en ?? '',
    range?.title.ar ?? '',
    ...product.printed.flatMap((line) => [line.en, line.ar]),
  ]
}

export function ProductsView() {
  const { tr, lang } = useLang()
  const { route, navigate, tick } = useSite()
  const [query, setQuery] = useState('')
  const focus = route.focus
  const cat: CatalogId | 'all' =
    focus?.startsWith('cat-') && catalogIds.has(focus.slice(4) as CatalogId)
      ? (focus.slice(4) as CatalogId)
      : 'all'
  const openId = focus && productById(focus) ? focus : undefined

  useEffect(() => {
    if (openId) setQuery('')
  }, [openId, tick])

  const active = cat === 'all' ? undefined : ranges.find((range) => range.id === cat)
  const packs = productsFor(cat).filter((product) => {
    if (!query.trim()) return true
    const range = ranges.find((item) => item.id === catalogFor(product.id))
    return textMatches(query, packHaystack(product, range))
  })
  const rangeCards =
    query.trim().length > 0
      ? ranges.filter((range) => textMatches(query, [range.title.en, range.title.ar, range.body.en, range.body.ar]))
      : cat === 'all'
        ? ranges.filter((range) => productsFor(range.id).length === 0)
        : active && packs.length === 0
          ? [active]
          : []
  const showLineup = cat === 'soil' || packs.some((product) => product.id.startsWith('sapro'))

  return (
    <div className="view" id={focus?.startsWith('cat-') ? focus : 'products-page'}>
      <header className="view-intro">
        <p className="eyebrow">{tr(productUi.eyebrow)}</p>
        <h1 className="display-m">{tr(productUi.title)}</h1>
        <p className="lede">{tr(productUi.lead)}</p>
      </header>

      <div className="catalogue-tools">
        <label className="search-field">
          <span className="sr-only">{tr(productUi.searchLabel)}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr(productUi.search)}
            type="search"
          />
        </label>
        <div className="tabs" role="tablist" aria-label={tr(productUi.filters)}>
          {catalogTabs.map((tab) => {
            const selected = tab.id === cat && !openId
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => navigate('products', tab.id === 'all' ? undefined : `cat-${tab.id}`)}
              >
                {tr(tab.label)}
              </button>
            )
          })}
        </div>
      </div>

      {active && packs.length > 0 ? <p className="quiet catalogue-note">{tr(active.body)}</p> : null}

      <p className="result-count" aria-live="polite">
        {tr(productUi.showing).replace('{n}', String(packs.length))}
      </p>

      {packs.length === 0 ? <p className="empty-note">{tr(query.trim() ? productUi.emptyPacks : productUi.emptyRange)}</p> : null}

      <ul className="pack-grid">
        {packs.map((product) => {
          const open = openId === product.id
          return (
            <li key={product.id} id={product.id} className={open ? 'is-open' : undefined}>
              <article className="pack-card">
                <div className="pack-stage">
                  <PackImage product={product} size={open ? 'lg' : 'sm'} sizes="(max-width: 720px) 80vw, 280px" />
                </div>
                <div className="pack-body">
                  <p className="pack-brand" dir="ltr">
                    {product.brand}
                  </p>
                  <h2>{shortName(product, lang)}</h2>
                  <p className="pack-grade">
                    <Grade value={product.grade} />
                  </p>
                  <p>{tr(product.summary)}</p>
                  <p className="pack-meta">
                    <span>{tr(product.form)}</span>
                    <span>{tr(product.pack)}</span>
                  </p>
                  <BadgeList product={product} />
                  <div className="pack-actions">
                    <button
                      type="button"
                      className="btn btn-ghost is-small"
                      aria-expanded={open}
                      onClick={() => navigate('products', open ? (cat === 'all' ? undefined : `cat-${cat}`) : product.id)}
                    >
                      {tr(open ? productUi.closeSpecs : productUi.specs)}
                    </button>
                    <a className="btn btn-solid is-small" href={productWhatsApp(product, lang)} target="_blank" rel="noopener noreferrer">
                      {tr(spotlight.enquireShort)}
                    </a>
                  </div>
                  {open ? (
                    <div className="pack-facts">
                      {product.npk ? <NpkBars npk={product.npk} extras={product.extras} /> : null}
                      <h3>{tr(spotlight.printed)}</h3>
                      <ul>
                        {product.printed.map((line) => (
                          <li key={line.en}>{tr(line)}</li>
                        ))}
                      </ul>
                      {product.origin ? (
                        <p>
                          {tr(spotlight.marks)}: {tr(product.origin)}
                        </p>
                      ) : null}
                      {product.storage ? <p>{tr(product.storage)}</p> : null}
                      {product.makes ? (
                        <p>
                          {tr(productUi.makes)} <bdi dir="ltr">{product.makes}</bdi> {tr(productUi.litres)}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      {showLineup && (cat === 'soil' || cat === 'all' || query.trim().length > 0) ? (
        <section className="lineup" id="sapro-lineup" aria-labelledby="lineup-title">
          <h2 id="lineup-title">{tr(productUi.lineup)}</h2>
          <ul>
            {productsFor('soil').map((product) => (
              <li key={product.id}>
                <PackImage product={product} size="xs" sizes="120px" />
                <strong>{tr(product.pack)}</strong>
                {product.makes ? (
                  <span>
                    <bdi dir="ltr">{product.makes}</bdi> {tr(productUi.litres)}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {rangeCards.length > 0 ? (
        <section className="range-block" aria-labelledby="range-title">
          <h2 id="range-title">{tr(cat === 'all' && !query.trim() ? productUi.other : productUi.filters)}</h2>
          <ul className="range-grid">
            {rangeCards.map((range) => (
              <li key={range.id}>
                <article className="range-card">
                  <div className="range-photo">
                    <SceneImage
                      name={range.image}
                      alt={tr(range.alt)}
                      width={range.width}
                      height={range.height}
                      sizes="(max-width: 720px) 100vw, 360px"
                    />
                    <Illus />
                  </div>
                  <div>
                    <h3>{tr(range.title)}</h3>
                    <p>{tr(range.body)}</p>
                    <p className="quiet">{tr(shelf.noPrices)}</p>
                    <a className="btn btn-ghost is-small" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                      {tr(spotlight.enquire)}
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
