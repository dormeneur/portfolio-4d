import type { Metadata } from "next"
import { PageShell, PageHeader, Section } from "@/components/page-shell"
import { ProjectGrid } from "@/components/project-grid"
import { GITHUB_URL } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Projects | Aditya Bharti",
  description:
    "Projects across enterprise software, mobile, AI, and blockchain: JMS jewelry ERP, V Help, Queez, Rooms.io, JARVIS, and QKD × GNN research.",
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader
        title="projects"
        subtitle="things i've built: mobile apps, ai systems, a bit of blockchain, and two research projects."
      />

      <ProjectGrid />

      <Section>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          more on github
        </a>
      </Section>
    </PageShell>
  )
}
