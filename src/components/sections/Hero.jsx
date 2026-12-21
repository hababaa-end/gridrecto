import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowDownRight, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'
import { getMetrics } from '../../data/metrics'
import { useFinePointer } from '../../hooks/useFinePointer'
import { EASE_EDITORIAL } from '../../lib/motion'
import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionBackdrop from '../ui/SectionBackdrop'

const SPOTLIGHT_SPRING = {
  stiffness: 220,
  damping: 36,
  mass: 0.5,
}

export default function Hero() {
  const { lang, t } = useLanguage()
  const prefersReducedMotion = useReducedMotion()
  const isFinePointer = useFinePointer()
  const spotlightEnabled = isFinePointer && !prefersReducedMotion

  const metrics = getMetrics(lang)
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)
  const spotlightOpacity = useMotionValue(0)

  const smoothX = useSpring(mouseX, SPOTLIGHT_SPRING)
  const smoothY = useSpring(mouseY, SPOTLIGHT_SPRING)
  const smoothOpacity = useSpring(spotlightOpacity, { stiffness: 180, damping: 32 })

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(212, 255, 63, 0.11), transparent 68%)`

  const handleMouseMove = (event) => {
    if (!spotlightEnabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
    spotlightOpacity.set(1)
  }

  const handleMouseEnter = (event) => {
    if (!spotlightEnabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
    spotlightOpacity.set(1)
  }

  const handleMouseLeave = () => {
    if (!spotlightEnabled) return
    spotlightOpacity.set(0)
  }

  return (
    <section
      id="top"
      onMouseMove={spotlightEnabled ? handleMouseMove : undefined}
      onMouseEnter={spotlightEnabled ? handleMouseEnter : undefined}
      onMouseLeave={spotlightEnabled ? handleMouseLeave : undefined}
      className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"
    >
      <SectionBackdrop
        src="/images/backgrounds/hero-obsidian-waves.webp"
        opacityClass="opacity-45"
        leftFade
        eager
      />

      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,black,transparent)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.07] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
        }}
      />

      {spotlightEnabled && (
        <motion.div
          aria-hidden="true"
          data-testid="hero-spotlight"
          style={{
            background: spotlightBg,
            opacity: smoothOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      <Container className="relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.45, ease: EASE_EDITORIAL }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface/85 px-4 py-1.5 text-xs font-medium text-fg backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          <span>{t.hero.badge}</span>
        </motion.div>

        <h1 className="mt-8 font-display text-[2.25rem] font-bold tracking-tight text-fg sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.04] sm:leading-[0.98]">
          {t.hero.headlineLines.map((line, index) => (
            <span key={index} className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                className="block will-change-transform"
                initial={prefersReducedMotion ? false : { y: '115%', opacity: 0.001 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.78,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.11,
                  ease: EASE_EDITORIAL,
                }}
              >
                {line.text}{' '}
                {line.accentText && <span className="text-lime">{line.accentText}</span>}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.6,
            delay: prefersReducedMotion ? 0 : 0.38,
            ease: EASE_EDITORIAL,
          }}
          className="mt-8 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
        >
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button
              variant="primary"
              size="lg"
              href={waHref}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.hero.primaryCta}
            </Button>
            <Button variant="outline" size="lg" href="#work">
              {t.hero.secondaryCta}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <motion.dl
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.6,
            delay: prefersReducedMotion ? 0 : 0.48,
            ease: EASE_EDITORIAL,
          }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:mt-24 lg:grid-cols-4 lg:gap-8"
        >
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <dt className="text-xs font-medium tracking-wide text-muted sm:text-sm">
                {metric.label}
              </dt>
              <dd className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl lg:text-4xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  )
}
