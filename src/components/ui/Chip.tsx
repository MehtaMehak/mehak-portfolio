import type { ReactNode } from 'react'

interface ChipProps {
  children: ReactNode
}

/** Skill tag. Renders as an <li>; place inside a <ul>. */
export function Chip({ children }: ChipProps) {
  return (
    <li className="rounded-full border border-border bg-surface-raised/70 px-3 py-1 text-sm leading-5 text-foreground/90">
      {children}
    </li>
  )
}
