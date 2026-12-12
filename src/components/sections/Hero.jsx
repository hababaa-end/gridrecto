import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Calendar } from 'lucide-react'
import { useBooking } from '../../context/useBooking'
import { STUDIO_METRICS } from '../../data/metrics'
import { EASE_EDITORIAL } from '../../lib/motion'
import Button from '../ui/Button'
import Container from '../ui/Container'

const HEADLINE_LINES = [
  { text: 'Digital products,', accent: false },
  { text: 'brands & motion', accent: false },
  { text: 'built to be', accentText: 'remembered.' },
]

export default function Hero() {
  const { openBooking } = useBooking()
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.08] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
        }}
      />
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0" />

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
          <span>Available for Q1 2027 Projects</span>
        </motion.div>

        <h1 className="mt-8 font-display text-[2.25rem] font-bold tracking-tight text-fg sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] sm:leading-[0.98]">
          {HEADLINE_LINES.map((line, index) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.65,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.09,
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
            delay: prefersReducedMotion ? 0 : 0.34,
            ease: EASE_EDITORIAL,
          }}
          className="mt-8 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
        >
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
            We are an independent studio helping founders and growing teams design, build, and
            animate work that earns attention and keeps it.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="lg" onClick={() => openBooking()}>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Discovery Call
            </Button>
            <Button variant="outline" size="lg" href="#work">
              View Selected Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <motion.dl
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.6,
            delay: prefersReducedMotion ? 0 : 0.46,
            ease: EASE_EDITORIAL,
          }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:mt-24 lg:grid-cols-4 lg:gap-8"
        >
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <dt className="text-xs font-medium tracking-wide text-muted sm:text-sm">
                {metric.label}
              </dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  )
}
