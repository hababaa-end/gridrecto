import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getServices } from '../../data/services'
import { EASE_EDITORIAL } from '../../lib/motion'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function ServiceArtwork({ serviceId }) {
  switch (serviceId) {
    case 'company-profile':
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <rect
            x="24"
            y="20"
            width="272"
            height="140"
            rx="14"
            fill="rgba(10,10,12,0.5)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="40" y="34" width="60" height="8" rx="4" fill="#D4FF3F" />
          <rect x="196" y="34" width="24" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="228" y="34" width="24" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="260" y="34" width="20" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect
            x="40"
            y="58"
            width="116"
            height="84"
            rx="10"
            fill="rgba(212,255,63,0.08)"
            stroke="rgba(212,255,63,0.45)"
          />
          <rect
            x="168"
            y="58"
            width="112"
            height="38"
            rx="8"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect
            x="168"
            y="104"
            width="112"
            height="38"
            rx="8"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.14)"
          />
        </svg>
      )
    case 'online-store':
      return (
        <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden="true">
          <rect
            x="24"
            y="20"
            width="272"
            height="140"
            rx="14"
            fill="rgba(10,10,12,0.5)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect
            x="40"
            y="38"
            width="72"
            height="72"
            rx="10"
            fill="rgba(212,255,63,0.1)"
            stroke="rgba(212,255,63,0.5)"
          />
          <rect
            x="124"
            y="38"
            width="72"
            height="72"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect
            x="208"
            y="38"
            width="72"
            height="72"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="40" y="122" width="52" height="8" rx="4" fill="rgba(255,255,255,0.3)" />
          <rect x="40" y="136" width="38" height="8" rx="4" fill="#D4FF3F" />
          <rect x="124" y="122" width="52" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
          <rect x="208" y="122" width="52" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
        </svg>
      )
    case 'custom-website':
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
          <path
            d="M46 130 C 98 130, 114 48, 168 48 C 222 48, 224 122, 274 62"
            fill="none"
            stroke="#D4FF3F"
            strokeWidth="2"
          />
          <circle cx="46" cy="130" r="5" fill="#F5F5F7" />
          <circle cx="168" cy="48" r="6" fill="#D4FF3F" />
          <circle cx="274" cy="62" r="5" fill="#F5F5F7" />
          <rect
            x="44"
            y="38"
            width="82"
            height="28"
            rx="8"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.15)"
          />
          <rect
            x="194"
            y="112"
            width="82"
            height="28"
            rx="8"
            fill="rgba(212,255,63,0.12)"
            stroke="rgba(212,255,63,0.45)"
          />
        </svg>
      )
    case 'landing-page':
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
          <rect x="68" y="40" width="96" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
          <rect x="46" y="68" width="228" height="22" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect
            x="46"
            y="68"
            width="162"
            height="22"
            rx="6"
            fill="rgba(212,255,63,0.22)"
            stroke="rgba(212,255,63,0.48)"
          />
          <rect x="46" y="106" width="92" height="28" rx="14" fill="#D4FF3F" />
          <rect
            x="150"
            y="106"
            width="124"
            height="28"
            rx="8"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.12)"
          />
        </svg>
      )
  }
}

export default function Services() {
  const { lang, t } = useLanguage()
  const services = getServices(lang)
  const [openId, setOpenId] = useState(services[0].id)
  const prefersReducedMotion = useReducedMotion()

  const activeService = services.find((s) => s.id === openId) || services[0]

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
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              description={t.services.description}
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
                  <span>{t.services.activeLabel}</span>
                  <span className="text-lime">{activeService.number} / 04</span>
                </div>

                <div className="mt-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${lang}-${activeService.id}`}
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
              {services.map((service) => {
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
                              <span className="text-muted">{t.services.timelineLabel}</span>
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
