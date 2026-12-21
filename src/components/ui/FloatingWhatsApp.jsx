import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'

export default function FloatingWhatsApp() {
  const { lang, t } = useLanguage()
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t.floatingWa.ariaLabel}
      className="group fixed right-5 bottom-5 z-30 inline-flex items-center gap-2.5 rounded-full border border-lime/45 bg-ink/90 px-4 py-3 text-sm font-semibold text-fg shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85),0_0_28px_-12px_rgba(212,255,63,0.55)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70 group-hover:bg-ink motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime group-hover:bg-ink" />
      </span>
      <MessageCircle className="h-4 w-4 shrink-0 text-lime transition-colors group-hover:text-ink" aria-hidden="true" />
      <span className="hidden sm:inline">{t.floatingWa.label}</span>
    </a>
  )
}
