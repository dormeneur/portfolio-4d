import Image, { type StaticImageData } from "next/image"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Art = {
  title: string
  image?: StaticImageData
  alt?: string
  /** backdrop; matches a logo's own background so its edges vanish */
  color?: string
  /** photos and screenshots fill the frame, logos are shown whole */
  fit: "cover" | "contain"
  position?: string
}

/** One card in a <Stack>: words on the left, artwork on the right (on top on phones). */
export function Panel({ art, priority, children }: { art: Art; priority?: boolean; children: ReactNode }) {
  return (
    <article className="panel grid grid-rows-[auto_1fr] border-t border-foreground/20 bg-card md:grid-cols-[1.1fr_1fr] md:grid-rows-1">
      <div className="relative h-44 overflow-hidden md:order-2 md:h-auto" style={{ backgroundColor: art.color ?? "hsl(var(--primary))" }}>
        <div className="panel-art absolute inset-0">
          {art.image ? (
            <Image
              src={art.image}
              alt={art.alt ?? ""}
              fill
              priority={priority}
              className={cn(art.fit === "cover" ? "object-cover" : "object-contain", art.position)}
            />
          ) : (
            <span aria-hidden className="display absolute inset-x-[7%] bottom-[8%] break-words text-5xl text-white lg:text-7xl">
              {art.title}
            </span>
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col p-6 md:p-10">{children}</div>
    </article>
  )
}
