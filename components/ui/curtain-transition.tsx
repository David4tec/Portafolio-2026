/**
 * @file components/ui/curtain-transition.tsx
 *
 * Multi-layer wavy curtain page-exit transition — adapted from the GSAP
 * shape-overlay demo (Blake Bowen / osublake).
 *
 * When triggered, N stacked SVG layers sweep upward from the bottom of the
 * screen with organic, wavy leading edges.  Each layer is staggered so they
 * reveal one after the other, creating a layered "curtain" feel.  After all
 * layers complete, the router navigates to `href`.
 *
 * ## How the wave is built
 * Each layer is one SVG path with `numPoints` control points (Y values).
 * The path template is:
 *   `M 0 <p0> C <cp> <p0> <cp> <p1> <x1> <p1> … V 0 H 0`
 *
 * - When all points = 0:   shape collapses to the top edge → invisible
 * - When all points = 100: shape fills the full viewport   → fully covered
 *
 * Points animate 0 → 100 with random per-point delays, creating organic waves.
 * Layers are staggered: layer 0 starts first, layer N starts last.
 *
 * ## Why pure rAF (no GSAP)
 * The free GSAP tier supports basic tweens, but the original demo uses only
 * numeric interpolation which we can replicate with requestAnimationFrame
 * and a hand-rolled easeInOut function — no external library needed.
 *
 * This is a Client Component because it uses `useRouter` and `requestAnimationFrame`.
 */

"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"

// ---------------------------------------------------------------------------
// Animation constants
// ---------------------------------------------------------------------------

/** Number of cubic-bezier control points per path. More = smoother waves. */
const NUM_POINTS = 8

/** Max random delay (seconds) added per control point for the organic effect. */
const DELAY_POINTS_MAX = 0.28

/** Stagger delay (seconds) between each path layer. */
const DELAY_PER_PATH = 0.18

/** Time (seconds) for a single point to move from 0 → 100 (once it starts). */
const POINT_DURATION = 0.75

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Ease-in-out quad. */
function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

/**
 * Builds the SVG `d` attribute for one curtain layer from an array of Y values.
 *
 * When all values = 0   → degenerate line at top (invisible).
 * When all values = 100 → covers the full viewport.
 */
function buildCurtainPath(points: number[]): string {
  const n = points.length
  let d = `M 0 ${points[0]} C`

  for (let j = 0; j < n - 1; j++) {
    const x  = ((j + 1) / (n - 1)) * 100
    const cp = x - (1 / (n - 1) * 100) / 2
    d += ` ${cp} ${points[j]} ${cp} ${points[j + 1]} ${x} ${points[j + 1]}`
  }

  // Close shape by going to top-right then top-left
  d += ` V 0 H 0`
  return d
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface CurtainTransitionProps {
  /** Internal Next.js route to navigate to after the animation. */
  href: string
  /**
   * Fill colors for each curtain layer (one string per layer).
   * Layers render back-to-front, so index 0 appears behind index N-1.
   * Example for a 3-layer warm curtain: ["#590202", "#8B4513", "#F2B705"]
   */
  colors: string[]
  /** Content to render as the clickable trigger. */
  children: React.ReactNode
  /** Optional Tailwind / CSS classes forwarded to the click wrapper. */
  className?: string
  /** Optional inline styles forwarded to the click wrapper. */
  style?: React.CSSProperties
}

/**
 * Wraps `children` in a click handler that plays the multi-layer wavy curtain
 * animation before navigating to `href`.
 *
 * Usage:
 * ```tsx
 * <CurtainTransition href="/" colors={["#590202", "#8B4513", "#F2B705"]}>
 *   <button>Volver al inicio</button>
 * </CurtainTransition>
 * ```
 */
export function CurtainTransition({
  href,
  colors,
  children,
  className,
  style,
}: CurtainTransitionProps) {
  const [visible, setVisible] = useState(false)
  // Track whether we're mounted on the client so createPortal can target document.body.
  // This avoids SSR mismatches (document is undefined on the server).
  const [mounted, setMounted] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const router = useRouter()
  const numLayers = colors.length

  useEffect(() => {
    setMounted(true)
  }, [])

  const runAnimation = useCallback(() => {
    setVisible(true)

    // Each layer gets its own independent Y-values array, all starting at 0.
    const allPoints: number[][] = Array.from({ length: numLayers }, () =>
      Array.from({ length: NUM_POINTS }, () => 0),
    )

    // Randomize per-point delays once per animation run.
    const pointDelays = Array.from(
      { length: NUM_POINTS },
      () => Math.random() * DELAY_POINTS_MAX,
    )

    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000 // convert to seconds
      const svgPaths = svgRef.current?.querySelectorAll("path")
      if (!svgPaths) return

      let stillAnimating = false

      for (let i = 0; i < numLayers; i++) {
        // Layer 0 starts first; layer N-1 starts last.
        const layerDelay = DELAY_PER_PATH * i
        const pts = allPoints[i]

        for (let j = 0; j < NUM_POINTS; j++) {
          const localTime = elapsed - layerDelay - pointDelays[j]
          const raw = Math.max(0, Math.min(localTime / POINT_DURATION, 1))

          pts[j] = easeInOut(raw) * 100

          if (raw < 1) stillAnimating = true
        }

        svgPaths[i]?.setAttribute("d", buildCurtainPath(pts))
      }

      if (stillAnimating) {
        requestAnimationFrame(tick)
      } else {
        // All layers are fully covering the screen — navigate now.
        router.push(href)
      }
    }

    requestAnimationFrame(tick)
  }, [href, router, numLayers])

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (visible) return
    runAnimation()
  }

  // The overlay is portalled directly to <body> to escape any stacking context
  // created by parent elements (e.g. the header's backdrop-filter / z-index).
  const overlay = visible && mounted
    ? createPortal(
        <div
          className="fixed inset-0 z-[9999] pointer-events-none"
          aria-hidden="true"
        >
          <svg
            ref={svgRef}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="w-full h-full"
            style={{ display: "block" }}
          >
            {colors.map((color, i) => (
              <path
                key={i}
                d={buildCurtainPath(Array(NUM_POINTS).fill(0))}
                fill={color}
              />
            ))}
          </svg>
        </div>,
        document.body,
      )
    : null

  return (
    <>
      <div
        onClick={handleClick}
        className={className}
        style={{ ...style, cursor: "pointer" }}
      >
        {children}
      </div>
      {overlay}
    </>
  )
}
