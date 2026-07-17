import { useLang } from '../../i18n/LanguageContext'
import './LanguageToggle.css'

export function LanguageToggle() {
  const { lang, toggle, t } = useLang()
  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={toggle}
      aria-label={t('lang.aria')}
    >
      <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
      <span aria-hidden="true" className="lang-toggle__sep">·</span>
      <span className={lang === 'el' ? 'is-active' : ''}>ΕΛ</span>
    </button>
  )
}
