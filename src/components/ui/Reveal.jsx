import { motion, useReducedMotion } from 'framer-motion'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'

export default function Reveal({ children, delay = 0, y = 20, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
