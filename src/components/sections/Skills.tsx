import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { skillGroups } from '@/data/skills'

/** Four skill groups rendered as cards of plain-text chips. */
export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <Container>
        <Reveal>
          <SectionHeading id="skills-heading" title="Skills" />
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:gap-5">
          {skillGroups.map((group) => (
            <RevealItem key={group.id} as="li" className="h-full">
              <Card className="flex h-full flex-col p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
