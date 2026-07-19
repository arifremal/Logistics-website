import { useEffect, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/site'
import { useLanguage } from '../i18n'

const SERVICE_VALUES = [
  'Copilot Training',
  'AI Agents',
  'Full Operations Platform',
  'Not sure yet',
]

export default function AssessmentForm({ defaultService = 'Not sure yet' }) {
  const { t, m, isRtl } = useLanguage()
  const serviceLabels = [
    m.form.services.copilot,
    m.form.services.agents,
    m.form.services.platform,
    m.form.services.unsure,
  ]

  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: defaultService,
    message: '',
    website: '',
  })

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: defaultService }))
  }, [defaultService])

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.website) return

    setStatus('loading')

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
        '1d64bca9-751c-4c83-b142-978db27a80b3'

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Logistics Assessment: ${form.company}`,
          from_name: 'Gulf AI Logistics',
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
          botcheck: false,
        }),
      })

      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Request failed')

      setStatus('success')
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: defaultService,
        message: '',
        website: '',
      })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-10 text-center">
        <p className="text-lg font-semibold text-brand-primary">
          {t('form.success')}
        </p>
      </div>
    )
  }

  return (
    <form
      id="assessmentForm"
      onSubmit={handleSubmit}
      className="grid gap-4 md:grid-cols-2"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update('website')}
        />
      </div>

      <Field label={t('form.name')} required>
        <input
          type="text"
          required
          placeholder={t('form.namePh')}
          value={form.name}
          onChange={update('name')}
          className={inputClass}
        />
      </Field>

      <Field label={t('form.company')} required>
        <input
          type="text"
          required
          placeholder={t('form.companyPh')}
          value={form.company}
          onChange={update('company')}
          className={inputClass}
        />
      </Field>

      <Field label={t('form.email')} required>
        <input
          type="email"
          required
          placeholder={t('form.emailPh')}
          value={form.email}
          onChange={update('email')}
          className={inputClass}
        />
      </Field>

      <Field label={t('form.phone')}>
        <input
          type="tel"
          placeholder={t('form.phonePh')}
          value={form.phone}
          onChange={update('phone')}
          className={inputClass}
          dir="ltr"
        />
      </Field>

      <Field label={t('form.interest')} required className="md:col-span-2">
        <select
          required
          value={form.service}
          onChange={update('service')}
          className={inputClass}
        >
          {SERVICE_VALUES.map((value, i) => (
            <option key={value} value={value}>
              {serviceLabels[i]}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t('form.message')} className="md:col-span-2">
        <textarea
          rows={4}
          placeholder={t('form.messagePh')}
          value={form.message}
          onChange={update('message')}
          className={`${inputClass} min-h-[110px] resize-y`}
          dir="auto"
        />
      </Field>

      {status === 'error' && (
        <p className="md:col-span-2 text-sm text-red-600">
          {t('form.error', { email: CONTACT_EMAIL })}
        </p>
      )}

      <div className="md:col-span-2 pt-1">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-accent/25 transition hover:bg-brand-blue hover:shadow-brand-blue/30 disabled:opacity-70"
        >
          {status === 'loading' ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              {t('form.submit')}
              <ArrowRight
                className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                  isRtl ? 'rotate-180 group-hover:-translate-x-0.5 group-hover:translate-x-0' : ''
                }`}
              />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function Field({ label, required, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-brand-primary">
        {label}
        {required && <span className="text-brand-accent"> *</span>}
      </span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-xl border border-brand-secondary bg-brand-bg px-4 py-3 text-brand-text placeholder:text-brand-muted/60 outline-none transition focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/20'
