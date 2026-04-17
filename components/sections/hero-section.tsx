"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"

const roles  = ["Branding", "Ilustraciones", "Redes Sociales", "Identidad Visual"]
const colors = ["text-primary", "text-secondary", "text-accent", "text-primary"]

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const heroRef   = useRef<HTMLDivElement>(null)
  const titleRef  = useRef<HTMLHeadingElement>(null)
  const subRef    = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef    = useRef<HTMLDivElement>(null)

  /* Entrance animation — runs once on mount */
  useEffect(() => {
    async function runEntrance() {
      const { animate, createTimeline, stagger } = await import("animejs")

      /* Split title text into individual letter spans */
      const h1 = titleRef.current
      if (h1) {
        h1.querySelectorAll("[data-word]").forEach((word) => {
          const text = word.textContent || ""
          word.innerHTML = text
            .split("")
            .map((c) => `<span style="display:inline-block;opacity:0;transform:translateY(60px)">${c === " " ? "&nbsp;" : c}</span>`)
            .join("")
        })
      }

      const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

      /* Subtitle fade in */
      if (subRef.current) {
        tl.add(subRef.current, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
        })
      }

      /* Title characters stagger */
      if (h1) {
        tl.add(h1.querySelectorAll("span"), {
          opacity: [0, 1],
          translateY: [60, 0],
          delay: stagger(25),
          duration: 600,
        }, "-=200")
      }

      /* Tagline */
      if (taglineRef.current) {
        tl.add(taglineRef.current, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
        }, "-=300")
      }

      /* CTA buttons */
      if (ctaRef.current) {
        tl.add(ctaRef.current.children, {
          opacity: [0, 1],
          translateY: [20, 0],
          scale: [0.92, 1],
          delay: stagger(80),
          duration: 450,
        }, "-=300")
      }
    }

    runEntrance()
  }, [])

  /* Role rotator */
  useEffect(() => {
    const id = setInterval(() => setCurrentRole((p) => (p + 1) % roles.length), 2500)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20"
    >
      <div className="relative z-10 mx-auto max-w-5xl text-center">

        <p
          ref={subRef}
          className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground"
          style={{ opacity: 0 }}
        >
          Diseñador Grafico Jr.
        </p>

        <h1
          ref={titleRef}
          className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl"
        >
          <span data-word className="block text-balance">David</span>
          <span data-word className="block text-balance">Gonzalez</span>
        </h1>

        {/* Rotating specialty */}
        <div className="mt-6 h-12 overflow-hidden">
          <p
            key={currentRole}
            className={`font-display text-2xl font-semibold md:text-3xl ${colors[currentRole]}`}
            style={{ animation: "fadeInUp 0.5s ease-out" }}
          >
            {roles[currentRole]}
          </p>
        </div>

        <p
          ref={taglineRef}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          style={{ opacity: 0 }}
        >
          Creo identidades visuales que conectan con las personas.
          Transformo ideas en diseños que comunican y generan impacto.
        </p>

        <div
          ref={ctaRef}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#portafolio"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            style={{ opacity: 0 }}
          >
            Ver Portafolio
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            style={{ opacity: 0 }}
          >
            Contactar
          </a>
        </div>
      </div>

      <a
        href="#portafolio"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
