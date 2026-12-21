import { useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { Asterisk } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getCapabilities } from '../../data/capabilities'

const BASE_SPEED_PX_PER_SEC = 70

function CapabilityRow({ items, hidden = false }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item) => (
        <span key={item} className="inline-flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
            {item}
          </span>
          <Asterisk className="h-4 w-4 text-lime" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  const { lang, t } = useLanguage()
  const capabilities = getCapabilities(lang)
  const prefersReducedMotion = useReducedMotion()
  const trackRef = useRef(null)
  const x = useMotionValue(0)
  const [isPaused, setIsPaused] = useState(false)
  const speedMultiplier = useSpring(isPaused ? 0 : 1, {
    stiffness: 180,
    damping: 26,
  })

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return
    const track = trackRef.current
    if (!track) return

    const halfWidth = track.scrollWidth / 2
    if (!halfWidth) return

    const dt = Math.min(delta, 64) / 1000
    let nextX = x.get() - BASE_SPEED_PX_PER_SEC * speedMultiplier.get() * dt
    if (nextX <= -halfWidth) {
      nextX += halfWidth
    }
    x.set(nextX)
  })

  if (prefersReducedMotion) {
    return (
      <section
        aria-label={t.marquee.ariaLabel}
        className="border-y border-white/10 bg-surface/60 py-6"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 md:px-8">
          {capabilities.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-3 font-display text-lg font-semibold text-fg"
            >
              <Asterisk className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden border-y border-white/10 bg-surface/55 py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28"
      />

      <motion.div ref={trackRef} style={{ x }} className="flex w-max will-change-transform">
        <CapabilityRow items={capabilities} />
        <CapabilityRow items={capabilities} hidden />
      </motion.div>
    </section>
  )
}
