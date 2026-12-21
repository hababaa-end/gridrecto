import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getFaqItems } from '../../data/faq'
import { EASE_EDITORIAL } from '../../lib/motion'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Faq() {
  const { lang, t } = useLanguage()
  const items = getFaqItems(lang)
  const [openId, setOpenId] = useState(items[0].id)
  const prefersReducedMotion = useReducedMotion()

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-white/10 bg-[#0D0D11] py-24 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={t.faq.eyebrow}
              titleId="faq-heading"
              title={t.faq.title}
              description={t.faq.description}
            />
          </div>

          <Reveal className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {items.map((item) => {
                const isOpen = openId === item.id
                const panelId = `faq-panel-${item.id}`
                const buttonId = `faq-trigger-${item.id}`

                return (
                  <div key={item.id} className="py-5 sm:py-6">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-lg font-bold tracking-tight text-fg transition-colors group-hover:text-lime sm:text-xl">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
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
                            duration: prefersReducedMotion ? 0.01 : 0.3,
                            ease: EASE_EDITORIAL,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-10 text-sm leading-relaxed text-muted sm:text-base">
                            {item.answer}
                          </p>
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
