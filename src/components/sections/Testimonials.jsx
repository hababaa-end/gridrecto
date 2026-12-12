import { motion, useReducedMotion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-white/10 py-24 md:py-32">
      <Container>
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
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-7 sm:p-8"
            >
              <div>
                <Quote className="h-6 w-6 text-lime/70" aria-hidden="true" />
                <blockquote className="mt-5 text-sm leading-relaxed text-fg/90 sm:text-base">
                  "{item.quote}"
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime/30 bg-lime/15 font-display text-xs font-bold text-lime"
                >
                  {item.initials}
                </div>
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
