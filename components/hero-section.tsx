"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

const roles = ["Branding", "Ilustraciones", "Redes Sociales", "Identidad Visual"]
const colors = ["text-primary", "text-secondary", "text-accent", "text-primary"]

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20"
    >
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Diseñador Grafico Jr.
        </p>

        <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <span className="text-balance">David</span>
          <br />
          <span className="text-balance">Gonzalez</span>
        </h1>

        <div className="mt-6 h-12 overflow-hidden">
          <p
            key={currentRole}
            className={`font-display text-2xl font-semibold md:text-3xl ${colors[currentRole]}`}
            style={{ animation: "fadeInUp 0.5s ease-out" }}
          >
            {roles[currentRole]}
          </p>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Creo identidades visuales que conectan con las personas.
          Transformo ideas en diseños que comunican y generan impacto.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#portafolio"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Ver Portafolio
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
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
