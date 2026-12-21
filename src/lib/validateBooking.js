import { TRANSLATIONS } from '../data/translations'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_MESSAGE_LENGTH = 20
export const MAX_MESSAGE_LENGTH = 1000

export function validateBooking(values, lang = 'id') {
  const copy = (TRANSLATIONS[lang] || TRANSLATIONS.id).booking.validation
  const errors = {}
  const name = (values.name || '').trim()
  const email = (values.email || '').trim()
  const whatsapp = (values.whatsapp || '').trim()
  const service = (values.service || '').trim()
  const budget = (values.budget || '').trim()
  const message = (values.message || '').trim()

  if (!name) {
    errors.name = copy.nameRequired
  } else if (name.length < 2) {
    errors.name = copy.nameMin
  }

  if (!email) {
    errors.email = copy.emailRequired
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = copy.emailInvalid
  }

  if (whatsapp) {
    const digitsOnly = whatsapp.replace(/\D/g, '')
    if (digitsOnly.length < 9 || digitsOnly.length > 16) {
      errors.whatsapp = copy.whatsappInvalid
    }
  }

  if (!service) {
    errors.service = copy.serviceRequired
  }

  if (!budget) {
    errors.budget = copy.budgetRequired
  }

  if (!message) {
    errors.message = copy.messageRequired
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = copy.messageMin(message.length, MIN_MESSAGE_LENGTH)
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = copy.messageMax(MAX_MESSAGE_LENGTH)
  }

  return errors
}
