/**
 * @file components/layout/footer.tsx
 *
 * Site-wide footer rendered at the bottom of the home page.
 *
 * Contains:
 * - Logo / designer name
 * - Social media icon links (Instagram, LinkedIn, email)
 * - Privacy policy link and copyright notice
 *
 * This is a Server Component (no interactivity required).
 */

import Link from "next/link"
import { Instagram, Linkedin, Mail } from "lucide-react"

/**
 * Footer with logo, social links, and legal navigation.
 *
 * Social URLs and the contact email are hardcoded here since they belong
 * to the site owner and change rarely.
 */
export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        {/* Left: logo and tagline */}
        <div>
          <Link
            href="/"
            className="font-display text-xl font-bold tracking-tight text-foreground"
          >
            DG<span className="text-primary">.</span>
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">
            David Gonzalez - Diseñador Grafico
          </p>
        </div>

        {/* Center: social icon buttons */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/david_glzoa/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/david-gonzalez-ortega-aguilar-b458a8246/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:dgonzorta@gmail.com"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Right: legal links and copyright */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <Link href="/legal" className="transition-colors hover:text-foreground">
            Aviso de privacidad
          </Link>
          <span>|</span>
          <p>2026 David Gonzalez</p>
        </div>

      </div>
    </footer>
  )
}
