import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE_EDITORIAL } from '../../lib/motion'

export default function Modal({
  isOpen,
  onClose,
  titleId,
  maxWidthClass = 'max-w-3xl',
  children,
}) {
  const panelRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useLockBodyScroll(isOpen)
  useFocusTrap(panelRef, isOpen, onClose)

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: EASE_EDITORIAL }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.965 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.975 }
            }
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.34, ease: EASE_EDITORIAL }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[92dvh] sm:max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/15 bg-surface text-fg shadow-2xl outline-none will-change-transform`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-4 float-right z-20 mr-4 mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-fg backdrop-blur-md transition-colors hover:border-lime hover:text-lime cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
