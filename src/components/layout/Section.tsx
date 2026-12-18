import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionProps {
  id: string
  /** id of the heading that names this section (aria-labelledby). */
  labelledBy: string
  children: ReactNode
  className?: string
}

/** Page section with consistent vertical rhythm and sticky-header scroll offset. */
export function Section({ id, labelledBy, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('scroll-mt-20 py-20 sm:py-24 lg:py-32', className)}
    >
      {children}
    </section>
  )
}
