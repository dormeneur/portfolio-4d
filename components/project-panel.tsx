import type { Project } from "@/lib/projects"
import { Panel } from "@/components/panel"
import { ProjectLinks } from "@/components/project-links"

export function ProjectPanel({
  p,
  as: Heading = "h3",
  count,
  priority,
}: {
  p: Project
  as?: "h2" | "h3"
  count: string
  priority?: boolean
}) {
  return (
    <Panel
      priority={priority}
      art={{
        title: p.title,
        image: p.image,
        color: p.color,
        fit: p.fill ? "cover" : "contain",
        position: p.fill ? "object-left-top" : undefined,
      }}
    >
      <p className="mb-5 flex justify-between gap-4 text-sm text-muted-foreground">
        <span>{p.status}</span>
        <span>{count}</span>
      </p>
      <Heading className="display text-balance text-5xl lg:text-7xl">{p.title}</Heading>
      <p className="mt-5 text-lg leading-snug md:text-xl">{p.tagline}</p>
      {p.detail && <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{p.detail}</p>}
      <p className="mt-auto pt-6 text-sm text-muted-foreground">{p.tech.join(", ")}</p>
      <ProjectLinks p={p} className="mt-5" />
    </Panel>
  )
}
