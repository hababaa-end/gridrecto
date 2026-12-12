import { describe, expect, it } from 'vitest'
import { assetUrl } from './assetUrl'

describe('assetUrl', () => {
  it('prepends root base cleanly', () => {
    expect(assetUrl('/images/work/veltrix-ai/cover.webp', '/')).toBe(
      '/images/work/veltrix-ai/cover.webp'
    )
  })

  it('prepends repository subpath cleanly for GitHub Pages', () => {
    expect(assetUrl('/images/work/veltrix-ai/cover.webp', '/kova-studio/')).toBe(
      '/kova-studio/images/work/veltrix-ai/cover.webp'
    )
    expect(assetUrl('images/social/instagram.png', '/kova-studio')).toBe(
      '/kova-studio/images/social/instagram.png'
    )
  })

  it('leaves external URLs and empty values untouched', () => {
    expect(assetUrl('https://example.com/a.png', '/kova-studio/')).toBe('https://example.com/a.png')
    expect(assetUrl('', '/kova-studio/')).toBe('')
  })
})
