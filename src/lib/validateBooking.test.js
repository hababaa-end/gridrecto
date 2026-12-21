import { describe, expect, it } from 'vitest'
import { validateBooking } from './validateBooking'

const VALID_PAYLOAD = {
  name: 'Budi Santoso',
  email: 'budi@bisnisanda.com',
  whatsapp: '081234567890',
  company: 'Kopi Nusantara',
  service: 'company-profile',
  budget: 'tier-compro',
  message: 'Kami butuh website company profile untuk usaha katering dan galeri menu.',
}

describe('validateBooking', () => {
  it('returns errors for all required fields when empty', () => {
    const errors = validateBooking({
      name: '',
      email: '',
      whatsapp: '',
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

  it('validates optional whatsapp number when provided', () => {
    const invalid = validateBooking({
      ...VALID_PAYLOAD,
      whatsapp: '1234',
    })
    expect(invalid.whatsapp).toBeTruthy()

    const empty = validateBooking({
      ...VALID_PAYLOAD,
      whatsapp: '',
    })
    expect(empty.whatsapp).toBeUndefined()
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
    expect(validateBooking(VALID_PAYLOAD, 'en')).toEqual({})
  })
})
