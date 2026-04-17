"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import { CurtainTransition } from "@/components/ui/curtain-transition"

// All 12 illustrations, ordered for visual impact
const ITEMS = [
  { id: 8,  src: "/images/Ilustracioness/Ilustracion (8).png",  alt: "Retrato con trenzas" },
  { id: 12, src: "/images/Ilustracioness/Ilustracion (12).png", alt: "Retrato colorido" },
  { id: 7,  src: "/images/Ilustracioness/Ilustracion (7).png",  alt: "Manos, gafas y estrella" },
  { id: 5,  src: "/images/Ilustracioness/Ilustracion (5).png",  alt: "Ilustración 5" },
  { id: 2,  src: "/images/Ilustracioness/Ilustracion (2).png",  alt: "Niño con arcoíris" },
  { id: 11, src: "/images/Ilustracioness/Ilustracion (11).png", alt: "Mono cartoon" },
  { id: 4,  src: "/images/Ilustracioness/Ilustracion (4).png",  alt: "Personaje psicodélico" },
  { id: 10, src: "/images/Ilustracioness/Ilustracion (10).png", alt: "Ventana psicodélica" },
  { id: 1,  src: "/images/Ilustracioness/Ilustracion (1).png",  alt: "Escena isométrica" },
  { id: 3,  src: "/images/Ilustracioness/Ilustracion (3).png",  alt: "Flor con personalidad" },
  { id: 6,  src: "/images/Ilustracioness/Ilustracion (6).png",  alt: "Ilustración 6" },
  { id: 9,  src: "/images/Ilustracioness/Ilustracion (9).png",  alt: "Lobo rojo" },
]

