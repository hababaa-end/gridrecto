import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Globe, Layers, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getWhyItems } from '../../data/whyGridRecto'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const ICONS = {
  globe: Globe,
  badge: BadgeCheck,
  layers: Layers,
  message: MessageCircle,
}

export default function WhyGridRecto() {
  const { lang, t } = useLanguage()
  const items = getWhyItems(lang)
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="why-gridrecto-heading"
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
          eyebrow={t.why.eyebrow}
          titleId="why-gridrecto-heading"
          title={t.why.title}
          description={t.why.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, index) => {
            const IconComponent = ICONS[item.icon] || Globe
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="group surface-editorial flex flex-col justify-between rounded-2xl border border-white/10 p-7 transition-colors duration-300 hover:border-lime/35 sm:p-8"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-lime/25 bg-lime/10 text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
