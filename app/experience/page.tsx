import type { Metadata } from "next"
import Image, { type StaticImageData } from "next/image"
import { LINKEDIN_URL } from "@/lib/constants"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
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

      <div>
        {experiences.map((exp) => (
          <article
            key={exp.company}
            className="group grid gap-6 border-t border-foreground/15 py-10 md:grid-cols-12 md:gap-10 md:py-14"
          >
            <div className="md:order-2 md:col-span-4">
              {exp.image && (
                <Image
                  src={exp.image}
                  alt={exp.imageAlt ?? ""}
                  className="aspect-[4/3] w-full object-cover transition-[filter] duration-500 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0"
                />
              )}
            </div>
            <div className="md:col-span-8">
              <p className="text-muted-foreground">
                {exp.period} in {exp.location.split(",")[0]}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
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
              <p className="mt-3 text-lg">
                {exp.title} <span className="text-muted-foreground">({exp.type})</span>
              </p>
              <Collapsible>
                <CollapsibleTrigger className="btn-line group/more mt-6">
                  <span className="group-data-[state=open]/more:hidden">what i did</span>
                  <span className="hidden group-data-[state=open]/more:inline">show less</span>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                    {exp.description.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </article>
        ))}
      </div>

      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-line">
        full history on linkedin
      </a>

      <Section title="resume" id="resume">
        <ResumePicker />
      </Section>
    </PageShell>
  )
}
