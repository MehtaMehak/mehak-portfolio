import { BrainCircuit, Compass, SquareTerminal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Card } from '@/components/ui/Card'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { expertise } from '@/data/expertise'
import type { ExpertiseIcon } from '@/data/expertise'

const ICONS: Record<ExpertiseIcon, LucideIcon> = {
  ai: BrainCircuit,
  product: Compass,
  execution: SquareTerminal,
}

/** Three focus areas: AI Systems, Product Management and Technical Execution. */
export function Expertise() {
  return (
    <Section id="expertise" labelledBy="expertise-heading">
      <Container>
        <Reveal>
          <SectionHeading id="expertise-heading" title="Expertise" />
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 lg:gap-5">
          {expertise.map((area) => (
            <RevealItem key={area.id} as="li" className="h-full">
              <Card className="p-6 transition-colors duration-300 ease-out-soft hover:border-accent-400/40">
                <IconBadge icon={ICONS[area.icon]} />
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  {area.description}
                </p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
