"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react"

// ─────────────────────────────────────────────────────────────────────────────
// To replace placeholders with your real illustrations:
// 1. Drop your image files into /public/images/
// 2. Update the `src` field below to match the file name
// 3. Update the `alt` field with a descriptive title for each piece
// ─────────────────────────────────────────────────────────────────────────────
const illustrations = [
  { id: 1,  src: "/images/ilustracion-01.jpg", alt: "Ilustración 01", priority: true  },
  { id: 2,  src: "/images/ilustracion-02.jpg", alt: "Ilustración 02", priority: true  },
  { id: 3,  src: "/images/ilustracion-03.jpg", alt: "Ilustración 03", priority: true  },
  { id: 4,  src: "/images/ilustracion-04.jpg", alt: "Ilustración 04", priority: true  },
  { id: 5,  src: "/images/ilustracion-05.jpg", alt: "Ilustración 05", priority: false },
  { id: 6,  src: "/images/ilustracion-06.jpg", alt: "Ilustración 06", priority: false },
  { id: 7,  src: "/images/ilustracion-07.jpg", alt: "Ilustración 07", priority: false },
  { id: 8,  src: "/images/ilustracion-08.jpg", alt: "Ilustración 08", priority: false },
  { id: 9,  src: "/images/ilustracion-09.jpg", alt: "Ilustración 09", priority: false },
  { id: 10, src: "/images/ilustracion-10.jpg", alt: "Ilustración 10", priority: false },
  { id: 11, src: "/images/ilustracion-11.jpg", alt: "Ilustración 11", priority: false },
  { id: 12, src: "/images/ilustracion-12.jpg", alt: "Ilustración 12", priority: false },
]

type Illustration = (typeof illustrations)[number]

function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: Illustration
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    document.addEventListener("keydown", handler)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handler)
      document.body.style.overflow = ""
    }
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Cerrar"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Prev */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Anterior"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Image */}
      <div
        className="relative max-h-[85vh] max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3]">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-contain"
            priority
          />
          {/* Placeholder overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted pointer-events-none">
            <span className="font-display text-6xl font-bold text-muted-foreground/20">
              {String(item.id).padStart(2, "0")}
            </span>
            <p className="mt-2 text-sm text-muted-foreground/40">
              Reemplaza con tu imagen real
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-white/60">{item.alt}</p>
      </div>

      {/* Next */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Siguiente"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

export default function IlustracionesPage() {
  const [selected, setSelected] = useState<Illustration | null>(null)

  const selectedIndex = selected
    ? illustrations.findIndex((i) => i.id === selected.id)
    : -1

  const openAt = (item: Illustration) => setSelected(item)
  const close = () => setSelected(null)

  const prev = () => {
    if (selectedIndex <= 0) return
    setSelected(illustrations[selectedIndex - 1])
  }

  const next = () => {
    if (selectedIndex >= illustrations.length - 1) return
    setSelected(illustrations[selectedIndex + 1])
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
          <a
            href="/#contacto"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Contactar
          </a>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Coleccion
            </p>
            <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl lg:text-7xl">
              Ilustraciones
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Una coleccion de piezas digitales originales: personajes, composiciones y
              exploraciones visuales desarrolladas desde cero. Haz clic en cualquier
              imagen para verla en detalle.
            </p>
          </div>
        </section>

        {/* Gallery grid */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
              {illustrations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openAt(item)}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-muted transition-all duration-300 hover:border-secondary/40 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`Ver ${item.alt}`}
                >
                  <div className="relative aspect-square w-full overflow-hidden">
                    {/* Placeholder sits behind the image */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted">
                      <span className="font-display text-3xl font-bold text-muted-foreground/25 md:text-4xl">
                        {String(item.id).padStart(2, "0")}
                      </span>
                    </div>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      priority={item.priority}
                      className="relative object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="w-full px-4 pb-4 text-left text-xs font-medium text-white">
                        {item.alt}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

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
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
            >
              Hablemos
            </a>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {selected && (
        <Lightbox
          item={selected}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  )
}
