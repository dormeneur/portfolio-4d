"use client"

import { Children, isValidElement, useEffect, useLayoutEffect, useRef, type FocusEvent, type ReactNode } from "react"

const DEPTH = 3 // how many cards stay visible behind the top one
const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/**
 * A deck: each child sticks under the nav and the next one slides over it.
 * Position comes from CSS `sticky`, so it works before and without this script;
 * the script only adds the depth, and two things CSS can't do:
 * - equal heights, so a short card never leaves a taller one showing below it
 * - a card taller than the screen scrolls to its end before it sticks
 */
export function Stack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const count = Children.count(children)

  useIsoLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const panels = Array.from(root.children) as HTMLElement[]
    const cards = panels.map((p) => p.firstElementChild as HTMLElement)
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let vh = 0
    let stick = 0
    let raf = 0
    let landed = -1
    const drawn: string[] = []

    const draw = () => {
      raf = 0
      // all reads first, then all writes: one layout per frame at most
      const tops = panels.map((p) => p.getBoundingClientRect().top)
      const arrived = tops.map((t) => clamp01((vh - t) / Math.max(1, vh - stick)))
      let depth = 0
      for (let i = panels.length - 1; i >= 0; i--) {
        const d = Math.min(depth, DEPTH + 1)
        // arriving card leans back and straightens up as it docks
        const lean = still ? 0 : (1 - arrived[i]) * (arrived[i] > 0 ? 1 : 0)
        const key = `${d.toFixed(3)} ${lean.toFixed(3)}`
        if (drawn[i] !== key) {
          drawn[i] = key
          const style = cards[i].style
          style.setProperty("--depth", d.toFixed(3))
          style.setProperty("--lean", lean.toFixed(3))
          // deeper cards are fully covered: skip painting them
          style.opacity = d > DEPTH ? String(Math.max(0, DEPTH + 1 - d)) : "1"
        }
        // squared: a card stays at full size and brightness until the next one really covers it
        depth += arrived[i] ** 2
      }
      const top = arrived.filter((a) => a > 0.995).length - 1
      if (top > landed && landed !== -1) window.dispatchEvent(new Event("cube:pulse"))
      landed = top
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const measure = () => {
      vh = window.innerHeight
      root.style.removeProperty("--card-h")
      root.style.removeProperty("--stick")
      const height = Math.ceil(Math.max(...cards.map((c) => c.offsetHeight)))
      const rest = parseFloat(getComputedStyle(panels[0]).top) || 0
      stick = Math.min(rest, vh - height - 16)
      root.style.setProperty("--card-h", `${height}px`)
      root.style.setProperty("--stick", `${stick}px`)
      schedule()
    }

    let width = window.innerWidth
    const onResize = () => {
      // phones fire resize whenever the address bar slides; re-measuring then would make cards jump
      if (window.innerWidth === width && window.matchMedia("(pointer: coarse)").matches) return
      width = window.innerWidth
      measure()
    }

    measure()
    draw()
    let alive = true
    // equalising heights moves everything below the deck, so a link straight to
    // a section down there (/experience#resume) has to be aimed again
    let untouched = true
    const touched = () => {
      untouched = false
    }
    const INPUTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const
    INPUTS.forEach((e) => window.addEventListener(e, touched, { once: true, passive: true }))
    document.fonts?.ready.then(() => {
      if (!alive) return
      measure()
      const target = location.hash && document.getElementById(location.hash.slice(1))
      if (target && untouched) target.scrollIntoView({ behavior: "instant" as ScrollBehavior })
    })
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      INPUTS.forEach((e) => window.removeEventListener(e, touched))
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", onResize)
    }
  }, [count])

  // tabbing into a card that is under the pile brings it back to the top
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const root = ref.current
    if (!root || !e.target.matches(":focus-visible")) return
    const i = Array.from(root.children).findIndex((p) => p.contains(e.target))
    const panel = root.children[i] as HTMLElement | undefined
    if (!panel) return
    const gap = parseFloat(getComputedStyle(root).rowGap) || 0
    const top = root.getBoundingClientRect().top + window.scrollY + i * (panel.offsetHeight + gap)
    window.scrollTo({ top: top - (parseFloat(getComputedStyle(panel).top) || 0) })
  }

  return (
    <div ref={ref} className="stack" onFocus={onFocus}>
      {Children.map(children, (child) => (
        <div key={isValidElement(child) ? child.key : undefined} className="stack-panel">
          <div className="stack-card">{child}</div>
        </div>
      ))}
    </div>
  )
}
