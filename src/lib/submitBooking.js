/**
 * Submits the discovery call request.
 * Currently simulates an async client-side submission (~1.1s).
 *
 * To connect Formspree later, replace the Promise body with:
 * const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *   body: JSON.stringify(payload),
 * })
 * if (!res.ok) throw new Error('Submission failed')
 * return res.json()
 */
export async function submitBooking(payload) {
  if (payload.website) {
    return { ok: true }
  }

  await new Promise((resolve) => setTimeout(resolve, 1100))
  return { ok: true }
}
