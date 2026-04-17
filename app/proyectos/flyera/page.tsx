import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import { ProjectNav } from "@/components/layout/project-nav"
import { CurtainTransition } from "@/components/ui/curtain-transition"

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
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(135deg, #0a1f4d 0%, #1a3a7a 25%, #2563b8 50%, #0583F2 75%, #05AFF2 100%)' }}>
      {/* Overlay gradient for better depth */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2E5FF2]/30 via-transparent to-[#05C7F2]/20" />
      </div>
      {/* Header — cortina azul al salir (marino → azul → cian) */}
      <ProjectNav
        curtainColors={["#0a1f4d", "#1a3a7a", "#05C7F2"]}
        headerStyle={{ backgroundColor: 'rgba(42, 95, 242, 0.7)', borderBottom: '1px solid rgba(5, 199, 242, 0.2)' }}
        backColor="#e0f0ff"
        ctaBg="#05C7F2"
        ctaColor="#0a1f4d"
      />

      <main className="pt-20">
        {/* Hero */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold" style={{ backgroundColor: '#05C7F2', color: '#0a1f4d' }}>
              Identidad Corporativa
            </span>
            <h1 className="font-display text-4xl font-bold md:text-6xl lg:text-7xl" style={{ color: '#ffffff' }}>
              FLYERA
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: '#e0f0ff' }}>
              Proyecto escolar desarrollado desde cero durante un semestre academico, enfocado en
              crear una identidad corporativa completa para una aerolinea. El proceso incluyo el
              desarrollo conceptual de la marca, la definicion del estilo visual y la creacion de
              piezas graficas que reflejaran una identidad coherente y original desde sus bases.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#a8d4ff' }}>Contexto</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>Proyecto Escolar</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#a8d4ff' }}>Tipo</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>Identidad Corporativa</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#a8d4ff' }}>Año</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>2025</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#a8d4ff' }}>Alcance</p>
                <p className="mt-1 font-medium" style={{ color: '#ffffff' }}>Marca, identidad, piezas graficas</p>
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
                className="group overflow-hidden rounded-2xl"
                style={{ border: '2px solid #05AFF2', backgroundColor: 'rgba(5, 199, 242, 0.1)' }}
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
        <section className="px-6 py-16" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="font-display text-2xl font-bold" style={{ color: '#ffffff' }}>
                {"Te gusto este proyecto?"}
              </h2>
              <p className="mt-1" style={{ color: '#a8d4ff' }}>
                Puedo crear algo similar para tu marca.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <CurtainTransition
                href="/proyectos/enmarque"
                colors={["#590202", "#8B4513", "#F2B705"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:scale-105"
                style={{ border: '2px solid #05AFF2', color: '#ffffff' }}
              >
                Ver ENMARQUE
                <ArrowUpRight className="h-4 w-4" />
              </CurtainTransition>
              <CurtainTransition
                href="/ilustraciones"
                colors={["#0D0D0D", "#111111", "#A5ED1B"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:scale-105"
                style={{ border: '2px solid #05AFF2', color: '#ffffff' }}
              >
                Ver Ilustraciones
                <ArrowUpRight className="h-4 w-4" />
              </CurtainTransition>
              <CurtainTransition
                href="/contacto"
                colors={["#0a1f4d", "#05AFF2", "#1C56F6"]}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: '#05C7F2', color: '#0a1f4d' }}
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
