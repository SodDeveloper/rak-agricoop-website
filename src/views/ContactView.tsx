import { EnquiryForm } from '../components/EnquiryForm'
import { MapPin } from '../components/MapPin'
import { contactUi, formUi } from '../content/ia'
import {
  address,
  contact,
  EMAIL,
  interests,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
  WHATSAPP_DISPLAY,
} from '../content/site'
import { useLang } from '../lib/i18n'
import { Ltr } from '../components/Bits'

export function ContactView() {
  const { tr } = useLang()

  return (
    <div className="view">
      <header className="view-intro">
        <p className="eyebrow">{tr(contactUi.pageEyebrow)}</p>
        <h1 className="display-m">{tr(contactUi.pageTitle)}</h1>
        <p className="lede">{tr(contactUi.pageLead)}</p>
      </header>
      <div className="contact-layout">
        <div className="contact-facts">
          <h2>{tr(contact.addressLabel)}</h2>
          <p>{tr(address)}</p>
          <h2>{tr(contact.phoneLabel)}</h2>
          <p>
            <a href={`tel:${PHONE_TEL}`}>
              <Ltr>{PHONE_DISPLAY}</Ltr>
            </a>
          </p>
          <h2>{tr(contact.whatsappLabel)}</h2>
          <p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Ltr>{WHATSAPP_DISPLAY}</Ltr>
            </a>
          </p>
          <h2>{tr(contact.emailLabel)}</h2>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <h2>{tr(contact.hoursLabel)}</h2>
          <p>{tr(contact.hours)}</p>
          <MapPin />
        </div>
        <aside className="enquiry-card" id="contact-enquiry">
          <h2>{tr(contact.formTitle)}</h2>
          <EnquiryForm
            id="contact-form"
            kinds={interests.map((item) => ({ value: item.value, label: item.label }))}
            kindLabel={formUi.interest}
            placeholder={formUi.interestPlaceholder}
          />
        </aside>
      </div>
    </div>
  )
}
