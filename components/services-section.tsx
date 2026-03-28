import { Palette, PenTool, Layout, Smartphone } from "lucide-react"

const services = [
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

const steps = [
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
  return (
    <section id="servicios" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Services header */}
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Servicios
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            Lo que puedo hacer por ti
          </h2>
        </div>

        {/* Services grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:bg-muted/50 ${service.borderColor}`}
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

        {/* Process */}
        <div className="mt-24">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Proceso
            </p>
            <h3 className="font-display text-2xl font-bold text-foreground md:text-4xl">
              Mi forma de trabajar
            </h3>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <span className="font-display text-5xl font-bold text-muted/80">
                  {step.number}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-foreground">
                  {step.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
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
