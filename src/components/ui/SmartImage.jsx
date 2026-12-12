import { useState } from 'react'
import { assetUrl } from '../../lib/assetUrl'

const DEFAULT_FALLBACK =
  'radial-gradient(circle at 30% 25%, rgba(212, 255, 63, 0.16), transparent 55%), linear-gradient(135deg, #18181f 0%, #0A0A0C 100%)'

export default function SmartImage({
  src,
  alt,
  fallback = DEFAULT_FALLBACK,
  className = '',
  eager = false,
}) {
  const [hasError, setHasError] = useState(!src)
  const [isLoaded, setIsLoaded] = useState(false)
  const resolvedSrc = assetUrl(src)

  if (hasError || !src) {
    return (
      <div
        data-testid="smart-image-fallback"
        aria-hidden="true"
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{ background: fallback }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>
    )
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: fallback }}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-90'
        } ${className}`}
      />
    </div>
  )
}
