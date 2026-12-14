import { forwardRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useFinePointer } from '../../hooks/useFinePointer'

const VARIANTS = {
  primary:
    'bg-lime text-ink font-semibold hover:bg-[#dcff63] active:scale-[0.98] shadow-[0_0_30px_-10px_rgba(212,255,63,0.45)]',
  outline:
    'border border-white/15 bg-white/[0.03] text-fg font-medium hover:border-white/30 hover:bg-white/[0.07] active:scale-[0.98]',
  ghost: 'text-muted hover:text-fg hover:bg-white/[0.05] font-medium',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
}

const MAGNETIC_SPRING = {
  stiffness: 260,
  damping: 24,
  mass: 0.35,
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    href,
    className = '',
    type = 'button',
    disabled = false,
    onMouseMove,
    onMouseLeave,
    children,
    ...props
  },
  ref
) {
  const prefersReducedMotion = useReducedMotion()
  const isFinePointer = useFinePointer()
  const isPrimary = variant === 'primary'
  const magneticEnabled = isPrimary && isFinePointer && !prefersReducedMotion && !disabled

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, MAGNETIC_SPRING)
  const springY = useSpring(y, MAGNETIC_SPRING)

  const handleMouseMove = (event) => {
    if (magneticEnabled) {
      const rect = event.currentTarget.getBoundingClientRect()
      const offsetX = clamp((event.clientX - (rect.left + rect.width / 2)) * 0.14, -6, 6)
      const offsetY = clamp((event.clientY - (rect.top + rect.height / 2)) * 0.14, -4, 4)
      x.set(offsetX)
      y.set(offsetY)
    }
    onMouseMove?.(event)
  }

  const handleMouseLeave = (event) => {
    if (magneticEnabled) {
      x.set(0)
      y.set(0)
    }
    onMouseLeave?.(event)
  }

  const hasDisplayHidden = /\bhidden\b/.test(className)

  const classes = [
    'group relative items-center justify-center overflow-hidden rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap',
    hasDisplayHidden ? '' : 'inline-flex',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {isPrimary && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-[135%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[135%] motion-reduce:hidden"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </>
  )

  const motionStyle = magneticEnabled ? { x: springX, y: springY } : undefined

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        style={motionStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      style={motionStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={classes}
      {...props}
    >
      {content}
    </motion.button>
  )
})

export default Button
