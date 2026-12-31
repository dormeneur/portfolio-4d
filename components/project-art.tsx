import Image from "next/image"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

// logos sit whole on their own background colour; projects without artwork get their name set large
export function ProjectArt({ p, className, priority }: { p: Project; className?: string; priority?: boolean }) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor: p.color ?? "hsl(var(--primary))" }}
    >
      {p.image ? (
        <Image
          src={p.image}
          alt=""
          fill
          priority={priority}
          className={p.fill ? "object-cover object-left-top" : "object-contain"}
        />
      ) : (
        <span aria-hidden className="display absolute bottom-[8%] left-[6%] right-[6%] text-5xl text-white sm:text-6xl">
          {p.title}
        </span>
      )}
    </div>
  )
}
