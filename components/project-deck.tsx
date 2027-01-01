"use client"

import { useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ProjectPanel } from "@/components/project-panel"
import { Stack } from "@/components/stack"
import { projects, TAGS, type Tag } from "@/lib/projects"

export function ProjectDeck() {
  const [tag, setTag] = useState<Tag | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects

  const filter = (next: Tag | null) => {
    const apply = () => {
      flushSync(() => setTag(next))
      // the bar follows you down the deck; a new filter deals from the first card
      const start = topRef.current
      if (start && start.getBoundingClientRect().top < 64) start.scrollIntoView({ behavior: "instant" as ScrollBehavior })
    }
    // not in this TypeScript version's DOM types, nor in every browser
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown }
    if (doc.startViewTransition) doc.startViewTransition(apply)
    else apply()
  }

  return (
    <div ref={topRef} className="has-filter scroll-mt-16 pb-24">
      <div
        role="group"
        aria-label="filter projects"
        className="filter-bar sticky top-16 z-20 -mx-5 flex gap-2 overflow-x-auto bg-background px-5 py-3 sm:-mx-10 sm:px-10"
      >
        {[null, ...TAGS].map((t) => (
          <button
            key={t ?? "all"}
            type="button"
            onClick={() => filter(t)}
            aria-pressed={tag === t}
            className="btn-line shrink-0"
          >
            {t ?? "all"}
          </button>
        ))}
      </div>
      <div className="pt-10">
        <Stack key={tag ?? "all"}>
          {shown.map((p, i) => (
            <ProjectPanel key={p.title} p={p} as="h2" count={`${i + 1} of ${shown.length}`} priority={i === 0} />
          ))}
        </Stack>
      </div>
    </div>
  )
}
