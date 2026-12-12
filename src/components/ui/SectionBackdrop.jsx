import { useState } from 'react'
import { assetUrl } from '../../lib/assetUrl'

export default function SectionBackdrop({
  src,
  opacityClass = 'opacity-40',
  imageClassName = '',
  leftFade = false,
  eager = false,
}) {
  const [failed, setFailed] = useState(!src)

  if (failed) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src={assetUrl(src)}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-center ${opacityClass} ${imageClassName}`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      {leftFade && (
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      )}
    </div>
  )
}
