import { contact, MAP_URL } from '../content/site'
import { useLang } from '../lib/i18n'
import { PinIcon } from './Icons'

export function MapPin() {
  const { tr } = useLang()
  return (
    <a className="map-pin" href={MAP_URL} target="_blank" rel="noopener noreferrer">
      <span className="map-pin-mark" aria-hidden="true">
        <PinIcon size={28} />
      </span>
      <span>
        <strong>{tr(contact.mapPlace)}</strong>
        <small>{tr(contact.mapNote)}</small>
        <em>{tr(contact.openMap)}</em>
      </span>
    </a>
  )
}
