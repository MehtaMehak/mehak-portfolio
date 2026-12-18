import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { SmartLink } from './SmartLink'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

export interface ButtonProps {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  'aria-label'?: string
  onClick?: () => void
  /** When provided the button renders as a link (external links are handled by SmartLink). */
  href?: string
  /** Download attribute for file links (e.g. the résumé). */
  download?: boolean | string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const BASE_CLASSES =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors duration-200 ease-out-soft disabled:pointer-events-none disabled:opacity-50'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-accent-400 text-background hover:bg-accent-300',
  secondary:
    'border border-border-strong bg-surface/40 text-foreground hover:border-accent-400/50 hover:bg-surface-raised',
  ghost: 'text-muted hover:text-foreground',
}

/**
 * Button / CTA. Renders an anchor when `href` is provided and a native button
 * otherwise.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', className, children, 'aria-label': ariaLabel, onClick } = props
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)

  if (props.href !== undefined) {
    return (
      <SmartLink
        href={props.href}
        download={props.download}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </SmartLink>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  )
}
