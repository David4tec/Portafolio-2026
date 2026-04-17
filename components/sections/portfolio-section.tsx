"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { WaveTransition } from "@/components/ui/wave-transition"

interface Project {
  title: string
  category: string
  description: string
  color: string
  textColor: string
  href: string
  image: string
  waveStart: string
  waveEnd: string
}

const projects: Project[] = [
  {
    title: "ENMARQUE",
    category: "Branding & Identidad Visual",
    description:
      "Proyecto de identidad visual completa para una marca de cuadros y arte decorativo.",
    color: "bg-primary",
    textColor: "text-primary",
    href: "/proyectos/enmarque",
    image: "/images/enmarque-thumb.jpg",
    waveStart: "#590202",
    waveEnd:   "#F2B705",
  },
  {
    title: "FLYERA",
    category: "Diseño Publicitario",
    description:
      "Proyecto escolar de identidad corporativa completa para una aerolinea, desarrollado desde cero durante un semestre academico.",
    color: "bg-accent",
    textColor: "text-accent",
    href: "/proyectos/flyera",
    image: "/images/flyera-thumb.jpg",
    waveStart: "#0a1f4d",
    waveEnd:   "#05C7F2",
  },
]

export function PortfolioSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let animated = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated) return
      animated = true
      observer.disconnect()

      import("animejs").then(({ animate, createTimeline, stagger }) => {
        const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

        if (headerRef.current) {
          tl.add(headerRef.current, { opacity: [0, 1], translateY: [30, 0], duration: 600 })
        }

        if (gridRef.current) {
          tl.add(gridRef.current.children, {
            opacity: [0, 1],
            translateY: [50, 0],
            scale: [0.96, 1],
            delay: stagger(120),
            duration: 700,
          }, "-=300")
        }
      })
    }, { threshold: 0.15 })

    const section = document.getElementById("portafolio")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="portafolio" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">

        <div
          ref={headerRef}
          className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
          style={{ opacity: 0 }}
        >
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Portafolio
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              Proyectos destacados
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Una selección de mis mejores trabajos en branding, diseño publicitario
            e identidad visual.
          </p>
        </div>

        <div ref={gridRef} className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project.title} style={{ opacity: 0 }}>
            <WaveTransition
              href={project.href}
              colorStart={project.waveStart}
              colorEnd={project.waveEnd}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-border/50 hover:shadow-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`Proyecto ${project.title}`}
                  width={800}
                  height={600}
                  priority
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${project.color} text-background`}>
                    {project.category}
                  </span>
                  <ArrowUpRight className={`h-5 w-5 ${project.textColor} transition-transform group-hover:translate-x-1 group-hover:-translate-y-1`} />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </WaveTransition>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
