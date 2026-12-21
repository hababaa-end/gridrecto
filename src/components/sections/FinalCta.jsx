import { ArrowUpRight, FileText, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../../config/site'
import { useBooking } from '../../context/useBooking'
import { useLanguage } from '../../context/useLanguage'
import Button from '../ui/Button'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionBackdrop from '../ui/SectionBackdrop'

export default function FinalCta() {
  const { openBooking } = useBooking()
  const { lang, t } = useLanguage()
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  return (
    <section aria-labelledby="final-cta-heading" className="border-t border-white/10 py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="surface-editorial relative overflow-hidden rounded-3xl border border-white/15 px-6 py-14 sm:px-12 sm:py-20 md:px-16">
            <SectionBackdrop
              src="/images/backgrounds/cta-metallic-fold.webp"
              opacityClass="opacity-50"
              leftFade
            />
            <div
              aria-hidden="true"
              className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(circle_at_82%_45%,black,transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-20 blur-[90px]"
              style={{
                background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
              }}
            />

            <div className="relative z-10 max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                {t.finalCta.eyebrow}
              </p>

              <h2
                id="final-cta-heading"
                className="mt-5 font-display text-[2rem] font-bold tracking-tight text-fg sm:text-5xl md:text-6xl leading-[1.04]"
              >
                {t.finalCta.titleStart}{' '}
                <span className="text-lime">{t.finalCta.titleAccent}</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {t.finalCta.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  href={waHref}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.finalCta.whatsappCta}
                </Button>

                <Button variant="outline" size="lg" onClick={() => openBooking()}>
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  {t.finalCta.formCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
