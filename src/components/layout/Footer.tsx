import { ArrowUp } from 'lucide-react'
import { site } from '@/data/site'
import { Container } from './Container'

/** Minimal footer: dynamic copyright and a back-to-top anchor. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p>
          © {year} {site.name}
        </p>
        <a
          href="#top"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg text-muted transition-colors duration-200 hover:text-accent-400"
        >
          Back to top
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </footer>
  )
}
