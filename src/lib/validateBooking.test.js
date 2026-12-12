import { describe, expect, it } from 'vitest'
import { validateBooking } from './validateBooking'

const VALID_PAYLOAD = {
  name: 'Alex Morgan',
  email: 'alex@acme.io',
  company: 'Acme Inc.',
  service: 'Digital Product Design',
  budget: '$5k - $10k',
  message: 'We need a redesign of our onboarding dashboard before Q1.',
}

describe('validateBooking', () => {
  it('returns errors for all required fields when empty', () => {
    const errors = validateBooking({
      name: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      message: '',
    })

    expect(Object.keys(errors).sort()).toEqual(['budget', 'email', 'message', 'name', 'service'])
  })

  it('rejects malformed email addresses like hello@', () => {
    const errors = validateBooking({
      ...VALID_PAYLOAD,
      email: 'hello@',
    })

    expect(errors.email).toBeTruthy()
  })

  it('requires project details between 20 and 1000 characters', () => {
    const tooShort = validateBooking({
      ...VALID_PAYLOAD,
      message: '1234567890123456789',
    })
    expect(tooShort.message).toBeTruthy()

    const minValid = validateBooking({
      ...VALID_PAYLOAD,
      message: '12345678901234567890',
    })
    expect(minValid).toEqual({})
  })

  it('returns an empty object when all fields are valid', () => {
    expect(validateBooking(VALID_PAYLOAD)).toEqual({})
  })
})
