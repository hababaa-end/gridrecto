export const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
}

export const TRANSITION_EDITORIAL = {
  duration: 0.55,
  ease: EASE_EDITORIAL,
}

export const TRANSITION_FAST = {
  duration: 0.3,
  ease: EASE_EDITORIAL,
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
