import type { CSSProperties } from "react"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

const brand = (bg: string, ink: string) => ({ "--hover": bg, "--hover-ink": ink }) as CSSProperties

export function ProjectLinks({ p, className }: { p: Project; className?: string }) {
  const links = [
    { label: "live", href: p.live, style: brand("#facc15", "#000") },
    { label: "github", href: p.github, style: brand("#238636", "#fff") },
    { label: "dataset", href: p.dataset, style: brand("#0072bc", "#fff") },
  ].filter((l) => l.href)
  if (!links.length) return null

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${p.title} ${l.label}`}
          className="btn-line"
          style={l.style}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
