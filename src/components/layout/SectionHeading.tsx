import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  /** id applied to the <h2>; referenced by the parent section's aria-labelledby. */
  id: string
  title: string
  /** Optional small uppercase label above the title (used by Contact). */
  eyebrow?: string
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** Accent rule + optional eyebrow + section <h2> + optional lead text. */
export function SectionHeading({
  id,
  title,
  eyebrow,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-accent-400 uppercase',
            centered && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-accent-400/70" />
          {eyebrow}
        </p>
      ) : (
        <span aria-hidden="true" className="block h-px w-8 bg-accent-400/70" />
      )}

      <h2
        id={id}
        className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  )
}
