import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

/** Three-paragraph About copy, kept verbatim. */
const ABOUT_PARAGRAPHS = [
  "I'm a business and technology enthusiast focused on building useful digital and AI-powered products.",
  'My approach combines product discovery, user research, data analysis and hands-on development. I enjoy understanding real user problems, identifying opportunities and translating ideas into practical solutions.',
  "Through independent projects and professional experience, I've explored AI agents, RAG systems, workflow automation, product analytics and full-stack application development.",
]

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading id="about-heading" title="About" />
            </Reveal>
          </div>

          <Reveal className="lg:col-span-8">
            <div className="space-y-5 border-l-2 border-accent-400/40 pl-5 sm:pl-6">
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
                {ABOUT_PARAGRAPHS[0]}
              </p>
              <p className="text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {ABOUT_PARAGRAPHS[1]}
              </p>
              <p className="text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {ABOUT_PARAGRAPHS[2]}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
