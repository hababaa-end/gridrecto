import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl, getDefaultWhatsAppMessage, SITE_CONFIG } from '../../config/site'
import { useLanguage } from '../../context/useLanguage'
import { getNavLinks } from '../../data/navigation'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE_EDITORIAL } from '../../lib/motion'
import Button from '../ui/Button'
import LanguageSwitcher from '../ui/LanguageSwitcher'

export default function MobileMenu({ isOpen, onClose, onStartProject }) {
  const menuRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { lang, t } = useLanguage()

  const navLinks = getNavLinks(lang)
  const waHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))

  useLockBodyScroll(isOpen)
  useFocusTrap(menuRef, isOpen, onClose)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileAria}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ink/95 px-6 pb-10 pt-6 backdrop-blur-2xl md:hidden outline-none"
        >
          <div className="flex items-center justify-between gap-3">
            <a
              href="#top"
              onClick={onClose}
              aria-label={t.nav.homeAria}
              className="font-display text-2xl font-bold tracking-tight text-fg"
            >
              GRID<span className="text-lime">.</span>
            </a>

            <div className="flex items-center gap-2.5">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.closeMenuAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface text-fg transition-colors hover:border-lime hover:text-lime cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label={t.nav.mobileLinksAria} className="my-auto flex flex-col gap-4 py-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.id}
                href={link.href}
                onClick={onClose}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.35,
                  delay: prefersReducedMotion ? 0 : 0.05 * index,
                  ease: EASE_EDITORIAL,
                }}
                className="group flex items-center justify-between border-b border-white/10 pb-3.5 font-display text-3xl font-bold tracking-tight text-fg transition-colors hover:text-lime"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-6 w-6 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </nav>

          <div className="space-y-3">
            <Button
              variant="primary"
              size="lg"
              href={waHref}
              target="_blank"
              rel="noreferrer noopener"
              className="w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.hero.primaryCta}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => {
                onClose()
                onStartProject()
              }}
            >
              {t.nav.cta}
            </Button>

            <p className="pt-1 text-center text-xs text-muted">
              {t.nav.mobileContactLead}{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-fg underline decoration-white/25 underline-offset-4 hover:text-lime"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
