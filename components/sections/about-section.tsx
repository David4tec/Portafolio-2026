"use client"

import { useEffect, useRef } from "react"

const skills = [
  { name: "Adobe Photoshop",   level: 90 },
  { name: "Adobe Illustrator", level: 85 },
  { name: "Figma",             level: 80 },
  { name: "Branding",          level: 85 },
  { name: "Tipografia",        level: 75 },
  { name: "Diseño Editorial",  level: 70 },
]

const tools = ["Photoshop", "Illustrator", "Figma", "InDesign", "After Effects", "Canva"]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const barsRef    = useRef<(HTMLDivElement | null)[]>([])
  const leftRef    = useRef<HTMLDivElement>(null)
  const rightRef   = useRef<HTMLDivElement>(null)
  const pillsRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let animated = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated) return
      animated = true
      observer.disconnect()

      import("animejs").then(({ animate, createTimeline, stagger }) => {
        const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

        /* Left column slide in */
        if (leftRef.current) {
          tl.add(leftRef.current, { opacity: [0, 1], translateX: [-40, 0], duration: 600 })
        }

        /* Tool pills stagger */
        if (pillsRef.current) {
          tl.add(pillsRef.current.children, {
            opacity: [0, 1],
            scale: [0.8, 1],
            delay: stagger(50),
            duration: 350,
          }, "-=300")
        }

        /* Right column slide in */
        if (rightRef.current) {
          tl.add(rightRef.current, { opacity: [0, 1], translateX: [40, 0], duration: 600 }, "-=500")
        }

        /* Skill bars grow from 0 */
        barsRef.current.forEach((bar, i) => {
          if (!bar) return
          const target = skills[i].level
          tl.add(bar, {
            width: [`0%`, `${target}%`],
            duration: 800,
            ease: "easeOutQuart",
          }, i === 0 ? "-=400" : `-=750`)
        })
      })
    }, { threshold: 0.2 })

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre-mi" ref={sectionRef} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-16 lg:grid-cols-2">

          {/* Left column */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
              Sobre mi
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              David Gonzalez
            </h2>
            <p className="mt-1 text-lg text-secondary">Diseñador Grafico Jr.</p>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Soy un diseñador grafico apasionado por la comunicacion visual y
                la creacion de identidades de marca que conectan con las personas.
              </p>
              <p>
                Me especializo en branding, diseño publicitario e ilustracion digital.
                Mi objetivo es ayudar a empresas y emprendedores a comunicar su
                esencia de forma visual, profesional y creativa.
              </p>
              <p>
                Siempre estoy aprendiendo y explorando nuevas tendencias para
                ofrecer soluciones frescas y actuales.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Herramientas
              </h3>
              <div ref={pillsRef} className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-foreground"
                    style={{ opacity: 0 }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — skill bars */}
          <div ref={rightRef} style={{ opacity: 0 }}>
            <h3 className="mb-8 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Habilidades
            </h3>
            <div className="space-y-6">
              {skills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      ref={(el) => { barsRef.current[i] = el }}
                      className="h-full rounded-full bg-primary"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
