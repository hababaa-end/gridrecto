import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { PROCESS_STEPS } from '../../data/process'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function Process() {
  const timelineRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 62%'],
  })

  return (
    <section id="process" className="scroll-mt-24 border-t border-white/10 py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="How We Work"
              title="Structured sprints with zero black boxes."
              description="Every engagement runs on clear weekly milestones, transparent async updates, and direct collaboration with the people designing and building your work."
            />
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
            />
            {prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-3 w-px bg-lime sm:left-4"
              />
            ) : (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: scrollYProgress }}
                className="absolute top-2 bottom-2 left-3 w-px origin-top bg-lime sm:left-4"
              />
            )}

            <ol className="space-y-12">
              {PROCESS_STEPS.map((step, index) => (
                <motion.li
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-lime/60 bg-ink text-[11px] font-bold text-lime sm:-left-12 sm:h-8 sm:w-8 sm:text-xs"
                  >
                    {step.number}
                  </span>

                  <div className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
                        {step.title}
                      </h3>
                      <span className="rounded-full border border-white/10 bg-ink/80 px-3 py-1 text-xs font-medium text-lime">
                        {step.duration}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.outputs.map((output) => (
                        <span
                          key={output}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-fg/85"
                        >
                          {output}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
