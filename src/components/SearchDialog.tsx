import { useEffect, useMemo, useRef, useState } from 'react'
import { searchUi } from '../content/ia'
import { queryHits, searchIndex } from '../content/search'
import { useLang } from '../lib/i18n'
import { useSite } from '../lib/router'
import { CloseIcon, SearchIcon } from './Icons'

export function SearchDialog() {
  const { tr } = useLang()
  const { searchOpen, setSearchOpen, navigate } = useSite()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const index = useMemo(() => searchIndex(), [])
  const hits = queryHits(query, index)

  useEffect(() => {
    if (!searchOpen) return
    setQuery('')
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
    }
  }, [searchOpen, setSearchOpen])

  if (!searchOpen) return null

  return (
    <div className="search-layer" data-lenis-prevent>
      <button type="button" className="search-scrim" aria-label={tr(searchUi.close)} onClick={() => setSearchOpen(false)} />
      <div className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <div className="search-dialog-bar">
          <SearchIcon />
          <h2 id="search-title" className="sr-only">
            {tr(searchUi.title)}
          </h2>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr(searchUi.placeholder)}
            aria-label={tr(searchUi.title)}
            autoComplete="off"
          />
          <button type="button" className="icon-btn" aria-label={tr(searchUi.close)} onClick={() => setSearchOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <p className="search-hint">{tr(searchUi.hint)}</p>
        <ul className="search-results" aria-label={tr(searchUi.results)}>
          {query.trim().length >= 2 && hits.length === 0 ? <li className="search-empty">{tr(searchUi.empty)}</li> : null}
          {hits.map((hit) => (
            <li key={hit.key}>
              <button type="button" onClick={() => navigate(hit.view, hit.focus)}>
                <small>{tr(hit.kind)}</small>
                <strong>{tr(hit.title)}</strong>
                <span>{tr(hit.body)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
