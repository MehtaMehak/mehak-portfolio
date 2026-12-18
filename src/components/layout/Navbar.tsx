import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import { Container } from './Container'
import { MobileMenu } from './MobileMenu'

/** Sections that map to a navbar link (others clear the highlight). */
const OBSERVED_SECTIONS = ['top', 'about', 'work', 'experience', 'contact'] as const

/** Sticky site header: monogram + name, desktop links with active state, mobile menu toggle. */
export function Navbar() {
  const scrolled = useScrolled()
  const activeSection = useActiveSection(OBSERVED_SECTIONS)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on Escape and return focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  // Close the mobile menu when clicking/tapping outside the header.
  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [menuOpen])

  // Close the mobile menu when the viewport grows to the desktop navigation breakpoint.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const handleChange = () => {
      if (media.matches) setMenuOpen(false)
    }

    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const solidHeader = scrolled || menuOpen

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300 ease-out-soft',
        solidHeader
          ? 'border-border bg-background/85 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-lg"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-lg border border-accent-500/40 bg-surface-raised font-display text-sm font-semibold tracking-tight text-accent-400"
          >
            {site.monogram}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-foreground">
            {site.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-200',
                      isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 bottom-2 h-px origin-left bg-accent-400 transition-transform duration-300 ease-out-soft',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg border border-border-strong bg-surface/60 text-foreground transition-colors duration-200 hover:border-accent-400/50 hover:bg-surface-raised md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </Container>

      <MobileMenu
        id="mobile-nav"
        open={menuOpen}
        activeSection={activeSection}
        onNavigate={() => setMenuOpen(false)}
      />
    </header>
  )
}
