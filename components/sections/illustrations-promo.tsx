/**
 * @file components/sections/illustrations-promo.tsx
 *
 * Promotional "teaser" section for the illustrations gallery on the home page.
 *
 * Shows:
 * - A headline and short description on the left.
 * - A 3-thumbnail preview grid on the right, each linking directly to that
 *   illustration in the lightbox via the `?open=<id>` query parameter.
 * - A "Ver todas las ilustraciones" CTA button linking to /ilustraciones.
 *
 * ## Deep-link query param
 * Each thumbnail uses `href="/ilustraciones?open=<id>"`. The illustrations page
 * reads this param with `useSearchParams` and auto-opens the matching lightbox entry.
 *
 * This is a Server Component (static data, no interactivity).
 */

"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { WaveTransition } from "@/components/ui/wave-transition"

const previews = [
  { src: "/images/Ilustracioness/Ilustracion (12).png", alt: "Retrato colorido",  id: 12 },
  { src: "/images/Ilustracioness/Ilustracion (11).png", alt: "Mono cartoon",      id: 11 },
  { src: "/images/Ilustracioness/Ilustracion (1).png",  alt: "Escena isométrica", id: 1  },
]

export function IllustrationsPromo() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let animated = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated) return
      animated = true
      observer.disconnect()

      import("animejs").then(({ animate, createTimeline, stagger }) => {
        const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

        /* Left: text slides in from left */
        if (leftRef.current) {
          tl.add(leftRef.current, { opacity: [0, 1], translateX: [-40, 0], duration: 700 })
        }

        /* Right: thumbnails pop in with subtle rotation */
        if (gridRef.current) {
          tl.add(gridRef.current.children, {
            opacity: [0, 1],
            scale: [0.75, 1],
            rotate: [
              (el, i) => (i % 2 === 0 ? -8 : 8), // alternate left/right tilt
              0
            ],
            delay: stagger(100),
            duration: 600,
            easing: "easeOutCubic",
          }, "-=400")
        }
      })
    }, { threshold: 0.2 })

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left: copy + CTA */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Ilustraciones
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              Arte digital{" "}
              <span className="text-secondary">creado desde cero</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Explora mi coleccion de ilustraciones digitales: personajes,
              composiciones y piezas visuales originales desarrolladas con
              pasion y atencion al detalle.
            </p>
            <WaveTransition
              href="/ilustraciones"
              colorStart="#0D0D0D"
              colorEnd="#A5ED1B"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
            >
              Ver todas las ilustraciones
              <ArrowUpRight className="h-4 w-4" />
            </WaveTransition>
          </div>

          {/* Right: 3-up thumbnail grid */}
          <div ref={gridRef} className="grid grid-cols-3 gap-3">
            {previews.map((img, i) => (
              <div key={img.src} style={{ opacity: 0 }}>
                <Link
                  href="/ilustraciones"
                  className="group overflow-hidden rounded-xl border border-border bg-muted transition-transform hover:scale-105"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 33vw, 200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
