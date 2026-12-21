import { Mail, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage, SITE_CONFIG } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'
import { getNavLinks, SOCIAL_ITEMS } from '../../data/navigation'
import { assetUrl } from '../../lib/assetUrl'
import Container from '../ui/Container'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const { lang, t } = useLanguage()
  const navLinks = getNavLinks(lang)
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  return (
    <footer className="border-t border-white/10 bg-ink py-14 md:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block font-display text-2xl font-bold tracking-tight text-fg"
            >
              GridRecto<span className="text-lime">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {t.footer.description}
            </p>

            <div className="mt-5 flex flex-col items-start gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-lime"
              >
                <MessageCircle className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>
                  {t.footer.whatsappLabel}: {SITE_CONFIG.whatsappDisplay}
                </span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-white/25 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
              >
                <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 md:col-span-7 md:justify-items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-muted">
                {t.footer.navigationHeading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-sm text-fg/85 transition-colors hover:text-lime"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-muted">
                {t.footer.socialHeading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL_ITEMS.map((social) => (
                  <li key={social.label}>
                    <span
                      title={t.footer.socialSoonNote}
                      className="inline-flex cursor-default select-none items-center gap-2.5 text-sm text-muted/75"
                    >
                      {social.icon && (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface/60"
                        >
                          <img
                            src={assetUrl(social.icon)}
                            alt=""
                            loading="lazy"
                            className="h-3.5 w-3.5 object-contain brightness-0 invert opacity-45"
                          />
                        </span>
                      )}
                      <span>{social.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CURRENT_YEAR} GridRecto. {t.footer.rights}
          </p>
          <p>{t.footer.tagline}</p>
        </div>
      </Container>
    </footer>
  )
}
