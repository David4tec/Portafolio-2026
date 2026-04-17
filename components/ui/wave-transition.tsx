/**
 * @file components/ui/wave-transition.tsx
 *
 * Animated SVG wave page transition — inspired by the GSAP morphSVG demo.
 *
 * When the user clicks a wrapped element, an SVG wave sweeps up from the
 * bottom of the screen in two phases:
 *   Phase 1 (350 ms): flat bottom edge → arched wave shape
 *   Phase 2 (350 ms): arched wave     → full-screen fill
 *
 * After both phases complete (~700 ms) the router navigates to `href`.
 *
 * ## Why rAF instead of CSS transitions
 * The SVG `d` CSS property requires `d: path("...")` syntax which React's
 * inline `style` prop does not support. Direct DOM manipulation via
 * `ref.setAttribute("d", ...)` driven by `requestAnimationFrame` is the
 * most reliable cross-browser approach.
 *
 * ## Path math
 * All three keyframe paths share the template:
 *   `M 0 100 V [a] Q 50 [b] 100 [c] V 100 z`
 *
 * Only three values change between frames:
 *   - a: left vertical stop  (100 → 50 → 0)
 *   - b: quadratic curve peak (100 → 0  → 0)
 *   - c: right vertical stop (100 → 50 → 0)
 *
 * This is a Client Component because it manages animation state and uses
 * `useRouter` for programmatic navigation.
 */

"use client"

import { useState, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"

// ---------------------------------------------------------------------------
// Path keyframes — only 3 values change (see module comment)
// ---------------------------------------------------------------------------

type PathFrame = [a: number, b: number, c: number]

/** Flat line hidden at the very bottom of the viewport. */
const FRAME_HIDDEN: PathFrame = [100, 100, 100]
/** Mid-transition: an arched wave rising from the bottom. */
const FRAME_ARCH:   PathFrame = [50,  0,   50 ]
/** Full screen fill — covers the entire viewport. */
const FRAME_FULL:   PathFrame = [0,   0,   0  ]

/** Builds a morphable SVG path string from the three variable values. */
function buildPath([a, b, c]: PathFrame): string {
  return `M 0 100 V ${a} Q 50 ${b} 100 ${c} V 100 z`
}

// ---------------------------------------------------------------------------
// Easing
// ---------------------------------------------------------------------------

/** Ease-in-out quad: smooth start and end, no external library needed. */
function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

// ---------------------------------------------------------------------------
// Linear interpolation helpers
// ---------------------------------------------------------------------------

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/** Interpolates between two PathFrames and returns a ready-to-use SVG `d` string. */
function interpFrame(from: PathFrame, to: PathFrame, t: number): string {
  return buildPath([
    lerp(from[0], to[0], t),
    lerp(from[1], to[1], t),
    lerp(from[2], to[2], t),
  ])
}

// ---------------------------------------------------------------------------
// Component props
// ---------------------------------------------------------------------------

interface WaveTransitionProps {
  /** Internal Next.js route to navigate to after the animation. */
  href: string
  /** Start color of the wave gradient (bottom / left). */
  colorStart: string
  /** End color of the wave gradient (top / right). */
  colorEnd: string
  /** Content to render as the clickable trigger. */
  children: React.ReactNode
  /** Optional extra classes forwarded to the click wrapper `<div>`. */
  className?: string
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Wraps `children` in a click handler that plays the two-phase wave animation
 * before navigating to `href`.
 *
 * Usage:
 * ```tsx
 * <WaveTransition href="/proyectos/enmarque" colorStart="#590202" colorEnd="#F2B705">
 *   <ProjectCard ... />
 * </WaveTransition>
 * ```
 */
export function WaveTransition({
  href,
  colorStart,
  colorEnd,
  children,
  className,
}: WaveTransitionProps) {
  /** Whether the SVG overlay is currently mounted. */
  const [visible, setVisible] = useState(false)

  /** Ref to the SVG `<path>` element we mutate directly via `setAttribute`. */
  const pathRef = useRef<SVGPathElement>(null)

  const router = useRouter()

  /**
   * Runs the two-phase wave animation using rAF, then navigates.
   * Called on click of the wrapper div.
   */
  const runAnimation = useCallback(() => {
    setVisible(true)

    const PHASE_DURATION = 350 // ms per phase

    /**
     * Animates between two PathFrames over PHASE_DURATION ms,
     * then calls `onComplete`.
     */
    const animatePhase = (
      from: PathFrame,
      to: PathFrame,
      onComplete: () => void,
    ) => {
      const startTime = performance.now()

      const tick = (now: number) => {
        const raw    = Math.min((now - startTime) / PHASE_DURATION, 1)
        const eased  = easeInOut(raw)
        const d      = interpFrame(from, to, eased)

        pathRef.current?.setAttribute("d", d)

        if (raw < 1) {
          requestAnimationFrame(tick)
        } else {
          onComplete()
        }
      }

      requestAnimationFrame(tick)
    }

    // Phase 1: hidden → arch, then Phase 2: arch → full, then navigate
    animatePhase(FRAME_HIDDEN, FRAME_ARCH, () =>
      animatePhase(FRAME_ARCH, FRAME_FULL, () =>
        router.push(href),
      ),
    )
  }, [href, router])

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (visible) return // prevent double-trigger
    runAnimation()
  }

  // Unique gradient id per href so multiple instances on the same page
  // don't share the same <defs> reference.
  const gradientId = `wave-grad-${href.replace(/[^a-z0-9]/gi, "-")}`

  return (
    <>
      {/* Clickable wrapper */}
      <div onClick={handleClick} className={className} style={{ cursor: "pointer" }}>
        {children}
      </div>

      {/* Wave overlay — mounted only during animation */}
      {visible && (
        <div
          className="fixed inset-0 z-[200] pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMin slice"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
                <stop offset="20%"  stopColor={colorStart} />
                <stop offset="100%" stopColor={colorEnd}   />
              </linearGradient>
            </defs>
            {/* Path starts at FRAME_HIDDEN; runAnimation() mutates it via ref */}
            <path
              ref={pathRef}
              d={buildPath(FRAME_HIDDEN)}
              fill={`url(#${gradientId})`}
            />
          </svg>
        </div>
      )}
    </>
  )
}
