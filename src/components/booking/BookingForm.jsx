import { useRef, useState } from 'react'
import { Loader2, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getBookingFallbackWhatsAppMessage } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'
import { getBudgetOptions, getServiceOptions } from '../../data/pricing'
import {
  MAX_MESSAGE_LENGTH,
  MIN_MESSAGE_LENGTH,
  validateBooking,
} from '../../lib/validateBooking'
import Button from '../ui/Button'

const FIELD_IDS = {
  name: 'booking-name',
  email: 'booking-email',
  whatsapp: 'booking-whatsapp',
  company: 'booking-company',
  service: 'booking-service',
  budget: 'booking-budget',
  message: 'booking-message',
}

const INPUT_CLASS =
  'mt-2 w-full rounded-xl border bg-ink px-4 py-3 text-sm text-fg placeholder:text-muted/60 transition-colors focus:border-lime focus:outline-none'

export default function BookingForm({ preset, onSuccess, submitFn }) {
  const { lang, t } = useLanguage()
  const serviceOptions = getServiceOptions(lang)
  const budgetOptions = getBudgetOptions(lang)
  const fieldsCopy = t.booking.fields

  const [values, setValues] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    service: preset?.service || '',
    budget: preset?.budget || '',
    message: '',
    website: '',
  })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const errorSummaryRef = useRef(null)

  const fieldLabels = {
    name: fieldsCopy.name,
    email: fieldsCopy.email,
    whatsapp: fieldsCopy.whatsapp,
    service: fieldsCopy.service,
    budget: fieldsCopy.budget,
    message: fieldsCopy.message,
  }

  const getOptionLabel = (options, value) =>
    options.find((opt) => opt.value === value)?.label || value

  const updateField = (field, value) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)

    if (touched[field] || hasSubmitted) {
      const nextErrors = validateBooking(nextValues, lang)
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
    }
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const fieldErrors = validateBooking(values, lang)
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }))
  }

  const focusField = (field) => {
    const targetId = FIELD_IDS[field]
    if (!targetId) return
    const el = document.getElementById(targetId)
    el?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setHasSubmitted(true)
    setSubmitError('')

    const nextErrors = validateBooking(values, lang)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    setIsSubmitting(true)
    try {
      await submitFn({
        ...values,
        serviceLabel: getOptionLabel(serviceOptions, values.service),
        budgetLabel: getOptionLabel(budgetOptions, values.budget),
        language: lang,
      })
      const firstName = values.name.trim().split(/\s+/)[0] || (lang === 'en' ? 'there' : 'Anda')
      onSuccess(firstName)
    } catch (error) {
      if (error?.code === 'NOT_CONFIGURED') {
        setSubmitError(t.booking.submitErrorUnconfigured)
      } else {
        setSubmitError(t.booking.submitErrorGeneric)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg))
  const showSummary = hasSubmitted && activeErrorEntries.length > 0
  const messageLen = values.message.trim().length

  const fallbackWaHref = buildWhatsAppUrl(
    getBookingFallbackWhatsAppMessage({
      lang,
      values: {
        ...values,
        serviceLabel: getOptionLabel(serviceOptions, values.service),
        budgetLabel: getOptionLabel(budgetOptions, values.budget),
      },
    })
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {showSummary && (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby="booking-error-summary-title"
          className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200 outline-none"
        >
          <p id="booking-error-summary-title" className="font-semibold text-red-100">
            {t.booking.errorSummaryPrefix} {activeErrorEntries.length}{' '}
            {activeErrorEntries.length === 1
              ? t.booking.errorSummaryUnitSingular
              : t.booking.errorSummaryUnitPlural}{' '}
            {t.booking.errorSummarySuffix}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {activeErrorEntries.map(([field, msg]) => (
              <li key={field}>
                <button
                  type="button"
                  onClick={() => focusField(field)}
                  className="text-left underline underline-offset-2 hover:text-white cursor-pointer"
                >
                  {fieldLabels[field]}: {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100"
        >
          <p>{submitError}</p>
          <Button
            variant="primary"
            size="sm"
            href={fallbackWaHref}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {t.booking.fallbackWaCta}
          </Button>
        </div>
      )}

      <input
        type="text"
        name="website"
        value={values.website}
        onChange={(e) => updateField('website', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={FIELD_IDS.name} className="block text-sm font-medium text-fg">
            {fieldsCopy.name} <span className="text-lime">*</span>
          </label>
          <input
            id={FIELD_IDS.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={fieldsCopy.namePlaceholder}
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={`${INPUT_CLASS} ${errors.name ? 'border-red-400/70' : 'border-white/15'}`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 text-xs text-red-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={FIELD_IDS.email} className="block text-sm font-medium text-fg">
            {fieldsCopy.email} <span className="text-lime">*</span>
          </label>
          <input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={fieldsCopy.emailPlaceholder}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${INPUT_CLASS} ${errors.email ? 'border-red-400/70' : 'border-white/15'}`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-xs text-red-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={FIELD_IDS.whatsapp} className="block text-sm font-medium text-fg">
            {fieldsCopy.whatsapp}{' '}
            <span className="text-xs font-normal text-muted">{fieldsCopy.recommended}</span>
          </label>
          <input
            id={FIELD_IDS.whatsapp}
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder={fieldsCopy.whatsappPlaceholder}
            value={values.whatsapp}
            onChange={(e) => updateField('whatsapp', e.target.value)}
            onBlur={() => handleBlur('whatsapp')}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? 'error-whatsapp' : undefined}
            className={`${INPUT_CLASS} ${
              errors.whatsapp ? 'border-red-400/70' : 'border-white/15'
            }`}
          />
          {errors.whatsapp && (
            <p id="error-whatsapp" className="mt-1.5 text-xs text-red-300">
              {errors.whatsapp}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={FIELD_IDS.company} className="block text-sm font-medium text-fg">
            {fieldsCopy.company}{' '}
            <span className="text-xs font-normal text-muted">{fieldsCopy.optional}</span>
          </label>
          <input
            id={FIELD_IDS.company}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={fieldsCopy.companyPlaceholder}
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            className={`${INPUT_CLASS} border-white/15`}
          />
        </div>
      </div>

      <div>
        <label htmlFor={FIELD_IDS.service} className="block text-sm font-medium text-fg">
          {fieldsCopy.service} <span className="text-lime">*</span>
        </label>
        <select
          id={FIELD_IDS.service}
          name="service"
          value={values.service}
          onChange={(e) => updateField('service', e.target.value)}
          onBlur={() => handleBlur('service')}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'error-service' : undefined}
          className={`${INPUT_CLASS} ${errors.service ? 'border-red-400/70' : 'border-white/15'}`}
        >
          <option value="">{fieldsCopy.servicePlaceholder}</option>
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="error-service" className="mt-1.5 text-xs text-red-300">
            {errors.service}
          </p>
        )}
      </div>

      <div>
        <span id="budget-group-label" className="block text-sm font-medium text-fg">
          {fieldsCopy.budget} <span className="text-lime">*</span>
        </span>
        <div
          role="group"
          aria-labelledby="budget-group-label"
          aria-describedby={errors.budget ? 'error-budget' : undefined}
          className="mt-2.5 flex flex-wrap gap-2"
        >
          {budgetOptions.map((option, index) => {
            const selected = values.budget === option.value
            return (
              <button
                key={option.value}
                id={index === 0 ? FIELD_IDS.budget : undefined}
                type="button"
                aria-pressed={selected}
                onClick={() => updateField('budget', option.value)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'border-lime bg-lime text-ink font-semibold'
                    : 'border-white/15 bg-ink text-fg/85 hover:border-white/30'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
        {errors.budget && (
          <p id="error-budget" className="mt-1.5 text-xs text-red-300">
            {errors.budget}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={FIELD_IDS.message} className="block text-sm font-medium text-fg">
            {fieldsCopy.message} <span className="text-lime">*</span>
          </label>
          <span
            className={`text-xs ${
              messageLen >= MIN_MESSAGE_LENGTH ? 'text-muted' : 'text-muted/75'
            }`}
          >
            {values.message.length}/{MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <textarea
          id={FIELD_IDS.message}
          name="message"
          rows={4}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder={fieldsCopy.messagePlaceholder}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${INPUT_CLASS} resize-y ${
            errors.message ? 'border-red-400/70' : 'border-white/15'
          }`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-xs text-red-300">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">{t.booking.reassurance}</p>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t.booking.submittingButton}
            </>
          ) : (
            t.booking.submitButton
          )}
        </Button>
      </div>
    </form>
  )
}
