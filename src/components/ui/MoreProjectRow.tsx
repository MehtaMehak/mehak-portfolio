import { ArrowUpRight } from 'lucide-react'
import type { MoreProject } from '@/data/projects'
import { SmartLink } from './SmartLink'

interface MoreProjectRowProps {
  project: MoreProject
}

/** Compact single-link row for an additional GitHub project. */
export function MoreProjectRow({ project }: MoreProjectRowProps) {
  return (
    <SmartLink
      href={project.githubUrl}
      className="group flex min-h-12 items-center justify-between gap-4 rounded-xl border border-border/70 bg-surface/50 px-4 py-3.5 text-sm font-medium text-foreground transition duration-300 ease-out-soft hover:border-accent-400/40 hover:bg-surface-raised focus-visible:border-accent-400/60"
    >
      <span>{project.title}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted transition duration-300 ease-out-soft group-hover:text-accent-400 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </SmartLink>
  )
}
