import { describe, expect, it } from 'vitest'
import { assetUrl } from './assetUrl'

describe('assetUrl', () => {
  it('prepends root base cleanly', () => {
    expect(assetUrl('/images/work/veltrix-ai/cover.webp', '/')).toBe(
      '/images/work/veltrix-ai/cover.webp'
    )
  })

  it('prepends repository subpath cleanly for GitHub Pages', () => {
    expect(assetUrl('/images/work/veltrix-ai/cover.webp', '/gridrecto/')).toBe(
      '/gridrecto/images/work/veltrix-ai/cover.webp'
    )
    expect(assetUrl('images/social/instagram.png', '/gridrecto')).toBe(
      '/gridrecto/images/social/instagram.png'
    )
  })

  it('leaves external URLs and empty values untouched', () => {
    expect(assetUrl('https://example.com/a.png', '/gridrecto/')).toBe('https://example.com/a.png')
    expect(assetUrl('', '/gridrecto/')).toBe('')
  })
})
