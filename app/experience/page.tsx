import type { Metadata } from "next"
import type { StaticImageData } from "next/image"
import { LINKEDIN_URL } from "@/lib/constants"
import { Panel } from "@/components/panel"
import { Stack } from "@/components/stack"
import { PageShell, PageHeader, Section } from "@/components/page-shell"
import sparklinggems from "@/assets/sparklinggems.jpeg"
import bpo from "@/assets/bpo.jpeg"
import qat from "@/assets/qat.jpg"
import gdg from "@/assets/gdg.jpg"
import { ResumePicker } from "@/components/resume-picker"

type Experience = {
  title: string
  company: string
  url?: string
  location: string
  period: string
  type: string
  image?: StaticImageData
  imageAlt?: string
  description: string[]
}

const experiences: Experience[] = [
  {
    title: "software development engineer, enterprise systems",
    company: "Sparkling Gems Co., Ltd.",
    url: "https://sparklinggemsthailand.com/",
    location: "Bangkok, Thailand",
    period: "may 2026 – jul 2026",
    type: "summer role",
    image: sparklinggems,
    imageAlt: "Desk with a laptop showing code, an open notebook and a calculator",
    description: [
      "Sole engineer on JMS, the ERP + CRM that replaced a jewelry workshop's legacy platform. Reverse-engineered its undocumented business logic and delivered inventory, purchasing, sales, job cards and double-entry accounting in 9 weeks.",
      "Dockerized FastAPI + PostgreSQL with JWT sessions, granular role permissions and an audit trail. One Flutter codebase shipped as a signed Windows app, an Android APK and web.",
      "Built Ask JMS, a read-only local AI assistant with voice, and a release pipeline with signature checks, backups, health checks and automatic rollback.",
    ],
  },
  {
    title: "software development engineer intern",
    company: "Integra Global Solutions",
    url: "https://www.globalintegra.com/",
    location: "Chennai, India",
    period: "dec 2025 – feb 2026",
    type: "internship",
    image: bpo,
    imageAlt: "Aditya and three teammates around a meeting table",
    description: [
      "Built Rooms.io, a mobile app running a live hotel's check-in/out, payments, staff attendance and worker management.",
      "Added CCTV-based head counting that alerts staff when room occupancy deviates from the booking.",
    ],
  },
  {
    title: "app development intern, system design",
    company: "Cestrum Technologies Pvt. Ltd.",
    url: "https://cestrum.tech/",
    location: "Chennai, India",
    period: "oct 2025 – apr 2026",
    type: "internship",
    description: [
      "Worked with the core team on HLD and LLD for a multi-restaurant aggregation platform, translating product requirements into a scalable service and data architecture.",
      "Proposed optimistic locking on order-state transitions to resolve concurrent orders competing for shared kitchen inventory.",
    ],
  },
  {
    title: "quality assurance tester intern",
    company: "RingZero Networks Co., Ltd.",
    url: "https://www.rznet.com/",
    location: "Bangkok, Thailand",
    period: "jun 2025 – jul 2025",
    type: "internship",
    image: qat,
    imageAlt: "Aditya with two RingZero colleagues over coffee",
    description: [
      "Ran regression testing on Stitch (Apple GOTY 2023) and Puffies (Apple GOTY 2024) across iPhone, iPad, Mac, and Apple TV.",
      "Built an AI-powered, RAG-based POS Assistant FastAPI service using vector similarity search and Star Schema modeling for natural-language querying of real-time sales data.",
    ],
  },
  {
    title: "blockchain developer",
    company: "Google Developer Group (VIT Campus)",
    location: "Chennai, India",
    period: "oct 2024 – sep 2025",
    type: "club role",
    image: gdg,
    imageAlt: "The Google Developer Group VIT Chennai team on the campus steps",
    description: [
      "Contributed to decentralized apps and smart-contract development with the GDG VIT team.",
      "Organized workshops and hackathons to promote blockchain adoption among students.",
    ],
  },
]

export const metadata: Metadata = {
  title: "Work & Resume | Aditya Bharti",
  description:
    "Roles across enterprise software, development, system design, QA, and blockchain at Sparkling Gems, Integra Global Solutions, Cestrum Technologies, RingZero Networks, and GDG VIT, plus downloadable resume.",
}

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHeader title="work" subtitle="where i've worked, what i did there, and my resume at the bottom." />

      <Stack>
        {experiences.map((exp, i) => (
          <Panel
            key={exp.company}
            priority={i === 0}
            art={{ title: exp.company.split(" ")[0], image: exp.image, alt: exp.imageAlt, fit: "cover" }}
          >
            <p className="mb-5 flex justify-between gap-4 text-sm text-muted-foreground">
              <span>
                {exp.period}, {exp.location.split(",")[0].toLowerCase()}
              </span>
              <span className="shrink-0">
                {i + 1} of {experiences.length}
              </span>
            </p>
            <h2 className="display !leading-[0.95] text-balance text-4xl lg:text-5xl">
              {exp.url ? (
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {exp.company}
                </a>
              ) : (
                exp.company
              )}
            </h2>
            <p className="mt-4 text-lg leading-snug">
              {exp.title} <span className="text-muted-foreground">({exp.type})</span>
            </p>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-[0.95rem] leading-relaxed text-muted-foreground marker:text-primary">
              {exp.description.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Panel>
        ))}
      </Stack>

      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-line mt-12">
        full history on linkedin
      </a>

      <Section title="resume" id="resume">
        <ResumePicker />
      </Section>
    </PageShell>
  )
}
