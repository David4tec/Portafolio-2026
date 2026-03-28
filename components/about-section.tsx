const skills = [
  { name: "Adobe Photoshop", level: 90 },
  { name: "Adobe Illustrator", level: 85 },
  { name: "Figma", level: 80 },
  { name: "Branding", level: 85 },
  { name: "Tipografia", level: 75 },
  { name: "Diseño Editorial", level: 70 },
]

const tools = [
  "Photoshop",
  "Illustrator",
  "Figma",
  "InDesign",
  "After Effects",
  "Canva",
]

export function AboutSection() {
  return (
    <section id="sobre-mi" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left: Bio */}
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
              Sobre mi
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
              David Gonzalez
            </h2>
            <p className="mt-1 text-lg text-secondary">
              Diseñador Grafico Jr.
            </p>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Soy un diseñador grafico apasionado por la comunicacion visual y
                la creacion de identidades de marca que conectan con las personas.
              </p>
              <p>
                Me especializo en branding, diseño publicitario e ilustracion digital.
                Mi objetivo es ayudar a empresas y emprendedores a comunicar su
                esencia de forma visual, profesional y creativa.
              </p>
              <p>
                Siempre estoy aprendiendo y explorando nuevas tendencias para
                ofrecer soluciones frescas y actuales.
              </p>
            </div>

            {/* Tools */}
            <div className="mt-10">
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Herramientas
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Skills */}
          <div>
            <h3 className="mb-8 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Habilidades
            </h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
