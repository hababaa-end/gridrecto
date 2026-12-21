import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookingProvider } from '../../context/BookingContext'
import { useBooking } from '../../context/useBooking'
import { LanguageProvider } from '../../context/LanguageContext'
import * as submitModule from '../../lib/submitBooking'
import Pricing from '../sections/Pricing'
import BookingModal from './BookingModal'

function ModalTrigger({ options }) {
  const { openBooking } = useBooking()
  return (
    <button type="button" onClick={() => openBooking(options)}>
      Open Booking
    </button>
  )
}

function Providers({ children, lang = 'id' }) {
  return (
    <LanguageProvider initialLang={lang}>
      <BookingProvider>{children}</BookingProvider>
    </LanguageProvider>
  )
}

describe('BookingModal', () => {
  it('shows and focuses error summary when submitted empty', async () => {
    const user = userEvent.setup()

    render(
      <Providers>
        <ModalTrigger />
        <BookingModal />
      </Providers>
    )

    await user.click(screen.getByRole('button', { name: 'Open Booking' }))
    await user.click(screen.getByRole('button', { name: /kirim brief konsultasi/i }))

    const alert = await screen.findByRole('alert')
    expect(alert).toBeInTheDocument()
    expect(document.activeElement).toBe(alert)
  })

  it('submits valid booking and renders personalized success state', async () => {
    const user = userEvent.setup()
    const submitSpy = vi
      .spyOn(submitModule, 'submitBooking')
      .mockResolvedValueOnce({ ok: true })

    render(
      <Providers>
        <ModalTrigger />
        <BookingModal />
      </Providers>
    )

    await user.click(screen.getByRole('button', { name: 'Open Booking' }))

    await user.type(screen.getByLabelText(/nama lengkap/i), 'Budi Santoso')
    await user.type(screen.getByLabelText(/alamat email/i), 'budi@bisnisanda.com')
    await user.type(screen.getByLabelText(/nomor whatsapp/i), '081234567890')
    await user.selectOptions(screen.getByLabelText(/jenis website/i), 'company-profile')
    await user.click(screen.getByRole('button', { name: /Mulai Rp 1\.600\.000/i }))
    await user.type(
      screen.getByLabelText(/ceritakan kebutuhan website/i),
      'Kami butuh website company profile rapi untuk usaha katering di Jakarta.'
    )

    await user.click(screen.getByRole('button', { name: /kirim brief konsultasi/i }))

    await waitFor(() => {
      expect(submitSpy).toHaveBeenCalledTimes(1)
    })
    expect(
      await screen.findByText(/Terima kasih, Budi\. Brief Anda sudah kami terima\./i)
    ).toBeInTheDocument()

    submitSpy.mockRestore()
  })

  it('prefills budget when opened from Company Profile pricing card', async () => {
    const user = userEvent.setup()

    render(
      <Providers>
        <Pricing />
        <BookingModal />
      </Providers>
    )

    const formButtons = screen.getAllByRole('button', { name: /konsultasi via form/i })
    await user.click(formButtons[1])

    const budgetBtn = await screen.findByRole('button', { name: /Mulai Rp 1\.600\.000/i })
    expect(budgetBtn).toHaveAttribute('aria-pressed', 'true')
  })
})
