import type { ReactNode } from "react"
import { ScrambleText } from "@/components/scramble-text"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[88rem] px-5 sm:px-10">{children}</div>
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="pt-20 pb-14 sm:pt-28 sm:pb-20">
      <h1 className="display cursor-default text-[clamp(4rem,14vw,12rem)] !leading-none">
        <ScrambleText text={title} />
      </h1>
      {subtitle && <p className="mt-5 max-w-2xl text-pretty text-lg sm:mt-10 text-muted-foreground sm:text-xl">{subtitle}</p>}
    </header>
  )
}

export function Section({
  title,
  id,
  className,
  children,
}: {
  title?: string
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-12 sm:py-16", className)}>
      <Reveal>
        {title && <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight sm:mb-10 sm:text-5xl">{title}</h2>}
        {children}
      </Reveal>
    </section>
  )
}
