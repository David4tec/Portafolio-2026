import type { Metadata } from "next"
import { ProjectNav } from "@/components/layout/project-nav"
import { ContactSection } from "@/components/sections/contact-section"

export const metadata: Metadata = {
  title: "Contacto | David Gonzalez",
  description: "Hablemos de tu proyecto. Diseñador gráfico disponible para branding, identidad visual e ilustraciones.",
}

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-background">
      <ProjectNav
        curtainColors={["#0D0D0D", "#111111", "#1C56F6"]}
        headerStyle={{ borderBottom: "1px solid hsl(var(--border))", backgroundColor: "hsl(var(--background) / 0.80)" }}
        backColor="hsl(var(--muted-foreground))"
        ctaBg="hsl(var(--primary))"
        ctaColor="#ffffff"
        showCta={false}
      />

      <main className="pt-20">
        <ContactSection />
      </main>
    </div>
  )
}
