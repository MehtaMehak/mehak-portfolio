import { m, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { getContactChannel, site } from '@/data/site'
import { fadeUp, staggerContainer } from '@/lib/motion'

const GRID_STYLE: CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
  backgroundSize: '56px 56px',
  maskImage: 'radial-gradient(ellipse 65% 60% at 50% 35%, black, transparent)',
  WebkitMaskImage: 'radial-gradient(ellipse 65% 60% at 50% 35%, black, transparent)',
}

/** Above-the-fold hero: eyebrow, two-line headline, description and CTAs. */
export function Hero() {
  const reduceMotion = useReducedMotion()
  const resumeChannel = getContactChannel('resume')
  const { eyebrow, headline, description, primaryCta } = site.hero
  const accessibleHeadline = `${headline.lead} ${headline.separator} ${headline.tail}`

  // With reduced motion, variants resolve to the final state instantly (no offsets or stagger).
  const containerVariants: Variants = reduceMotion ? { hidden: {}, visible: {} } : staggerContainer
  const itemVariants: Variants = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : fadeUp

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background: soft blue glow + fading grid, pure CSS */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-44 left-1/2 h-[34rem] w-[54rem] max-w-none -translate-x-1/2 rounded-full bg-accent-500/15 blur-[120px]" />
        <div className="absolute top-1/2 -left-40 size-72 rounded-full bg-accent-600/10 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.18]" style={GRID_STYLE} />
      </div>

      <Container>
        <m.div variants={containerVariants} initial="hidden" animate="visible">
          <m.p
            variants={itemVariants}
            className="font-sans text-[0.6875rem] font-medium tracking-[0.14em] text-accent-400 sm:text-xs sm:tracking-[0.22em]"
          >
            {eyebrow}
          </m.p>

          <m.h1
            id="hero-heading"
            aria-label={accessibleHeadline}
            variants={itemVariants}
            className="mt-5 max-w-4xl font-display text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-foreground sm:mt-6 sm:text-5xl sm:leading-[1.08] lg:text-6xl xl:text-7xl min-[400px]:text-4xl"
          >
            <span aria-hidden="true" className="block">
              {headline.lead}
              <span className="ml-1.5 font-normal text-accent-400 sm:ml-2">{headline.separator}</span>
            </span>
            <span
              aria-hidden="true"
              className="mt-2 block text-lg leading-snug font-medium tracking-tight text-accent-300 sm:mt-3 sm:text-2xl lg:text-3xl"
            >
              {headline.tail}
            </span>
          </m.h1>

          <m.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:mt-8 sm:text-lg"
          >
            {description}
          </m.p>

          <m.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Button href={primaryCta.href} variant="primary" className="w-full sm:w-auto">
              {primaryCta.label}
              <ArrowDown aria-hidden="true" className="size-4" />
            </Button>

            {resumeChannel?.href ? (
              <Button
                href={resumeChannel.href}
                download={resumeChannel.download ?? true}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <Download aria-hidden="true" className="size-4" />
                {resumeChannel.label}
              </Button>
            ) : null}
          </m.div>
        </m.div>
      </Container>
    </section>
  )
}
