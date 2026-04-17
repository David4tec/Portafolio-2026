/**
 * @file components/layout/project-nav.tsx
 *
 * Navigation header for individual project and gallery pages.
 *
 * Provides "Volver al inicio" (back) and "Contactar" (CTA) links, both
 * wrapped in <CurtainTransition> so that leaving the page plays the
 * multi-layer wavy curtain animation.
 *
 * Accepts `curtainColors` so each project can pass its own palette:
 *   - Enmarque: warm gold/brown tones
 *   - Flyera:   cool blue/cyan tones
 *   - Ilustraciones: dark/lime tones
 *
 * This is a Client Component because CurtainTransition uses useRouter.
 */

"use client"

import { ArrowLeft } from "lucide-react"
import { CurtainTransition } from "@/components/ui/curtain-transition"

interface ProjectNavProps {
  curtainColors: [string, string, string]
  headerStyle?: React.CSSProperties
  backColor?: string
  ctaBg?: string
  ctaColor?: string
  /** Set to false to hide the "Contactar" CTA (e.g. on the contact page itself). */
  showCta?: boolean
}

/**
 * Fixed top navigation for project / gallery pages with curtain exit transitions.
 *
 * Both links navigate to the home page:
 * - "Volver al inicio" → `/`
 * - "Contactar"        → `/#contacto`
 */
export function ProjectNav({
  curtainColors,
  headerStyle,
  backColor = "#e0f0ff",
  ctaBg = "#1C56F6",
  ctaColor = "#ffffff",
  showCta = true,
}: ProjectNavProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={headerStyle}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <CurtainTransition href="/" colors={curtainColors}>
          <span
            className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:scale-110 select-none"
            style={{ color: backColor }}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </span>
        </CurtainTransition>

        {showCta && (
          <CurtainTransition href="/contacto" colors={curtainColors}>
            <span
              className="rounded-full px-5 py-2 text-sm font-semibold transition-transform hover:scale-105 select-none"
              style={{ backgroundColor: ctaBg, color: ctaColor }}
            >
              Contactar
            </span>
          </CurtainTransition>
        )}

      </nav>
    </header>
  )
}
