import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const previews = [
  { src: "/images/ilustracion-01.jpg", alt: "Ilustración 1" },
  { src: "/images/ilustracion-02.jpg", alt: "Ilustración 2" },
  { src: "/images/ilustracion-03.jpg", alt: "Ilustración 3" },
]

export function IllustrationsPromo() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: copy */}
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-secondary">
              Ilustraciones
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              Arte digital{" "}
              <span className="text-secondary">creado desde cero</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Explora mi coleccion de ilustraciones digitales: personajes,
              composiciones y piezas visuales originales desarrolladas con
              pasion y atencion al detalle.
            </p>
            <Link
              href="/ilustraciones"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
            >
              Ver todas las ilustraciones
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right: preview grid */}
          <div className="grid grid-cols-3 gap-3">
            {previews.map((img, i) => (
              <Link
                key={img.src}
                href="/ilustraciones"
                className="group overflow-hidden rounded-xl border border-border bg-muted"
              >
                <div className="relative aspect-square overflow-hidden">
                  {/* Placeholder sits behind the image */}
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <span className="font-display text-lg font-bold text-muted-foreground/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="relative object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
