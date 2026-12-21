import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getPackageWhatsAppMessage } from '../../config/site'
import { useBooking } from '../../context/useBooking'
import { useLanguage } from '../../context/useLanguage'
import { getMaintenanceTiers, getWebsiteTiers } from '../../data/pricing'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionBackdrop from '../ui/SectionBackdrop'
import SectionHeading from '../ui/SectionHeading'

export default function Pricing({ onSelectTier }) {
  const [mode, setMode] = useState('website')
  const { openBooking } = useBooking()
  const { lang, t } = useLanguage()
  const prefersReducedMotion = useReducedMotion()

  const tiers = mode === 'website' ? getWebsiteTiers(lang) : getMaintenanceTiers(lang)

  const handleFormClick = (tier) => {
    const payload = {
      budget: tier.budgetValue,
      service: tier.serviceValue,
    }
    onSelectTier?.(payload)
    openBooking(payload)
  }

  return (
    <section
      id="pricing"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 py-24 md:py-32"
    >
      <SectionBackdrop
        src="/images/backgrounds/pricing-architectural-ridges.webp"
        opacityClass="opacity-35"
      />
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_55%,black,transparent)]"
      />

      <Container className="relative z-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t.pricing.eyebrow}
            title={t.pricing.title}
            description={t.pricing.description}
          />

          <div
            role="group"
            aria-label={t.pricing.modeGroupAria}
            className="inline-flex rounded-full border border-white/15 bg-surface p-1.5"
          >
            {t.pricing.modes.map((item) => {
              const active = mode === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(item.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    active ? 'text-ink' : 'text-muted hover:text-fg'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-toggle-pill"
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.36,
                        ease: EASE_EDITORIAL,
                      }}
                      className="absolute inset-0 rounded-full bg-lime"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, ease: EASE_EDITORIAL }}
          className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3"
        >
          {tiers.map((tier) => {
            const priceLabel =
              mode === 'website'
                ? `${tier.pricePrefix} ${tier.price}`
                : `${tier.price} ${tier.period}`
            const waHref = buildWhatsAppUrl(
              getPackageWhatsAppMessage({
                lang,
                packageName: tier.name,
                priceLabel,
              })
            )

            return (
              <div
                key={tier.popular ? 'popular-slot' : tier.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-colors duration-300 ${
                  tier.popular
                    ? 'surface-editorial-lime border-lime/65'
                    : 'surface-editorial border-white/10 hover:border-white/20'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-lime px-3.5 py-1 text-xs font-semibold tracking-wide text-ink">
                    {t.pricing.popularBadge}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-fg">
                      {tier.name}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-lime">
                      {tier.pricePrefix}
                    </span>
                  </div>

                  <div className="mt-5 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${lang}-${mode}-${tier.id}`}
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.24,
                          ease: EASE_EDITORIAL,
                        }}
                        className="flex flex-wrap items-baseline gap-x-2 gap-y-1 will-change-transform"
                      >
                        <span className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                          {tier.price}
                        </span>
                        <span className="text-sm text-muted">{tier.period}</span>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${lang}-${mode}-${tier.id}-details`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.2,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <p className="mt-4 text-sm leading-relaxed text-muted">{tier.description}</p>

                      <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-sm text-fg/90">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 space-y-2.5 pt-2">
                  <Button
                    variant={tier.popular ? 'primary' : 'outline'}
                    size="md"
                    className="w-full"
                    href={waHref}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t.pricing.whatsappCta}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => handleFormClick(tier)}
                  >
                    {t.pricing.formCta}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )
          })}
        </motion.div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted sm:text-sm">
          {t.pricing.footnote}
        </p>
      </Container>
    </section>
  )
}