export function IllustrationsCarousel() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const sectionRef  = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const cardsRef    = useRef<(HTMLDivElement | null)[]>([])
  const rafIdRef    = useRef<number>(0)
  const modalRef    = useRef<HTMLDivElement>(null)

  /* ── Keyboard navigation for modal ── */
  useEffect(() => {
    if (selectedIdx === null) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIdx(null)
      } else if (e.key === "ArrowLeft") {
        setSelectedIdx((i) => (i === null ? null : (i - 1 + ITEMS.length) % ITEMS.length))
      } else if (e.key === "ArrowRight") {
        setSelectedIdx((i) => (i === null ? null : (i + 1) % ITEMS.length))
      }
    }

    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = "auto"
    }
  }, [selectedIdx])

  /* ── Modal entrance animation ── */
  useEffect(() => {
    if (selectedIdx === null || !modalRef.current) return

    const backdrop = modalRef.current.querySelector("[data-backdrop]") as HTMLElement
    const content = modalRef.current.querySelector("[data-content]") as HTMLElement

    if (backdrop && content) {
      import("animejs").then(({ animate }) => {
        animate(backdrop, { opacity: [0, 1], duration: 400, ease: "easeOutQuad" })
        animate(content, {
          opacity: [0, 1],
          scale: [0.92, 1],
          duration: 500,
          ease: "easeOutCubic",
        }, "-=200")
      })
    }
  }, [selectedIdx])

  useEffect(() => {
    const section = sectionRef.current
    const track   = trackRef.current
    if (!section || !track) return

    /* ── 1. Set outer section height = 100vh + horizontal overflow ── */
    const recalc = () => {
      const overflow = Math.max(0, track.scrollWidth - window.innerWidth)
      section.style.height = `calc(100vh + ${overflow}px)`
    }
    recalc()
    window.addEventListener("resize", recalc)

    /* ── 2. Spotlight loop: scale + opacity driven by card's distance to center ── */
    const runSpotlight = () => {
      const viewCx = window.innerWidth / 2
      cardsRef.current.forEach((card) => {
        if (!card) return
        const rect  = card.getBoundingClientRect()
        const cardCx = rect.left + rect.width / 2
        const dist   = Math.abs(cardCx - viewCx)
        const range  = window.innerWidth * 0.65          // influence radius
        const t      = Math.max(0, 1 - dist / range)    // 0 = far, 1 = centered

        const scale   = 0.82 + 0.18 * t
        const opacity = 0.35 + 0.65 * t
        card.style.transform = `scale(${scale})`
        card.style.opacity   = `${opacity}`
      })
      rafIdRef.current = requestAnimationFrame(runSpotlight)
    }

    /* ── 3. Scroll → horizontal translate + progress bar ── */
    const onScroll = () => {
      const rect         = section.getBoundingClientRect()
      const scrollRange  = section.offsetHeight - window.innerHeight
      if (scrollRange <= 0) return

      const progress = Math.max(0, Math.min(1, -rect.top / scrollRange))
      const maxTranslate = track.scrollWidth - window.innerWidth
      track.style.transform = `translateX(${-maxTranslate * progress}px)`

      if (progressRef.current) {
        progressRef.current.style.width = `${progress * 100}%`
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    /* ── 4. Entrance: anime.js stagger when section first enters viewport ── */
    let entered = false
    const ioEntry = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || entered) return
      entered = true
      ioEntry.disconnect()

      import("animejs").then(({ animate, stagger }) => {
        animate(track, {
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 600,
          ease: "easeOutCubic",
          onComplete() {
            // Start spotlight loop after entrance
            rafIdRef.current = requestAnimationFrame(runSpotlight)
          },
        })
      })
    }, { threshold: 0.05 })
    ioEntry.observe(section)

    return () => {
      window.removeEventListener("resize", recalc)
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(rafIdRef.current)
      ioEntry.disconnect()
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative">

      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-background">

        {/* Top bar */}
        <div className="px-8 mb-5 flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Scroll para explorar →
          </p>
          <div className="flex items-center gap-3">
            <CurtainTransition
              href="/proyectos/enmarque"
              colors={["#590202", "#8B4513", "#F2B705"]}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              Ver ENMARQUE <ArrowUpRight className="h-3 w-3" />
            </CurtainTransition>
            <CurtainTransition
              href="/proyectos/flyera"
              colors={["#0a1f4d", "#05AFF2", "#1C56F6"]}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              Ver FLYERA <ArrowUpRight className="h-3 w-3" />
            </CurtainTransition>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex gap-4 pl-[5vw]"
          style={{ opacity: 0, willChange: "transform" }}
        >
          {ITEMS.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => { cardsRef.current[i] = el }}
              onClick={() => setSelectedIdx(i)}
              className="flex-shrink-0 relative rounded-2xl overflow-hidden border border-white/10 shadow-xl cursor-pointer transition-all hover:border-secondary/60 hover:shadow-2xl group"
              style={{
                width:  "clamp(220px, 32vw, 480px)",
                height: "clamp(300px, 66vh, 620px)",
                willChange: "transform, opacity",
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 80vw, 32vw"
                priority={i < 3}
                loading={i < 3 ? "eager" : "lazy"}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-white text-xs font-semibold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 13H7" />
                  </svg>
                  Ver detalles
                </div>
              </div>
              {/* Number badge */}
              <div className="absolute bottom-3 left-3 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 text-[10px] font-bold text-white backdrop-blur-sm">
                {i + 1}
              </div>
            </button>
          ))}
          {/* Right padding */}
          <div className="flex-shrink-0 w-[5vw]" />
        </div>

        {/* Progress bar + count */}
        <div className="mx-8 mt-5 flex items-center gap-4">
          <div className="flex-1 h-px bg-border">
            <div
              ref={progressRef}
              className="h-full bg-secondary transition-none"
              style={{ width: "0%", willChange: "width" }}
            />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {ITEMS.length} ilustraciones
          </span>
        </div>

      </div>

      {/* Modal lightbox */}
      {selectedIdx !== null && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={() => setSelectedIdx(null)}
        >
          {/* Backdrop */}
          <div
            data-backdrop
            className="absolute inset-0 bg-black/88 backdrop-blur-md"
            style={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
          />

          {/* Content */}
          <div
            data-content
            className="relative z-10 w-full max-w-6xl mx-auto px-6 py-8"
            style={{ opacity: 0, scale: 0.92 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-4 right-4 z-20 rounded-full bg-black/40 p-2 text-white hover:bg-black/60 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image display */}
            <div className="relative w-full h-[75vh] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src={ITEMS[selectedIdx].src}
                alt={ITEMS[selectedIdx].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            {/* Navigation + Info */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setSelectedIdx((i) => (i === null ? null : (i - 1 + ITEMS.length) % ITEMS.length))}
                className="rounded-full bg-secondary/20 p-2 text-secondary hover:bg-secondary/40 transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {selectedIdx + 1} / {ITEMS.length}
                </p>
                <p className="text-foreground font-medium">{ITEMS[selectedIdx].alt}</p>
              </div>

              <button
                onClick={() => setSelectedIdx((i) => (i === null ? null : (i + 1) % ITEMS.length))}
                className="rounded-full bg-secondary/20 p-2 text-secondary hover:bg-secondary/40 transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Keyboard hint */}
            <p className="text-xs text-muted-foreground/50 text-center mt-4">
              Usa ← → para navegar, ESC para cerrar
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
