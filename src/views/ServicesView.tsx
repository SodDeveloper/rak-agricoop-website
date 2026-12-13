import { EnquiryForm } from '../components/EnquiryForm'
import { serviceList, serviceUi } from '../content/ia'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/router'

export function ServicesView() {
  const { tr } = useLang()
  const { route } = useSite()
  const preset = serviceList.some((item) => item.id === route.focus) ? route.focus : undefined

  return (
    <div className="view">
      <header className="view-intro">
        <p className="eyebrow">{tr(serviceUi.eyebrow)}</p>
        <h1 className="display-m">{tr(serviceUi.title)}</h1>
        <p className="lede">{tr(serviceUi.lead)}</p>
      </header>
      <div className="svc-layout">
        <ul className="svc-list">
          {serviceList.map((item, index) => (
            <li key={item.id} id={item.id}>
              <article>
                <span className="svc-num">{String(index + 1).padStart(2, '0')}</span>
                <h2>{tr(item.title)}</h2>
                <p>{tr(item.body)}</p>
              </article>
            </li>
          ))}
        </ul>
        <aside className="enquiry-card" id="service-enquiry">
          <h2>{tr(serviceUi.formTitle)}</h2>
          <EnquiryForm
            id="service-form"
            kinds={serviceList.map((item) => ({ value: item.id, label: item.title }))}
            kindLabel={serviceUi.kind}
            placeholder={serviceUi.kindPlaceholder}
            preset={preset}
            phoneRequired
          />
        </aside>
      </div>
    </div>
  )
}
