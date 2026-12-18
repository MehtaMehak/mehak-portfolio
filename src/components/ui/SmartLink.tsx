import type { ReactNode } from 'react'

interface SmartLinkProps {
  href: string
  className?: string
  children: ReactNode
  download?: boolean | string
  onClick?: () => void
  'aria-label'?: string
  newTabHint?: boolean
}

function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href)
}

/**
 * Anchor for all links on the site.
 * http(s) links open in a new tab with safe rel attributes and an sr-only
 * "(opens in a new tab)" hint (skipped when an explicit aria-label is given,
 * in which case the caller includes the hint itself). Internal anchors,
 * mailto: links and download links render as plain anchors.
 */
export function SmartLink({
  href,
  className,
  children,
  download,
  onClick,
  'aria-label': ariaLabel,
  newTabHint = true,
}: SmartLinkProps) {
  const external = isExternalUrl(href)

  return (
    <a
      href={href}
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      {external && newTabHint && !ariaLabel ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </a>
  )
}
