import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookingProvider } from '../../context/BookingContext'
import Pricing from './Pricing'

describe('Pricing', () => {
  it('shows Project-Based tiers by default and switches to Monthly Retainer on toggle', async () => {
    const user = userEvent.setup()

    render(
      <BookingProvider>
        <Pricing />
      </BookingProvider>
    )

    expect(screen.getByText('$2,500')).toBeInTheDocument()
    expect(screen.getByText('Most Popular')).toBeInTheDocument()

    const retainerBtn = screen.getByRole('button', { name: 'Monthly Retainer' })
    await user.click(retainerBtn)

    expect(await screen.findByText('$1,800')).toBeInTheDocument()
    expect(screen.getAllByText('/month').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
  })

  it('triggers booking callback with preset budget when clicking Growth CTA', async () => {
    const user = userEvent.setup()
    const onSelectTier = vi.fn()

    render(
      <BookingProvider>
        <Pricing onSelectTier={onSelectTier} />
      </BookingProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Book Growth Sprint' }))
    expect(onSelectTier).toHaveBeenCalledWith({
      budget: '$5k - $10k',
      service: 'Brand Identity Systems',
    })
  })
})
