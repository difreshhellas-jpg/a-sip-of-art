import { useId, useRef, useState } from 'react'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function NewsletterForm() {
  const { t } = useLang()
  const inputId = useId()
  const errorId = useId()
  const statusId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState('')
  const [errorKey, setErrorKey] = useState<DictKey | null>(null)
  const [status, setStatus] = useState<Status>('idle')

  function validate(email: string): DictKey | null {
    if (!email.trim()) return 'footer.error.empty'
    if (!EMAIL_RE.test(email)) return 'footer.error.invalid'
    return null
  }

  function handleBlur() {
    // Validate on blur, not on every keystroke.
    if (value.trim()) setErrorKey(validate(value))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const err = validate(value)
    if (err) {
      setErrorKey(err)
      setStatus('error')
      inputRef.current?.focus()
      return
    }
    setErrorKey(null)
    setStatus('submitting')
    window.setTimeout(() => {
      setStatus('success')
      setValue('')
    }, 700)
  }

  return (
    <form className="footer__newsletter" onSubmit={handleSubmit} noValidate>
      <label className="footer__field-label" htmlFor={inputId}>
        {t('footer.newsletter.label')} <span aria-hidden="true">*</span>
      </label>
      <div className="footer__field-row">
        <input
          ref={inputRef}
          id={inputId}
          className="footer__input"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={value}
          required
          aria-required="true"
          aria-invalid={errorKey ? 'true' : undefined}
          aria-describedby={errorKey ? errorId : undefined}
          onChange={(e) => {
            setValue(e.target.value)
            if (errorKey) setErrorKey(null)
            if (status === 'error') setStatus('idle')
          }}
          onBlur={handleBlur}
          disabled={status === 'submitting' || status === 'success'}
        />
        <button
          type="submit"
          className="footer__submit"
          disabled={status === 'submitting' || status === 'success'}
        >
          {status === 'submitting' ? t('footer.sending') : t('footer.subscribe')}
        </button>
      </div>

      {errorKey && (
        <p id={errorId} className="footer__field-error" role="alert">
          {t(errorKey)}
        </p>
      )}

      <p id={statusId} className="footer__field-status" role="status" aria-live="polite">
        {status === 'success' ? t('footer.success') : ''}
      </p>
    </form>
  )
}
