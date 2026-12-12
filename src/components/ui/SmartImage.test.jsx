import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SmartImage from './SmartImage'

describe('SmartImage', () => {
  it('renders image with src and switches to gradient fallback on error', () => {
    const fallbackGradient = 'linear-gradient(135deg, #131317, #0A0A0C)'
    render(
      <SmartImage
        src="/images/work/missing/cover.webp"
        alt="Veltrix preview"
        fallback={fallbackGradient}
      />
    )

    const img = screen.getByRole('img', { name: 'Veltrix preview' })
    expect(img).toHaveAttribute('src', '/images/work/missing/cover.webp')

    fireEvent.error(img)

    expect(screen.queryByRole('img', { name: 'Veltrix preview' })).not.toBeInTheDocument()
    const fallbackEl = screen.getByTestId('smart-image-fallback')
    expect(fallbackEl).toBeInTheDocument()
    expect(fallbackEl.style.background).toContain('linear-gradient')
  })
})
