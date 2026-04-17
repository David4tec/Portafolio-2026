/**
 * @file components/layout/navigation.tsx
 *
 * Fixed top navigation bar.
 *
 * Features:
 * - Translucent background with backdrop blur so page content shows through on scroll.
 * - Anchor links that scroll to named sections on the home page.
 * - Responsive: shows a horizontal link list on desktop (md+) and a hamburger
 *   menu on mobile that slides open as an overlay below the bar.
 *
 * This is a Client Component because it manages the `mobileOpen` toggle state.
 */

"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import type { NavLink } from "@/types"

/** Ordered list of anchor links displayed in the navigation bar. */
const navLinks: NavLink[] = [
  { label: "Inicio",     href: "#hero"      },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Servicios",  href: "#servicios"  },
  { label: "Sobre mi",   href: "#sobre-mi"   },
  { label: "Contacto",   href: "#contacto"   },
]

/**
 * Fixed top navigation bar shared by the home page.
 *
 * Renders a desktop nav and a collapsible mobile menu.
 * Closing the mobile menu is triggered either by clicking a link or the X button.
 */
export function Navigation() {
  /** Controls whether the mobile dropdown menu is open. */
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo / wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-foreground"
        >
          DG<span className="text-primary">.</span>
        </Link>

        {/* Desktop link list — hidden below md breakpoint */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA button */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contacto"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Hablemos
          </a>
        </div>

        {/* Mobile hamburger / close toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-foreground"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown — rendered below the bar when open */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
          >
            Hablemos
          </a>
        </div>
      )}
    </header>
  )
}
