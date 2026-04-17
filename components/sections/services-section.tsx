"use client"

import { useEffect, useRef } from "react"
import { Palette, PenTool, Layout, Smartphone } from "lucide-react"
import type { Service, ProcessStep } from "@/types"

const services: Service[] = [
  {
    icon: Palette,
    title: "Branding",
    description:
      "Creo identidades de marca completas: logo, paleta de colores, tipografia y manual de marca.",
    color: "text-primary",
    borderColor: "group-hover:border-primary/40",
  },
  {
    icon: PenTool,
    title: "Ilustraciones Digitales",
    description:
      "Ilustraciones personalizadas para redes sociales, web y material impreso.",
    color: "text-secondary",
    borderColor: "group-hover:border-secondary/40",
  },
  {
    icon: Layout,
    title: "Diseño Publicitario",
    description:
      "Flyers, banners, carteles y material promocional para tus campañas y eventos.",
    color: "text-accent",
    borderColor: "group-hover:border-accent/40",
  },
  {
    icon: Smartphone,
    title: "Redes Sociales",
    description:
      "Diseño de contenido visual para Instagram, Facebook, TikTok y otras plataformas.",
    color: "text-primary",
    borderColor: "group-hover:border-primary/40",
  },
]

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Escuchar",
    description: "Entiendo tu proyecto, tus necesidades y la vision de tu marca.",
  },
  {
    number: "02",
    title: "Investigar",
    description: "Analizo tu mercado, competencia y tendencias visuales relevantes.",
  },
  {
    number: "03",
    title: "Diseñar",
    description: "Desarrollo propuestas creativas alineadas con tus objetivos.",
  },
  {
    number: "04",
    title: "Entregar",
    description: "Ajustes finales y entrega de archivos listos para usar.",
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const servicesGridRef = useRef<HTMLDivElement>(null)
  const processHeaderRef = useRef<HTMLDivElement>(null)
  const processGridRef = useRef<HTMLDivElement>(null)
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    let animated = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated) return
      animated = true
      observer.disconnect()

      import("animejs").then(({ animate, createTimeline, stagger }) => {
        const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

        /* Section header */
        if (headerRef.current) {
          tl.add(headerRef.current, { opacity: [0, 1], translateY: [30, 0], duration: 600 })
        }

        /* Service cards stagger reveal */
        if (servicesGridRef.current) {
          tl.add(servicesGridRef.current.children, {
            opacity: [0, 1],
            translateY: [50, 0],
            scale: [0.94, 1],
            delay: stagger(80),
            duration: 700,
          }, "-=300")
        }

        /* Process section header */
        if (processHeaderRef.current) {
          tl.add(processHeaderRef.current, { opacity: [0, 1], duration: 500 }, "-=400")
        }

        /* Step numbers count up — use closure to read counter.value directly */
        numberRefs.current.forEach((numEl, i) => {
          if (!numEl) return
          const targetNum = parseInt(steps[i].number)
          const counter = { value: 0 }
          animate(counter, {
            value: targetNum,
            duration: 700,
            delay: i * 80,
            ease: "easeOutQuart",
            onUpdate() {
              numEl.textContent = String(Math.round(counter.value)).padStart(2, "0")
            },
          })
        })

        /* Process step titles + descriptions */
        if (processGridRef.current) {
          tl.add(processGridRef.current.querySelectorAll("h4"), {
            opacity: [0, 1],
            translateX: [-20, 0],
            delay: stagger(60),
            duration: 400,
          }, "-=300")

          tl.add(processGridRef.current.querySelectorAll("p"), {
            opacity: [0, 1],
            delay: stagger(60),
            duration: 400,
          }, "-=200")
        }
      })
    }, { threshold: 0.1 })

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="servicios" ref={sectionRef} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">

        <div
          ref={headerRef}
          className="mb-16 text-center"
          style={{ opacity: 0 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Servicios
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            Lo que puedo hacer por ti
          </h2>
        </div>

        <div ref={servicesGridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:bg-muted/50 ${service.borderColor}`}
              style={{ opacity: 0 }}
            >
              <service.icon className={`mb-4 h-8 w-8 ${service.color}`} />
              <h3 className="font-display text-lg font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <div
            ref={processHeaderRef}
            className="mb-12 text-center"
            style={{ opacity: 0 }}
          >
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Proceso
            </p>
            <h3 className="font-display text-2xl font-bold text-foreground md:text-4xl">
              Mi forma de trabajar
            </h3>
          </div>

          <div ref={processGridRef} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                <span
                  ref={(el) => { numberRefs.current[i] = el }}
                  className="font-display text-5xl font-bold text-muted/80"
                >
                  {step.number}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-foreground" style={{ opacity: 0 }}>
                  {step.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground" style={{ opacity: 0 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
