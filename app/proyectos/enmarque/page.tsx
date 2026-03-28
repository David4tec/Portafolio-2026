import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ENMARQUE | David Gonzalez",
  description: "Proyecto de identidad visual completa para ENMARQUE - marca de cuadros y arte decorativo.",
}

const images = [
  { src: "/images/enmarque-1.jpg", alt: "ENMARQUE - Logo principal" },
  { src: "/images/enmarque-2.jpg", alt: "ENMARQUE - Aplicacion en tarjetas" },
  { src: "/images/enmarque-3.jpg", alt: "ENMARQUE - Mockup producto" },
  { src: "/images/enmarque-4.jpg", alt: "ENMARQUE - Redes sociales" },
]

export default function EnmarquePage() {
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
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Contactar
          </Link>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="mb-4 inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
              Branding & Identidad Visual
            </span>
            <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl lg:text-7xl">
              ENMARQUE
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Proyecto de identidad visual completa para una marca de cuadros y arte decorativo.
              El objetivo fue crear una imagen moderna, elegante y que transmitiera la pasion por el
              arte y la decoracion de espacios.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Cliente</p>
                <p className="mt-1 font-medium text-foreground">ENMARQUE</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Tipo</p>
                <p className="mt-1 font-medium text-foreground">Branding</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Año</p>
                <p className="mt-1 font-medium text-foreground">2025</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Alcance</p>
                <p className="mt-1 font-medium text-foreground">Logo, marca, redes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Images grid */}
        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            {images.map((img, index) => (
              <div
                key={img.src}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  width={800}
                  height={600}
                  priority={index < 2}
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
                href="/proyectos/flyera"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Ver FLYERA
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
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
