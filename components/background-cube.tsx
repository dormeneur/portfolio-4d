"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import type { createCubeScene } from "@/lib/cube-scene"

const FLARES = ["up", "down", "left", "right"] as const

// loading → the server-rendered cover, lifted the moment the page is usable
// forming → content is up; flares keep burning behind it until the cube exists
// done    → just the cube
type Phase = "loading" | "forming" | "done"

export function BackgroundCube() {
  const pathname = usePathname()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<ReturnType<typeof createCubeScene> | null>(null)
  const pathRef = useRef(pathname)
  const [phase, setPhase] = useState<Phase>("loading")

  useEffect(() => {
    let cancelled = false
    setPhase("forming")
    // three.js loads after hydration so it never delays the text
    import("@/lib/cube-scene")
      .then(({ createCubeScene }) => {
        if (cancelled || !canvasRef.current) return
        sceneRef.current = createCubeScene(canvasRef.current, pathRef.current === "/", () => setPhase("done"))
      })
      // no WebGL or a failed chunk: the site works fine without a cube
      .catch(() => !cancelled && setPhase("done"))
    return () => {
      cancelled = true
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    if (pathRef.current === pathname) return
    pathRef.current = pathname
    sceneRef.current?.setPage(pathname === "/")
  }, [pathname])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="cube-canvas" />
      <div aria-hidden className="loader" data-phase={phase}>
        {FLARES.map((dir) => (
          <span key={dir} className={`flare flare-${dir}`} />
        ))}
      </div>
    </>
  )
}
