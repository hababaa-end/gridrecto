import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../App'

describe('GridRecto branding', () => {
  it('renders GRID. logo in navbar and GridRecto branding across the page without leftover Kova references', () => {
    const { container } = render(<App />)

    const navHomeLink = screen.getByRole('link', { name: 'GridRecto home' })
    expect(navHomeLink).toHaveTextContent('GRID.')

    const desktopCtaWrapper = screen.getByRole('button', { name: 'Start a Project' }).parentElement
    expect(desktopCtaWrapper).toHaveClass('hidden', 'md:block')

    expect(screen.getByText(/GridRecto\. All rights reserved\./i)).toBeInTheDocument()
    expect(screen.getAllByText('hello@gridrecto.co').length).toBeGreaterThanOrEqual(1)
    expect(container.textContent).not.toMatch(/kova/i)
  })
})
