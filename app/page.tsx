import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ScrambleText } from "@/components/scramble-text"
import { PageShell } from "@/components/page-shell"
import { ProjectArt } from "@/components/project-art"
import { ProjectLinks } from "@/components/project-links"
import { projects } from "@/lib/projects"
import { CopyEmail } from "@/components/copy-email"
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/constants"

export const metadata: Metadata = {
  description:
    "CS undergrad at VIT Chennai building things people actually use: Flutter, Firebase, AI, and blockchain.",
}

const featured = ["v help", "jarvis", "queez", "junkwunk"]
const work = featured.map((t) => projects.find((p) => p.title === t)!)

const heroLink = "link-underline font-display text-lg font-medium text-foreground"

export default function HomePage() {
  return (
    <PageShell>
      {/* phones: copy sits at the bottom so the cube has the top of the screen to itself */}
      <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-10 pt-[36svh] md:justify-between md:pb-14 md:pt-[9vh]">
        <h1 aria-label="Aditya Bharti" className="display cursor-default text-[clamp(4.5rem,min(17.5vw,31svh),17rem)] !leading-[0.98]">
          <ScrambleText text="Aditya" className="block" />
          <ScrambleText text="Bharti" className="block" />
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground">software developer. final-year cs student at vit chennai.</p>
            <p>
              looking to hire me? start with my{" "}
              <Link href="/experience" className="link-underline text-foreground">
                work
              </Link>{" "}
              and{" "}
              <Link href="/projects" className="link-underline text-foreground">
                projects
              </Link>
              , then grab the{" "}
              <Link href="/experience#resume" className="link-underline text-foreground">
                resume
              </Link>
              . just looking around? same pages, no rush. click whatever looks fun.
            </p>
          </div>
          <div className="flex gap-7">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={heroLink}>
              github
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={heroLink}>
              linkedin
            </a>
            <CopyEmail className={heroLink}>email</CopyEmail>
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work" className="pb-24 pt-24 sm:pt-40">
        <h2 id="selected-work" className="display mb-10 text-[clamp(3rem,8vw,7rem)] sm:mb-16">
          selected work
        </h2>
        <div className="space-y-6">
          {work.map((p, i) => (
            <article key={p.title} className="stack-panel" style={{ "--i": i } as CSSProperties}>
              <div className="grid border-t border-foreground/20 bg-card md:h-[min(34rem,calc(100svh-9rem))] md:grid-cols-[1fr_1.15fr]">
                <ProjectArt p={p} className="h-52 md:order-2 md:h-auto" />
                <div className="flex flex-col p-6 md:p-10">
                  <h3 className="display text-5xl lg:text-7xl">{p.title}</h3>
                  <p className="mt-5 text-lg leading-snug text-foreground md:text-xl">{p.tagline}</p>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{p.detail}</p>
                  <p className="mt-auto pt-6 text-sm text-muted-foreground">
                    {p.status}. {p.tech.join(", ")}.
                  </p>
                  <ProjectLinks p={p} className="mt-5" />
                </div>
              </div>
            </article>
          ))}
        </div>
        <Link href="/projects" className="btn mt-12">
          all {projects.length} projects
        </Link>
      </section>
    </PageShell>
  )
}
