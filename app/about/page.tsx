import type { Metadata } from "next"
import Image from "next/image"
import aditya from "@/assets/aditya.jpeg"
import vitLogo from "@/assets/vit_logo.png"
import sisLogo from "@/assets/sis_logo.jpg"
import { INSTAGRAM_URL } from "@/lib/constants"
import { PageShell, PageHeader, Section } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "About & Skills | Aditya Bharti",
  description:
    "Thai national raised in India, final-year CS student at VIT Chennai, plus the full toolbox: Python, Flutter, PyTorch, FastAPI, and more.",
}

const skillGroups = [
  {
    label: "languages",
    items: ["Python", "Dart", "TypeScript", "JavaScript", "Java", "C#", "C/C++", "SQL", "Solidity", "R"],
  },
  {
    label: "ai / ml",
    items: ["PyTorch", "OpenCV", "CNNs / Computer Vision", "RAG Systems", "Vector DBs", "LangChain"],
  },
  {
    label: "frameworks & tools",
    items: [
      "Flutter",
      "FastAPI",
      "React",
      "Node.js",
      "PostgreSQL",
      "Firebase",
      "Supabase",
      "Git",
      "Docker",
      "AWS",
      "Figma",
      "Linux",
      "Postman",
      "Claude Code",
    ],
  },
  {
    label: "systems",
    items: [
      "Modular Design",
      "Real-time Processing",
      "API Development",
      "Database Design",
      "Automation Pipelines",
      "Secure Data Handling",
    ],
  },
  {
    label: "embedded",
    items: ["Arduino", "Raspberry Pi", "ESP-32", "Embedded C"],
  },
]

const education = [
  {
    logo: vitLogo,
    school: "vit chennai",
    detail: "b.tech, computer science & engineering",
    meta: "2023–2027 · cgpa 8.61",
  },
  {
    logo: sisLogo,
    school: "surmount international school",
    detail: "higher secondary, science with mathematics",
    meta: "2021–2022 · 91%",
  },
]

const languages = [
  { name: "english", level: "fluent" },
  { name: "hindi", level: "fluent" },
  { name: "thai", level: "conversational" },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader title="about" />

      <section className="grid items-start gap-10 pb-14 md:grid-cols-12 md:gap-14">
        <Image
          src={aditya}
          alt="Aditya sitting on a red bollard on a red tiled pavement, looking off to the side"
          priority
          className="h-auto w-full md:col-span-5"
        />
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-7">
          <p className="font-display text-2xl font-medium leading-snug text-foreground lg:text-4xl">
            i&apos;m aditya, a computer science student at vit chennai. i design and ship
            production software across mobile, backend and applied ai.
          </p>
          <p>
            that runs from a campus app with 1,280+ active users to an erp and crm i built
            end to end for a manufacturing company.
          </p>
          <p>
            i also do research: a paper on catching face-swap deepfakes by the way people walk,
            accepted at ieee ism 2026, and a graph neural network approach to quantum key distribution routing. i like problems where the
            system has to be correct as well as impressive.
          </p>
          <p>
            outside of code i train calisthenics. handstands have been my thing since i was a kid.
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn">
            see what i&apos;m up to on instagram
          </a>
        </div>
      </section>

      <Section title="skills" id="skills">
        <dl>
          {skillGroups.map((g) => (
            <div key={g.label} className="grid gap-2 border-t border-foreground/15 py-6 md:grid-cols-12 md:gap-14">
              <dt className="text-muted-foreground md:col-span-3 md:pt-1">{g.label}</dt>
              <dd className="font-display text-xl font-medium leading-snug md:col-span-9 md:text-3xl">
                {g.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="education">
        <ul>
          {education.map((e) => (
            <li key={e.school} className="flex items-center gap-5 border-t border-foreground/15 py-6 sm:gap-8">
              <Image src={e.logo} alt="" className="h-16 w-16 shrink-0 bg-white object-contain p-1 sm:h-20 sm:w-20" />
              <div className="flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-8">
                <div>
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{e.school}</h3>
                  <p className="mt-1 text-muted-foreground">{e.detail}</p>
                </div>
                <p className="mt-1 shrink-0 text-muted-foreground">{e.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="languages">
        <ul className="grid gap-6 sm:grid-cols-3">
          {languages.map((l) => (
            <li key={l.name}>
              <p className="font-display text-3xl font-semibold sm:text-4xl">{l.name}</p>
              <p className="mt-1 text-muted-foreground">{l.level}</p>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  )
}
