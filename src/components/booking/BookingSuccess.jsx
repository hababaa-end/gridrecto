import { CheckCircle2, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'
import Button from '../ui/Button'

export default function BookingSuccess({ firstName, onDone }) {
  const { lang, t } = useLanguage()
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  return (
    <div className="py-8 text-center">
      <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-lime/40 bg-lime/15 text-lime">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
        {t.booking.successTitle(firstName)}
      </h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        {t.booking.successBody}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" size="md" onClick={onDone}>
          {t.booking.successDone}
        </Button>
        <Button
          variant="outline"
          size="md"
          href={waHref}
          target="_blank"
          rel="noreferrer noopener"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t.booking.successWaCta}
        </Button>
      </div>
    </div>
  )
}
