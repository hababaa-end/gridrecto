import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { EASE_EDITORIAL } from '../../lib/motion'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function ServiceArtwork({ serviceId }) {
  switch (serviceId) {
    case 'brand-identity':
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <rect
            x="24"
            y="20"
            width="272"
            height="140"
            rx="14"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
          />
          <line x1="160" y1="20" x2="160" y2="160" stroke="rgba(255,255,255,0.08)" />
          <line x1="24" y1="90" x2="296" y2="90" stroke="rgba(255,255,255,0.08)" />
          <circle
            cx="112"
            cy="90"
            r="44"
            fill="rgba(212,255,63,0.06)"
            stroke="#D4FF3F"
            strokeWidth="1.5"
          />
          <rect
            x="176"
            y="46"
            width="92"
            height="88"
            rx="12"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.2)"
          />
          <circle cx="222" cy="90" r="10" fill="#D4FF3F" />
        </svg>
      )
    case 'motion-interaction':
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <path
            d="M28 142 C 92 142, 108 38, 168 38 C 228 38, 224 128, 292 48"
            fill="none"
            stroke="#D4FF3F"
            strokeWidth="2"
          />
          <path
            d="M28 142 C 92 142, 108 38, 168 38"
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeDasharray="4 4"
          />
          <circle cx="28" cy="142" r="5" fill="#F5F5F7" />
          <circle cx="168" cy="38" r="7" fill="#D4FF3F" />
          <circle cx="292" cy="48" r="5" fill="#F5F5F7" />
          <line x1="92" y1="142" x2="108" y2="38" stroke="rgba(255,255,255,0.18)" />
          <circle cx="108" cy="38" r="4" fill="none" stroke="rgba(255,255,255,0.5)" />
        </svg>
      )
    case 'web-development':
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <rect
            x="24"
            y="22"
            width="272"
            height="136"
            rx="12"
            fill="rgba(10,10,12,0.55)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="40" y="38" width="110" height="10" rx="5" fill="rgba(255,255,255,0.22)" />
          <rect x="40" y="62" width="160" height="36" rx="8" fill="rgba(212,255,63,0.12)" stroke="rgba(212,255,63,0.45)" />
          <rect x="210" y="62" width="70" height="80" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
          <rect x="40" y="108" width="76" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
          <rect x="124" y="108" width="76" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
        </svg>
      )
    case 'product-design':
    default:
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <rect
            x="26"
            y="22"
            width="268"
            height="136"
            rx="14"
            fill="rgba(10,10,12,0.5)"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="52" cy="44" r="6" fill="#D4FF3F" />
          <rect x="68" y="40" width="84" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
          <rect x="46" y="72" width="228" height="18" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="46" y="72" width="154" height="18" rx="6" fill="rgba(212,255,63,0.22)" stroke="rgba(212,255,63,0.45)" />
          <rect x="46" y="104" width="106" height="36" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
          <rect x="164" y="104" width="110" height="36" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        </svg>
      )
  }
}

export default function Services() {
  const [openId, setOpenId] = useState(SERVICES[0].id)
  const prefersReducedMotion = useReducedMotion()

  const activeService = SERVICES.find((s) => s.id === openId) || SERVICES[0]

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="services"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 bg-[#0D0D11] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-[0.07] blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #818CF8 0%, rgba(129, 140, 248, 0) 70%)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Services"
              title="Capabilities shaped around product velocity."
              description="We stay small and senior by design, so every discipline connects without handoff friction."
            />

            <div
              data-testid="services-visual-panel"
              className="surface-editorial relative mt-10 hidden overflow-hidden rounded-2xl border border-white/10 p-6 lg:block"
            >
              <div
                aria-hidden="true"
                className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full opacity-20 blur-[60px]"
                style={{
                  background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between text-xs font-medium tracking-[0.14em] uppercase text-muted">
                  <span>Active Capability</span>
                  <span className="text-lime">{activeService.number} / 04</span>
                </div>

                <div className="mt-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeService.id}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.28,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <ServiceArtwork serviceId={activeService.id} />
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="font-display text-sm font-semibold text-fg">
                          {activeService.title}
                        </span>
                        <span className="rounded-full border border-white/10 bg-ink/80 px-2.5 py-0.5 text-xs text-lime">
                          {activeService.timeline}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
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
