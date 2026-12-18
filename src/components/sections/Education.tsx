import { GraduationCap } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Card } from '@/components/ui/Card'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { education } from '@/data/education'

/** Education entries; null fields are omitted rather than replaced with placeholders. */
export function Education() {
  return (
    <Section id="education" labelledBy="education-heading">
      <Container>
        <Reveal>
          <SectionHeading id="education-heading" title="Education" />
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 lg:gap-5">
          {education.map((entry) => {
            const meta = [entry.institution, entry.period].filter(Boolean).join(' · ')

            return (
              <RevealItem key={entry.id} as="li" className="h-full">
                <Card className="flex h-full flex-col p-6">
                  <IconBadge icon={GraduationCap} className="mb-5" />
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {entry.title}
                  </h3>
                  {meta ? <p className="mt-1.5 text-sm text-muted">{meta}</p> : null}
                  {entry.note ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{entry.note}</p>
                  ) : null}
                </Card>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </Section>
  )
}
