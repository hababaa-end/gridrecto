import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { assetUrl } from '../../lib/assetUrl'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

function ClientAvatar({ src, alt, initials }) {
  const [hasError, setHasError] = useState(!src)

  if (!src || hasError) {
    return (
      <div
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime/30 bg-lime/15 font-display text-xs font-bold text-lime"
      >
        {initials}
      </div>
    )
  }

  return (
    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15 bg-surface transition-colors duration-300 group-hover:border-lime/50">
      <img
        src={assetUrl(src)}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  )
}

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#0D0D11] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
        }}
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Client Notes"
          titleId="testimonials-heading"
          title="Trusted by founders who ship."
          description="Direct feedback from product and brand leaders we have partnered with across recent launches."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="group surface-editorial flex flex-col justify-between rounded-2xl border border-white/10 p-7 transition-colors duration-300 hover:border-white/20 sm:p-8"
            >
              <div>
                <Quote className="h-6 w-6 text-lime/70" aria-hidden="true" />
                <blockquote className="mt-5 text-sm leading-relaxed text-fg/90 sm:text-base">
                  "{item.quote}"
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                <ClientAvatar
                  src={item.avatar}
                  alt={`${item.author}, ${item.role} at ${item.company}`}
                  initials={item.initials}
                />
                <div>
                  <div className="text-sm font-semibold text-fg">{item.author}</div>
                  <div className="text-xs text-muted">
                    {item.role}, {item.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
