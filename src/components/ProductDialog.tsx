import { useEffect, useRef } from 'react'
import { media, productWa, products } from '../content/site'
import { useLang } from '../context/providers'
import { getLenis } from '../lib/scroll'
import { Grade } from './Grade'

export function ProductDialog({ id, onClose }: { id: string | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { lang, tr } = useLang()
  const product = products.find((item) => item.id === id) ?? null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (product && !dialog.open) dialog.showModal()
    if (!product && dialog.open) dialog.close()
  }, [product])

  useEffect(() => {
    if (!product) return
    const lenis = getLenis()
    lenis?.stop()
    return () => lenis?.start()
  }, [product])

  if (!product) return null

  return (
    <dialog
      ref={ref}
      className="product-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="dialog-layout">
        <div
          className={`dialog-visual mode-${product.mode}`}
          style={product.scene ? { backgroundImage: `url(${media(product.scene)})` } : undefined}
        >
          <img src={media(product.image)} alt={tr(product.alt)} width={product.width} height={product.height} />
        </div>
        <div className="dialog-copy">
          <p className="eyebrow">{tr(product.groupLabel)}</p>
          <Grade product={product} />
          <h2 id="dialog-title">{tr(product.name)}</h2>
          <h3>{tr({ en: 'Reading the grade', ar: 'قراءة الدرجة' })}</h3>
          <p>{tr(product.meaning)}</p>
          <h3>{tr({ en: 'Printed on the pack', ar: 'مطبوع على العبوة' })}</h3>
          <ul>
            {product.claims.map((claim) => (
              <li key={claim.en}>{tr(claim)}</li>
            ))}
          </ul>
          <p className="draft-note">
            {tr({
              en: 'Arabic product text is a draft for the cooperative to review.',
              ar: 'النص العربي للمنتجات مسودة بانتظار مراجعة الجمعية.',
            })}
          </p>
          <div className="copy-actions">
            <a className="btn btn-green" href={productWa(product, lang)} target="_blank" rel="noreferrer">
              {tr({ en: 'Enquire on WhatsApp', ar: 'استفسر عبر واتساب' })}
            </a>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              {tr({ en: 'Close', ar: 'إغلاق' })}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
