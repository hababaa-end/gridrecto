import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { NAV_LINKS, STUDIO_EMAIL } from '../../data/navigation'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE_EDITORIAL } from '../../lib/motion'
import Button from '../ui/Button'

export default function MobileMenu({ isOpen, onClose, onStartProject }) {
  const menuRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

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
          aria-label="Mobile navigation"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/95 px-6 pb-10 pt-6 backdrop-blur-2xl md:hidden outline-none"
        >
          <div className="flex items-center justify-between">
            <a
              href="#top"
              onClick={onClose}
              aria-label="GridRecto home"
              className="font-display text-2xl font-bold tracking-tight text-fg"
            >
              GRID<span className="text-lime">.</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface text-fg transition-colors hover:border-lime hover:text-lime cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="my-auto flex flex-col gap-5 py-8">
            {NAV_LINKS.map((link, index) => (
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
                className="group flex items-center justify-between border-b border-white/10 pb-4 font-display text-4xl font-bold tracking-tight text-fg transition-colors hover:text-lime"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-6 w-6 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </nav>

          <div className="space-y-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                onClose()
                onStartProject()
              }}
            >
              Start a Project
            </Button>
            <p className="text-center text-sm text-muted">
              Or email us directly at{' '}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-fg underline decoration-white/25 underline-offset-4 hover:text-lime"
              >
                {STUDIO_EMAIL}
              </a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
