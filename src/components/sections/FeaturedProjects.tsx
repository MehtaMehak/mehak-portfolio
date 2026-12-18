import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { MoreProjectRow } from '@/components/ui/MoreProjectRow'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { featuredProjects, moreProjects } from '@/data/projects'

/** Featured work: four typographic project cards followed by compact GitHub-only rows. */
export function FeaturedProjects() {
  return (
    <Section id="work" labelledBy="work-heading">
      <Container>
        <Reveal>
          <SectionHeading id="work-heading" title="Featured Projects" />
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:gap-5">
          {featuredProjects.map((project, index) => (
            <RevealItem key={project.id} as="li" className="h-full">
              <ProjectCard project={project} index={index} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 sm:mt-20">
          <Reveal>
            <div className="flex items-center gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                More Projects
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>
          </Reveal>

          <RevealGroup as="ul" className="mt-6 grid gap-3 sm:grid-cols-2">
            {moreProjects.map((project) => (
              <RevealItem key={project.id} as="li">
                <MoreProjectRow project={project} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  )
}
