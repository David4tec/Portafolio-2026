import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "ENMARQUE",
    category: "Branding & Identidad Visual",
    description: "Proyecto de identidad visual completa para una marca de cuadros y arte decorativo.",
    color: "bg-primary",
    textColor: "text-primary",
    href: "/proyectos/enmarque",
    image: "/images/enmarque-thumb.jpg",
  },
  {
    title: "FLYERA",
    category: "Diseño Publicitario",
    description: "Proyecto escolar de identidad corporativa completa para una aerolinea, desarrollado desde cero durante un semestre academico.",
    color: "bg-accent",
    textColor: "text-accent",
    href: "/proyectos/flyera",
    image: "/images/flyera-thumb.jpg",
  },
]

export function PortfolioSection() {
  return (
    <section id="portafolio" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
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

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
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
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${project.color} text-background`}
                  >
                    {project.category}
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 ${project.textColor} transition-transform group-hover:translate-x-1 group-hover:-translate-y-1`}
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
