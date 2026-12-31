"use client"

import { useState } from "react"
import { flushSync } from "react-dom"
import { ProjectCard } from "@/components/project-card"
import { projects, TAGS, type Tag } from "@/lib/projects"

export function ProjectGrid() {
  const [tag, setTag] = useState<Tag | null>(null)
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects

  const filter = (next: Tag | null) => {
    // not in this TypeScript version's DOM types, nor in every browser
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown }
    if (!doc.startViewTransition) return setTag(next)
    doc.startViewTransition(() => flushSync(() => setTag(next)))
  }

  return (
    <>
      <div role="group" aria-label="filter projects" className="mb-8 flex flex-wrap gap-2">
        {[null, ...TAGS].map((t) => (
          <button key={t ?? "all"} type="button" onClick={() => filter(t)} aria-pressed={tag === t} className="btn-line">
            {t ?? "all"}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <div key={p.title} style={{ viewTransitionName: `project-${projects.indexOf(p)}` }}>
            <ProjectCard p={p} priority={i < 3} />
          </div>
        ))}
      </div>
    </>
  )
}
