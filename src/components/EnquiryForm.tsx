import { useEffect, useState, type FormEvent } from 'react'
import { formUi } from '../content/ia'
import { WHATSAPP } from '../content/site'
import type { Copy } from '../content/types'
import { useLang } from '../lib/i18n'

export type EnquiryKind = { value: string; label: Copy }

export function EnquiryForm({
  id,
  kinds,
  kindLabel,
  placeholder,
  preset,
  phoneRequired = false,
}: {
  id: string
  kinds: EnquiryKind[]
  kindLabel: Copy
  placeholder: Copy
  preset?: string
  phoneRequired?: boolean
}) {
  const { tr, lang } = useLang()
  const [kind, setKind] = useState(preset && kinds.some((item) => item.value === preset) ? preset : '')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)
  const [done, setDone] = useState<string | null>(null)

  useEffect(() => {
    if (!preset) return
    setKind(preset)
  }, [preset])

  const reset = () => {
    setDone(null)
    setError(false)
    setMessage('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const selected = kinds.find((item) => item.value === kind)
    const phoneOk = !phoneRequired || phone.trim().length > 0
    const emailOk = email.trim() === '' || email.includes('@')
    if (!selected || !name.trim() || !message.trim() || !phoneOk || !emailOk) {
      setError(true)
      return
    }
    setError(false)
    const topic = `${selected.label.en} / ${selected.label.ar}`
    const text =
      lang === 'ar'
        ? `مرحباً أجريكوب،\nالاسم: ${name.trim()}\nالهاتف: ${phone.trim() || '—'}\nالبريد: ${email.trim() || '—'}\nالموضوع: ${topic}\n\n${message.trim()}`
        : `Hello AGRICOOP,\nName: ${name.trim()}\nPhone: ${phone.trim() || '—'}\nEmail: ${email.trim() || '—'}\nTopic: ${topic}\n\n${message.trim()}`
    const url = `${WHATSAPP}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setDone(url)
  }

  if (done) {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">{tr(formUi.doneEyebrow)}</p>
        <h3>{tr(formUi.doneTitle)}</h3>
        <p>{tr(formUi.doneBody)}</p>
        <a className="btn btn-solid" href={done} target="_blank" rel="noopener noreferrer">
          {tr(formUi.fallback)}
        </a>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          {tr(formUi.another)}
        </button>
      </div>
    )
  }

  return (
    <form className="enquiry" id={id} onSubmit={submit} noValidate>
      <label className="field">
        <span>{tr(kindLabel)}</span>
        <select value={kind} onChange={(event) => setKind(event.target.value)} required>
          <option value="">{tr(placeholder)}</option>
          {kinds.map((item) => (
            <option key={item.value} value={item.value}>
              {tr(item.label)}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{tr(formUi.name)}</span>
        <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
      </label>
      <div className="field-row">
        <label className="field">
          <span>{tr(phoneRequired ? formUi.phone : formUi.phoneOptional)}</span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            required={phoneRequired}
          />
        </label>
        <label className="field">
          <span>{tr(formUi.email)}</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            inputMode="email"
            dir="ltr"
          />
        </label>
      </div>
      <label className="field">
        <span>{tr(formUi.message)}</span>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {tr(formUi.required)}
        </p>
      ) : null}
      <button className="btn btn-solid" type="submit">
        {tr(formUi.send)}
      </button>
      <p className="form-note">{tr(formUi.note)}</p>
    </form>
  )
}
