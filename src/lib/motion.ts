import type { Variants } from 'framer-motion'

/**
 * Shared motion presets for restrained, premium-feeling animation.
 * Mirrors the --ease-out-soft token in src/styles/index.css.
 */
export const EASE_OUT_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Viewport config for scroll reveals: animate once, when ~20% of the element is visible. */
export const viewportOnce = { once: true, amount: 0.2 }

/** Fade and rise into place as an element enters the viewport. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_SOFT },
  },
}

/** Parent variant that reveals its children one after another. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}
