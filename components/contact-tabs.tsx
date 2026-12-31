"use client"

import { useState } from "react"
import { CalEmbed } from "@/components/cal-embed"
import { SayHello } from "@/components/say-hello"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "message", label: "send a message" },
  { id: "call", label: "book a call" },
] as const

// ponytail: both panes stay mounted, hidden via CSS — the message tab is the
// default so the cal iframe finishes loading in the background before anyone
// clicks "book a call".
export function ContactTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("message")

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className="btn-line"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={cn("mt-6 min-h-[540px]", active !== "call" && "hidden")}>
        <CalEmbed />
      </div>
      <div className={cn("mt-8", active !== "message" && "hidden")}>
        <SayHello />
      </div>
    </div>
  )
}
