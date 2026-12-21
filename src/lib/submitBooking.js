const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

function createSubmitError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

/**
 * Mengirim brief konsultasi ke email GridRecto melalui Web3Forms (utama)
 * atau Formspree (alternatif) berdasarkan environment variable Vite:
 * - VITE_WEB3FORMS_ACCESS_KEY
 * - VITE_FORMSPREE_ENDPOINT
 */
export async function submitBooking(payload) {
  // Honeypot anti-spam: abaikan secara diam-diam jika diisi bot
  if (payload.website) {
    return { ok: true }
  }

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim()
  const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim()

  if (web3FormsKey) {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `[GridRecto] Brief Baru: ${payload.serviceLabel || payload.service} — ${payload.name}`,
        from_name: 'GridRecto Website',
        replyto: payload.email,
        name: payload.name,
        email: payload.email,
        whatsapp: payload.whatsapp || '-',
        company: payload.company || '-',
        service: payload.serviceLabel || payload.service,
        budget: payload.budgetLabel || payload.budget,
        message: payload.message,
        language: payload.language || 'id',
        botcheck: Boolean(payload.website),
      }),
    })

    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.success) {
      throw createSubmitError(
        'REQUEST_FAILED',
        data?.message || 'Web3Forms submission failed'
      )
    }

    return { ok: true, provider: 'web3forms' }
  }

  if (formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        whatsapp: payload.whatsapp || '-',
        company: payload.company || '-',
        service: payload.serviceLabel || payload.service,
        budget: payload.budgetLabel || payload.budget,
        message: payload.message,
        language: payload.language || 'id',
      }),
    })

    if (!response.ok) {
      throw createSubmitError('REQUEST_FAILED', 'Formspree submission failed')
    }

    return { ok: true, provider: 'formspree' }
  }

  throw createSubmitError(
    'NOT_CONFIGURED',
    'Form endpoint belum dikonfigurasi (VITE_WEB3FORMS_ACCESS_KEY / VITE_FORMSPREE_ENDPOINT).'
  )
}
