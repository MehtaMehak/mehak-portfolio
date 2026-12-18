import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

interface IconBadgeProps {
  icon: LucideIcon
  className?: string
}

/** Decorative lucide icon inside a bordered accent tile. */
export function IconBadge({ icon: Icon, className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-accent-400',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </span>
  )
}
