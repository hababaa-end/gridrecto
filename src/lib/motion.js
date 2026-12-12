export const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
}

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}
