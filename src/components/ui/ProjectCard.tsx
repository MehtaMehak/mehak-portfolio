import { ArrowUpRight } from 'lucide-react'
import type { FeaturedProject } from '@/data/projects'
import { GitHubIcon } from './BrandIcons'
import { Card } from './Card'
import { SmartLink } from './SmartLink'

interface ProjectCardProps {
  project: FeaturedProject
  /** Zero-based position in the featured list; rendered as 01, 02, … */
  index: number
}

const LINK_CLASSES =
  'inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted transition-colors duration-200 hover:text-accent-400 focus-visible:text-accent-400'

/** Typographic featured-project card with GitHub and optional Live Demo links. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <Card className="group flex h-full flex-col p-6 transition duration-300 ease-out-soft hover:border-accent-400/40 hover:bg-surface-raised/80 hover:shadow-[0_24px_60px_-30px_rgba(74,132,245,0.45)] motion-safe:hover:-translate-y-[3px] sm:p-8">
      {/* Corner glow revealed on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent-500/15 opacity-0 blur-3xl transition-opacity duration-500 ease-out-soft group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col">
        <span
          aria-hidden="true"
          className="font-display text-sm font-medium tracking-[0.2em] text-accent-400/80 transition-colors duration-300 group-hover:text-accent-400"
        >
          {number}
        </span>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-balance text-foreground sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 mb-6 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5">
          <SmartLink
            href={project.githubUrl}
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
            className={LINK_CLASSES}
          >
            <GitHubIcon className="size-4" />
            GitHub
          </SmartLink>

          {project.demoUrl ? (
            <SmartLink
              href={project.demoUrl}
              aria-label={`${project.title} live demo (opens in a new tab)`}
              className={LINK_CLASSES}
            >
              <ArrowUpRight aria-hidden="true" className="size-4" />
              Live Demo
            </SmartLink>
          ) : null}
        </div>
      </div>
    </Card>
  )
}
