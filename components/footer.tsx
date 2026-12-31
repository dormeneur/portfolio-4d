"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CopyEmail } from "@/components/copy-email"
import { cn } from "@/lib/utils"
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/constants"

const links = [
  { label: "github", href: GITHUB_URL },
  { label: "linkedin", href: LINKEDIN_URL },
  { label: "instagram", href: INSTAGRAM_URL },
]

const link = "text-muted-foreground transition-colors hover:text-foreground"

// the cube pulls itself back together behind this as it scrolls in
export function Footer() {
  const onContact = usePathname() === "/contact"

  return (
    <footer className="mt-auto">
      <div className={cn("mx-auto flex max-w-[88rem] flex-col justify-end px-5 pb-8 pt-24 sm:px-10", !onContact && "min-h-[70svh]")}>
        {!onContact && (
          <>
            <p className="font-display text-2xl font-medium text-muted-foreground sm:text-3xl">have an idea?</p>
            <Link
              href="/contact"
              className="display mt-3 w-fit pb-3 text-[clamp(4rem,14.5vw,13.5rem)] transition-colors hover:text-primary"
            >
              let&apos;s talk
            </Link>
          </>
        )}
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <p className="text-muted-foreground">© {new Date().getFullYear()} aditya bharti</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                {l.label}
              </a>
            ))}
            <CopyEmail className={link}>email</CopyEmail>
          </div>
        </div>
      </div>
    </footer>
  )
}
