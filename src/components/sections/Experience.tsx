import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import { experience } from '@/data/experience'

/** Professional experience, rendered from an array so future roles append cleanly. */
export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading">
      <Container>
        <Reveal>
          <SectionHeading id="experience-heading" title="Experience" />
        </Reveal>

        <div className="mt-10 flex flex-col gap-5 sm:mt-12">
          {experience.map((entry, index) => (
            <Reveal key={entry.id} delay={index * 0.08}>
              <Card className="p-6 sm:p-8">
                <article className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                  <header className="lg:col-span-4">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {entry.role}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-accent-400">
                      {entry.company}
                    </p>
                    <p className="mt-2 text-sm text-muted">{entry.period}</p>
                  </header>

                  <ul className="flex flex-col gap-3 lg:col-span-8">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-5 text-[0.9375rem] leading-relaxed text-muted sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-accent-400"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
