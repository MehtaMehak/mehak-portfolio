import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_OUT_SOFT, fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

/**
 * Scroll reveal for a single block: fades and rises into place once.
 * Under prefers-reduced-motion it renders a plain, always-visible element.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.5, ease: EASE_OUT_SOFT, delay }}
    >
      {children}
    </m.div>
  )
}

interface RevealGroupProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'ul' | 'ol'
}

/**
 * Staggered scroll-reveal container. Pair with RevealItem children.
 * Renders the given element type so lists keep valid ul/li semantics.
 */
export function RevealGroup({ children, className, as = 'div' }: RevealGroupProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    const PlainTag = as
    return <PlainTag className={className}>{children}</PlainTag>
  }

  const MotionTag = as === 'ul' ? m.ul : as === 'ol' ? m.ol : m.div

  return (
    <MotionTag
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  )
}

interface RevealItemProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'li'
}

/** Child of RevealGroup; inherits the parent's stagger and fade-up variant. */
export function RevealItem({ children, className, as = 'div' }: RevealItemProps) {
  const MotionTag = as === 'li' ? m.li : m.div

  return (
    <MotionTag className={className} variants={fadeUp}>
      {children}
    </MotionTag>
  )
}
