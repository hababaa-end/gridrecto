const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_MESSAGE_LENGTH = 20
export const MAX_MESSAGE_LENGTH = 1000

export function validateBooking(values) {
  const errors = {}
  const name = (values.name || '').trim()
  const email = (values.email || '').trim()
  const service = (values.service || '').trim()
  const budget = (values.budget || '').trim()
  const message = (values.message || '').trim()

  if (!name) {
    errors.name = 'Please enter your full name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your work email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!service) {
    errors.service = 'Please select the service you are looking for.'
  }

  if (!budget) {
    errors.budget = 'Please choose an estimated budget range.'
  }

  if (!message) {
    errors.message = 'Please share a brief overview of your project.'
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters (${message.length}/${MIN_MESSAGE_LENGTH}).`
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Please keep project details under ${MAX_MESSAGE_LENGTH} characters.`
  }

  return errors
}
