import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookingProvider } from '../../context/BookingContext'
import { LanguageProvider } from '../../context/LanguageContext'
import Pricing from './Pricing'

describe('Pricing', () => {
  it('shows Website Packages in IDR by default and switches to Monthly Care on toggle', async () => {
    const user = userEvent.setup()

    render(
      <LanguageProvider initialLang="id">
        <BookingProvider>
          <Pricing />
        </BookingProvider>
      </LanguageProvider>
    )

    expect(screen.getByText('Rp 750.000')).toBeInTheDocument()
    expect(screen.getByText('Rp 1.600.000')).toBeInTheDocument()
    expect(screen.getByText('Rp 2.900.000')).toBeInTheDocument()
    expect(screen.getByText('Paling Populer')).toBeInTheDocument()

    const maintenanceBtn = screen.getByRole('button', { name: 'Maintenance Bulanan' })
    await user.click(maintenanceBtn)

    expect(await screen.findByText('Rp 300.000')).toBeInTheDocument()
    expect(await screen.findByText('Rp 500.000')).toBeInTheDocument()
    expect(await screen.findByText('Rp 700.000')).toBeInTheDocument()
    expect(screen.getAllByText('/bln').length).toBeGreaterThanOrEqual(1)
  })

  it('triggers booking callback with preset budget and service when clicking form CTA', async () => {
    const user = userEvent.setup()
    const onSelectTier = vi.fn()

    render(
      <LanguageProvider initialLang="id">
        <BookingProvider>
          <Pricing onSelectTier={onSelectTier} />
        </BookingProvider>
      </LanguageProvider>
    )

    const formButtons = screen.getAllByRole('button', { name: /konsultasi via form/i })
    await user.click(formButtons[1])
    expect(onSelectTier).toHaveBeenCalledWith({
      budget: 'tier-compro',
      service: 'company-profile',
    })
  })
})
