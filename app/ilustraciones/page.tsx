"use client"

import { ProjectNav } from "@/components/layout/project-nav"
import { IllustrationsCarousel } from "@/components/sections/illustrations-carousel"
import { CurtainTransition } from "@/components/ui/curtain-transition"

export default function IlustracionesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <ProjectNav
        curtainColors={["#0D0D0D", "#111111", "#A5ED1B"]}
        headerStyle={{ borderBottom: "1px solid hsl(var(--border))", backgroundColor: "hsl(var(--background) / 0.80)" }}
        backColor="hsl(var(--muted-foreground))"
        ctaBg="hsl(var(--primary))"
        ctaColor="#ffffff"
      />

      <main className="pt-20">
        {/* Hero text */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Coleccion
            </p>
            <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl lg:text-7xl">
              Ilustraciones
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Piezas digitales originales: personajes, composiciones y exploraciones
              visuales desarrolladas desde cero. Desplazate para explorarlas.
            </p>
          </div>
        </section>

        {/* GSAP infinite scroll carousel */}
        <IllustrationsCarousel />

        {/* CTA */}
        <section className="border-t border-border px-6 py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                ¿Te gusto lo que viste?
              </h2>
              <p className="mt-1 text-muted-foreground">
                Puedo crear ilustraciones personalizadas para tu proyecto.
              </p>
            </div>
            <CurtainTransition
              href="/contacto"
              colors={["#0D0D0D", "#111111", "#1C56F6"]}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
            >
              Hablemos
            </CurtainTransition>
          </div>
        </section>
      </main>
    </div>
  )
}
