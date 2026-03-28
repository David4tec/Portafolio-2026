import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aviso de Privacidad | David Gonzalez",
  description: "Aviso de privacidad y politica de datos personales.",
}

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <h1 className="font-display text-3xl font-bold text-foreground md:text-5xl">
          Aviso de Privacidad
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            David Gonzalez, con domicilio en Mexico, es responsable del tratamiento
            de los datos personales que nos proporcione, los cuales seran protegidos
            conforme a lo dispuesto por la Ley Federal de Proteccion de Datos
            Personales en Posesion de los Particulares.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Datos que recopilamos
          </h2>
          <p>
            Los datos personales que recopilamos a traves del formulario de contacto
            incluyen: nombre, correo electronico y mensaje. Estos datos son utilizados
            unicamente para responder a sus consultas y brindar informacion sobre
            nuestros servicios.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Uso de la informacion
          </h2>
          <p>
            La informacion recopilada sera utilizada exclusivamente para:
          </p>
          <ul className="list-inside list-disc space-y-2">
            <li>Responder consultas y solicitudes de informacion</li>
            <li>Enviar cotizaciones de servicios de diseño</li>
            <li>Dar seguimiento a proyectos activos</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-foreground">
            Contacto
          </h2>
          <p>
            Para cualquier duda o solicitud relacionada con el tratamiento de sus datos
            personales, puede contactarnos a traves del correo electronico:
            dgonzorta@gmail.com
          </p>
        </div>
      </main>
    </div>
  )
}
