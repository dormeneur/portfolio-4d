import type { Project } from "@/lib/projects"
import { ProjectArt } from "@/components/project-art"
import { ProjectLinks } from "@/components/project-links"

export function ProjectCard({ p, priority }: { p: Project; priority?: boolean }) {
  return (
    <article className="flex h-full flex-col bg-card">
      <ProjectArt p={p} priority={priority} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h2>
          <span className="shrink-0 text-sm text-muted-foreground">{p.status}</span>
        </div>
        <p className="mt-2 leading-snug text-foreground/90">{p.tagline}</p>
        {p.detail && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>}
        <p className="mt-3 text-sm text-muted-foreground">{p.tech.join(", ")}</p>
        <ProjectLinks p={p} className="mt-auto pt-6" />
      </div>
    </article>
  )
}
