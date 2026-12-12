import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { EASE_EDITORIAL } from '../../lib/motion'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Services() {
  const [openId, setOpenId] = useState(SERVICES[0].id)
  const prefersReducedMotion = useReducedMotion()

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="services" className="scroll-mt-24 border-t border-white/10 py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Services"
              title="Capabilities shaped around product velocity."
              description="We stay small and senior by design, so every discipline connects without handoff friction."
            />
          </div>

          <Reveal className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {SERVICES.map((service) => {
                const isOpen = openId === service.id
                const panelId = `service-panel-${service.id}`
                const buttonId = `service-trigger-${service.id}`

                return (
                  <div key={service.id} className="py-6 sm:py-7">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(service.id)}
                        className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-display text-sm font-semibold text-lime">
                            {service.number}
                          </span>
                          <div>
                            <span className="block font-display text-2xl font-bold tracking-tight text-fg transition-colors group-hover:text-lime sm:text-3xl">
                              {service.title}
                            </span>
                            <span className="mt-1.5 block text-sm text-muted">
                              {service.summary}
                            </span>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-lime bg-lime text-ink'
                              : 'border-white/15 bg-surface text-fg group-hover:border-white/30'
                          }`}
                        >
                          <Plus
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
                          }
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={
                            prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.32,
                            ease: EASE_EDITORIAL,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5 pl-8 sm:pl-11">
                            <p className="text-sm leading-relaxed text-fg/85 sm:text-base">
                              {service.description}
                            </p>

                            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2.5 text-sm text-muted"
                                >
                                  <span
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs font-medium text-fg">
                              <span className="text-muted">Typical timeline:</span>
                              <span className="text-lime">{service.timeline}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
