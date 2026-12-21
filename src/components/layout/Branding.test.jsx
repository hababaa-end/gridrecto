import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../../App'

describe('GridRecto agency launch & bilingual switching', () => {
  it('renders GRID. logo, Indonesian default copy, real contact info, and switches cleanly to EN/USD', async () => {
    window.localStorage.clear()
    const user = userEvent.setup()
    const { container } = render(<App />)

    const navHomeLink = screen.getByRole('link', { name: 'Beranda GridRecto' })
    expect(navHomeLink).toHaveTextContent('GRID.')

    const desktopCtaWrapper = screen.getByRole('button', { name: 'Konsultasi Gratis' }).parentElement
    expect(desktopCtaWrapper).toHaveClass('hidden', 'md:block')

    expect(screen.getByText(/Rp 750\.000/)).toBeInTheDocument()
    expect(screen.getByText(/Rp 1\.600\.000/)).toBeInTheDocument()
    expect(screen.getByText(/Rp 2\.900\.000/)).toBeInTheDocument()
    expect(screen.getAllByText('gridrecto@gmail.com').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/0815-1199-3408/)).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/kova/i)
    expect(container.textContent).not.toMatch(/Concept studio portfolio showcase/i)

    const enButtons = screen.getAllByRole('button', { name: 'EN' })
    await user.click(enButtons[0])

    expect(await screen.findByText('$79')).toBeInTheDocument()
    expect(screen.getByText('$149')).toBeInTheDocument()
    expect(screen.getByText('$279')).toBeInTheDocument()
    expect(window.localStorage.getItem('gridrecto_lang')).toBe('en')
  })
})
