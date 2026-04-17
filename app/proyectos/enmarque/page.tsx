import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import { ProjectNav } from "@/components/layout/project-nav"
import { CurtainTransition } from "@/components/ui/curtain-transition"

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
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(135deg, #3d1a0a 0%, #6b2f1f 25%, #8B4513 50%, #BF625A 75%, #F29F05 100%)' }}>
      {/* Overlay gradient for better depth */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#BF625A]/30 via-transparent to-[#F2B705]/20" />
      </div>
      {/* Header — cortina cálida al salir (oscuro → marrón → dorado) */}
      <ProjectNav
        curtainColors={["#590202", "#8B4513", "#F2B705"]}
        headerStyle={{ backgroundColor: 'rgba(139, 69, 19, 0.7)', borderBottom: '1px solid rgba(242, 185, 5, 0.2)' }}
        backColor="#f5e6d3"
        ctaBg="#F2B705"
        ctaColor="#3d1a0a"
      />

      <main className="pt-20">
        {/* Hero */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold" style={{ backgroundColor: '#F2B705', color: '#3d1a0a' }}>
              Branding & Identidad Visual
            </span>
            <h1 className="font-display text-4xl font-bold md:text-6xl lg:text-7xl" style={{ color: '#ffffff' }}>
              ENMARQUE
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: '#f5e6d3' }}>
              Proyecto de identidad visual completa para una marca de cuadros y arte decorativo.
              El objetivo fue crear una imagen moderna, elegante y que transmitiera la pasion por el
              arte y la decoracion de espacios.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#d4a574' }}>Cliente</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>ENMARQUE</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#d4a574' }}>Tipo</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>Branding</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#d4a574' }}>Año</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>2025</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#d4a574' }}>Alcance</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>Logo, marca, redes</p>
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
                className="group overflow-hidden rounded-2xl"
                style={{ border: '2px solid #F2B705', backgroundColor: 'rgba(242, 185, 5, 0.1)' }}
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
        <section className="px-6 py-16" style={{ borderTop: '1px solid rgba(242, 185, 5, 0.2)' }}>
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="font-display text-2xl font-bold" style={{ color: '#ffffff' }}>
                {"Te gusto este proyecto?"}
              </h2>
              <p className="mt-1" style={{ color: '#d4a574' }}>
                Puedo crear algo similar para tu marca.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <CurtainTransition
                href="/proyectos/flyera"
                colors={["#0a1f4d", "#05AFF2", "#1C56F6"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:scale-105"
                style={{ border: '2px solid #F2B705', color: '#ffffff' }}
              >
                Ver FLYERA
                <ArrowUpRight className="h-4 w-4" />
              </CurtainTransition>
              <CurtainTransition
                href="/ilustraciones"
                colors={["#0D0D0D", "#111111", "#A5ED1B"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:scale-105"
                style={{ border: '2px solid #F2B705', color: '#ffffff' }}
              >
                Ver Ilustraciones
                <ArrowUpRight className="h-4 w-4" />
              </CurtainTransition>
              <CurtainTransition
                href="/contacto"
                colors={["#590202", "#8B4513", "#F2B705"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: '#F2B705', color: '#3d1a0a' }}
              >
                Hablemos
              </CurtainTransition>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
