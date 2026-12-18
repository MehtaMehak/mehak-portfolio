import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CardProps {
  children: ReactNode
  className?: string
}

/** Base surface card: hairline border, soft navy fill and a faint top sheen. */
export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'relative h-full overflow-hidden rounded-2xl border border-border bg-surface/70 bg-linear-to-b from-white/[0.03] via-transparent to-transparent',
        className,
      )}
    >
      {children}
    </div>
  )
}
