import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookingProvider } from '../../context/BookingContext'
import { useBooking } from '../../context/useBooking'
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

describe('BookingModal', () => {
  it('shows and focuses error summary when submitted empty', async () => {
    const user = userEvent.setup()

    render(
      <BookingProvider>
        <ModalTrigger />
        <BookingModal />
      </BookingProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Open Booking' }))
    await user.click(screen.getByRole('button', { name: /send inquiry/i }))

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
      <BookingProvider>
        <ModalTrigger />
        <BookingModal />
      </BookingProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Open Booking' }))

    await user.type(screen.getByLabelText(/full name/i), 'Alex Morgan')
    await user.type(screen.getByLabelText(/work email/i), 'alex@studio.co')
    await user.selectOptions(screen.getByLabelText(/service/i), 'Digital Product Design')
    await user.click(screen.getByRole('button', { name: '$5k - $10k' }))
    await user.type(
      screen.getByLabelText(/project details/i),
      'Looking to rebuild our SaaS marketing site and core product onboarding.'
    )

    await user.click(screen.getByRole('button', { name: /send inquiry/i }))

    await waitFor(() => {
      expect(submitSpy).toHaveBeenCalledTimes(1)
    })
    expect(
      await screen.findByText(/Thanks, Alex\. You're on our calendar shortlist\./i)
    ).toBeInTheDocument()

    submitSpy.mockRestore()
  })

  it('prefills budget when opened from Growth pricing card', async () => {
    const user = userEvent.setup()

    render(
      <BookingProvider>
        <Pricing />
        <BookingModal />
      </BookingProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Book Growth Sprint' }))

    const budgetBtn = await screen.findByRole('button', { name: '$5k - $10k' })
    expect(budgetBtn).toHaveAttribute('aria-pressed', 'true')
  })
})
