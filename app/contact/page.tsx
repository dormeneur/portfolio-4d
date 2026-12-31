import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { PageShell, PageHeader, Section } from "@/components/page-shell"
import { ContactTabs } from "@/components/contact-tabs"
import { CopyEmail } from "@/components/copy-email"
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, LOCATIONS } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Contact | Aditya Bharti",
  description:
    "Book a call or send Aditya Bharti a message directly. Also on LinkedIn, GitHub, and Instagram. Open to internships, freelance, and collaborations.",
}

const brand = (color: string) => ({ "--hover": color }) as CSSProperties

const socials = [
  { site: "linkedin", handle: "@aadityabhartii", href: LINKEDIN_URL, color: "#0A66C2" },
  { site: "github", handle: "@dormeneur", href: GITHUB_URL, color: "#238636" },
  { site: "instagram", handle: "@ifnotadi", href: INSTAGRAM_URL, color: "#C1275B" },
]

const row =
  "contact-row flex w-full flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-foreground/15 py-5 text-left"
const value = "break-all font-display text-xl font-medium sm:text-3xl"

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader title="contact" subtitle="open to internships, freelance work and collaborations." />

      <section className="border-b border-foreground/15">
        <CopyEmail className={row} copied={<span className={value}>copied, talk soon</span>}>
          <span className={value}>{EMAIL}</span>
          <span className="contact-site">tap to copy</span>
        </CopyEmail>
        {socials.map((s) => (
          <a key={s.site} href={s.href} target="_blank" rel="noopener noreferrer" className={row} style={brand(s.color)}>
            <span className={value}>{s.handle}</span>
            <span className="contact-site">{s.site}</span>
          </a>
        ))}
        {LOCATIONS.map((loc) => (
          <a key={loc.code} href={`tel:${loc.phone.replace(/\s/g, "")}`} className={row}>
            <span className={value}>{loc.phone}</span>
            <span className="contact-site">{loc.city.split(", ")[1].toLowerCase()}</span>
          </a>
        ))}
      </section>

      <Section title="say hello">
        <ContactTabs />
      </Section>
    </PageShell>
  )
}
