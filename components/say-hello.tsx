"use client"

import { useState } from "react"
import { EMAIL } from "@/lib/constants"

export function SayHello() {
  const [from, setFrom] = useState("")
  const [message, setMessage] = useState("")
  const [company, setCompany] = useState("") // honeypot — humans never see it
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, message, company }),
      })
      setStatus(res.ok ? "sent" : "error")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return (
      <div className="max-w-3xl py-6">
        <p className="font-display text-3xl font-semibold">message sent</p>
        <p className="mt-2 text-sm text-muted-foreground">thanks, i&apos;ll get back to you soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={send} className="max-w-3xl">
      {/* honeypot */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <label className="block">
        <span className="text-muted-foreground">
          your email
        </span>
        <input
          type="email"
          required
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="you@company.com"
          className="mt-2 w-full bg-transparent border-0 border-b border-foreground/30 pb-3 text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
        />
      </label>

      <label className="block mt-8">
        <span className="text-muted-foreground">
          message
        </span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="what's on your mind?"
          className="mt-2 w-full resize-none bg-transparent border-0 border-b border-foreground/30 pb-3 text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn mt-8 disabled:opacity-60"
      >
        {status === "sending" ? "sending…" : "send message"}
      </button>

      {status === "error" && (
        <p className="mt-4 text-red-400">
          couldn&apos;t send that. email me directly at{" "}
          <a href={`mailto:${EMAIL}`} className="underline">
            {EMAIL}
          </a>
        </p>
      )}
    </form>
  )
}
