import { useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '../../data/pricing'
import {
  MAX_MESSAGE_LENGTH,
  MIN_MESSAGE_LENGTH,
  validateBooking,
} from '../../lib/validateBooking'
import Button from '../ui/Button'

const FIELD_IDS = {
  name: 'booking-name',
  email: 'booking-email',
  company: 'booking-company',
  service: 'booking-service',
  budget: 'booking-budget',
  message: 'booking-message',
}

const FIELD_LABELS = {
  name: 'Full name',
  email: 'Work email',
  service: 'Service',
  budget: 'Estimated budget',
  message: 'Project details',
}

const INPUT_CLASS =
  'mt-2 w-full rounded-xl border bg-ink px-4 py-3 text-sm text-fg placeholder:text-muted/60 transition-colors focus:border-lime focus:outline-none'

export default function BookingForm({ preset, onSuccess, submitFn }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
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

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      service: preset?.service || prev.service,
      budget: preset?.budget || prev.budget,
    }))
  }, [preset])

  const updateField = (field, value) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)

    if (touched[field] || hasSubmitted) {
      const nextErrors = validateBooking(nextValues)
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
    }
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const fieldErrors = validateBooking(values)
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

    const nextErrors = validateBooking(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    setIsSubmitting(true)
    try {
      await submitFn(values)
      const firstName = values.name.trim().split(/\s+/)[0] || 'there'
      onSuccess(firstName)
    } catch {
      setSubmitError('Something went wrong sending your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg))
  const showSummary = hasSubmitted && activeErrorEntries.length > 0
  const messageLen = values.message.trim().length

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
            Please fix {activeErrorEntries.length}{' '}
            {activeErrorEntries.length === 1 ? 'field' : 'fields'} before sending:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {activeErrorEntries.map(([field, msg]) => (
              <li key={field}>
                <button
                  type="button"
                  onClick={() => focusField(field)}
                  className="text-left underline underline-offset-2 hover:text-white cursor-pointer"
                >
                  {FIELD_LABELS[field]}: {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {submitError}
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
            Full name <span className="text-lime">*</span>
          </label>
          <input
            id={FIELD_IDS.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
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
            Work email <span className="text-lime">*</span>
          </label>
          <input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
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
          <label htmlFor={FIELD_IDS.company} className="block text-sm font-medium text-fg">
            Company <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id={FIELD_IDS.company}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Labs"
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            className={`${INPUT_CLASS} border-white/15`}
          />
        </div>

        <div>
          <label htmlFor={FIELD_IDS.service} className="block text-sm font-medium text-fg">
            Service <span className="text-lime">*</span>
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
            <option value="">Select a capability...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="error-service" className="mt-1.5 text-xs text-red-300">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <span id="budget-group-label" className="block text-sm font-medium text-fg">
          Estimated budget <span className="text-lime">*</span>
        </span>
        <div
          role="group"
          aria-labelledby="budget-group-label"
          aria-describedby={errors.budget ? 'error-budget' : undefined}
          className="mt-2.5 flex flex-wrap gap-2"
        >
          {BUDGET_OPTIONS.map((option, index) => {
            const selected = values.budget === option
            return (
              <button
                key={option}
                id={index === 0 ? FIELD_IDS.budget : undefined}
                type="button"
                aria-pressed={selected}
                onClick={() => updateField('budget', option)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'border-lime bg-lime text-ink font-semibold'
                    : 'border-white/15 bg-ink text-fg/85 hover:border-white/30'
                }`}
              >
                {option}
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
            Project details <span className="text-lime">*</span>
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
          placeholder="Tell us about what you are building, your timeline, and what success looks like..."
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
        <p className="text-xs text-muted">
          No automated spam. You will hear directly from a studio partner.
        </p>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending request...
            </>
          ) : (
            'Send inquiry'
          )}
        </Button>
      </div>
    </form>
  )
}
