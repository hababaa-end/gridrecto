import { forwardRef } from 'react'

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

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', href, className = '', type = 'button', children, ...props },
  ref
) {
  const classes = [
    'inline-flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {children}
    </button>
  )
})

export default Button
