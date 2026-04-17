/**
 * @file app/page.tsx
 *
 * Home page — composes all full-page sections in order.
 *
 * Section render order:
 *   Navigation → Hero → Portfolio → Services → About → IllustrationsPromo → Contact → Footer
 *
 * The translucent background glow is owned here (not per-section) so it stays
 * fixed while the user scrolls.
 *
 * This is a Server Component. Interactive child sections declare "use client"
 * themselves (Navigation, HeroSection, ContactSection).
 */

import { Navigation }         from "@/components/layout/navigation"
import { Footer }             from "@/components/layout/footer"
import { HeroSection }        from "@/components/sections/hero-section"
import { ToolsTicker }        from "@/components/sections/tools-ticker"
import { PortfolioSection }   from "@/components/sections/portfolio-section"
import { ServicesSection }    from "@/components/sections/services-section"
import { AboutSection }       from "@/components/sections/about-section"
import { IllustrationsPromo } from "@/components/sections/illustrations-promo"
import { ContactSection }     from "@/components/sections/contact-section"

export default function HomePage() {
  return (
    <>
      <Navigation />

      {/* Subtle radial glow fixed behind all sections */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <main>
        <HeroSection />
        <ToolsTicker />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <IllustrationsPromo />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
