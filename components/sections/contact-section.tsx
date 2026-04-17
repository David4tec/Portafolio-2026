/**
 * @file components/sections/contact-section.tsx
 *
 * "Trabajemos juntos" contact section — two-column layout:
 *
 * - **Left column**: headline, description, WhatsApp CTA button, and email address.
 * - **Right column**: contact form with name / email / message fields.
 *
 * ## Form flow
 * 1. User fills in the form and submits.
 * 2. `handleSubmit` prevents default browser submission and sets `submitted = true`.
 * 3. The form is replaced by a success message with a reset button.
 * 4. Clicking "Enviar otro mensaje" calls `resetForm`, which clears all fields
 *    and sets `submitted = false` to show the form again.
 *
 * Note: The form currently does NOT send data to a backend. To wire it up,
 * add your API call inside `handleSubmit` before `setSubmitted(true)`.
 *
 * This is a Client Component because it manages form state.
 */

"use client"

import { useState, useEffect, useRef } from "react"
import { Send } from "lucide-react"

// ---------------------------------------------------------------------------
// Internal sub-components
// ---------------------------------------------------------------------------

/**
 * Custom SVG icon for the WhatsApp brand.
 * Lucide-react does not include WhatsApp, so it's defined inline here.
 *
 * @param className - Optional Tailwind / CSS class forwarded to the `<svg>` element.
 */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

/** Shape of the controlled form fields. */
interface FormData {
  name: string
  email: string
  message: string
}

const emptyForm: FormData = { name: "", email: "", message: "" }

/**
 * Contact section — info column + controlled contact form.
 *
 * Manages two pieces of state:
 * - `formData` — current values of the three form fields.
 * - `submitted` — whether to show the success state instead of the form.
 */
export function ContactSection() {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let animated = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated) return
      animated = true
      observer.disconnect()

      import("animejs").then(({ animate, createTimeline }) => {
        const tl = createTimeline({ defaults: { ease: "easeOutCubic" } })

        if (leftRef.current) {
          tl.add(leftRef.current, { opacity: [0, 1], translateX: [-50, 0], duration: 700 })
        }

        if (rightRef.current) {
          tl.add(rightRef.current, { opacity: [0, 1], translateX: [50, 0], duration: 700 }, "-=600")
        }
      })
    }, { threshold: 0.2 })

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  /**
   * Handles form submission.
   * Prevents the default browser POST and flips the component into
   * its success state. Add your API call here to actually send the data.
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: send formData to your backend / email service here
    setSubmitted(true)
  }

  /** Resets the form to its initial empty state and hides the success message. */
  const resetForm = () => {
    setSubmitted(false)
    setFormData(emptyForm)
  }

  return (
    <section id="contacto" ref={sectionRef} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2">

          {/* ── Left column: contact info ── */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
              Contacto
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              <span className="text-balance">Trabajemos juntos</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Si tienes un proyecto en mente o quieres platicar sobre como puedo
              ayudarte, no dudes en escribirme. Respondo lo mas rapido posible.
            </p>

            <div className="mt-10 space-y-6">
              {/* Direct WhatsApp link */}
              <a
                href="https://wa.me/529981497361"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Escribir por WhatsApp
              </a>

              {/* Email display */}
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">dgonzorta@gmail.com</p>
              </div>
            </div>
          </div>

          {/* ── Right column: form / success state ── */}
          <div ref={rightRef} className="rounded-2xl border border-border bg-card p-6 md:p-8" style={{ opacity: 0 }}>
            {submitted ? (
              /* Success state */
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
                  <Send className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Mensaje enviado
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Gracias por escribirme. Te respondere pronto.
                </p>
                {/* Reset button — returns to the empty form */}
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              /* Contact form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Tu nombre"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Cuentame sobre tu proyecto..."
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
