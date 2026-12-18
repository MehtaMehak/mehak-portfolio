import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'
import { EASE_OUT_SOFT } from '@/lib/motion'
import { Container } from './Container'

interface MobileMenuProps {
  id: string
  open: boolean
  activeSection: string | null
  onNavigate: () => void
}

/** Collapsible mobile navigation panel shown below the header on screens < md. */
export function MobileMenu({ id, open, activeSection, onNavigate }: MobileMenuProps) {
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {open ? (
        <m.nav
          key="mobile-menu"
          id={id}
          aria-label="Mobile"
          className="bg-background/95 backdrop-blur-md md:hidden"
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT_SOFT }}
        >
          <Container>
            <ul className="flex flex-col py-2">
              {site.nav.map((item) => {
                const isActive = activeSection === item.href.slice(1)

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'flex min-h-12 items-center justify-between gap-4 border-b border-border/60 text-base font-medium transition-colors duration-200 last:border-b-0',
                        isActive
                          ? 'text-accent-400'
                          : 'text-foreground hover:text-accent-300',
                      )}
                    >
                      {item.label}
                      {isActive ? (
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-400" />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </Container>
        </m.nav>
      ) : null}
    </AnimatePresence>
  )
}
