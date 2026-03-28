import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FLYERA | David Gonzalez",
  description: "Proyecto escolar de identidad corporativa completa para una aerolinea, desarrollado de cero durante un semestre academico.",
}

const images = [
  { src: "/images/flyera-1.jpg", alt: "FLYERA - Diseño flyer principal" },
  { src: "/images/flyera-2.jpg", alt: "FLYERA - Variaciones de color" },
  { src: "/images/flyera-3.jpg", alt: "FLYERA - Mockup impreso" },
  { src: "/images/flyera-4.jpg", alt: "FLYERA - Diseño digital" },
]

export default function FlyeraPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
          <Link
            href="/#contacto"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Contactar
          </Link>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
              Identidad Corporativa
            </span>
            <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl lg:text-7xl">
              FLYERA
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              School project developed from scratch during an academic semester, focused on creating
              a complete corporate identity for an airline. The process included the conceptual
              development of the brand, visual style definition, and the creation of graphic pieces
              that reflected a coherent and original identity from the ground up.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Contexto</p>
                <p className="mt-1 font-medium text-foreground">Proyecto Escolar</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Tipo</p>
                <p className="mt-1 font-medium text-foreground">Identidad Corporativa</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Año</p>
                <p className="mt-1 font-medium text-foreground">2025</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Alcance</p>
                <p className="mt-1 font-medium text-foreground">Marca, identidad, piezas graficas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Images grid */}
        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            {images.map((img) => (
              <div
                key={img.src}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border px-6 py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                {"Te gusto este proyecto?"}
              </h2>
              <p className="mt-1 text-muted-foreground">
                Puedo crear algo similar para tu marca.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/proyectos/enmarque"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Ver ENMARQUE
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
              >
                Hablemos
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
