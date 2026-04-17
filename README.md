# David Gonzalez — Portafolio Web

Sitio web de portafolio personal para **David Gonzalez**, Diseñador Gráfico Jr.
Desarrollado con **Next.js 15**, completamente en español, modo oscuro forzado y paletas de color personalizadas por proyecto.

---

## Tabla de Contenidos

- [Requisitos previos](#requisitos-previos)
- [Instalación desde cero](#instalación-desde-cero)
- [Comandos disponibles](#comandos-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Páginas](#páginas)
- [Componentes](#componentes)
- [Tipos compartidos](#tipos-compartidos)
- [Tecnologías](#tecnologías)
- [Sistema de colores](#sistema-de-colores)
- [Tipografía](#tipografía)
- [Imágenes](#imágenes)

---

## Requisitos previos

Para correr este proyecto en una computadora nueva necesitas:

| Herramienta | Versión mínima | Descarga |
|-------------|---------------|----------|
| Node.js     | 18+           | https://nodejs.org/ |
| pnpm        | 8+            | `npm install -g pnpm` |
| Git         | cualquiera    | https://git-scm.com/ |

Verifica que estén instalados:

```bash
node -v   # debe mostrar v18.x.x o mayor
pnpm -v   # debe mostrar 8.x.x o mayor
git -v    # debe mostrar git version x.x.x
```

---

## Instalación desde cero

```bash
# 1. Clona el repositorio
git clone <URL-del-repositorio>
cd <nombre-de-la-carpeta>

# 2. Instala todas las dependencias
pnpm install

# 3. Inicia el servidor de desarrollo
pnpm dev
```

Abre **http://localhost:3000** en tu navegador.

> Si el puerto 3000 está ocupado, Next.js usará el siguiente disponible
> (3001, 3002 …) y te lo indicará en la terminal.

---

## Comandos disponibles

| Comando       | Descripción                                          |
|---------------|------------------------------------------------------|
| `pnpm dev`    | Inicia el servidor de desarrollo con hot-reload      |
| `pnpm build`  | Genera la build de producción en la carpeta `.next/` |
| `pnpm start`  | Sirve la build de producción (requiere `pnpm build`) |
| `pnpm lint`   | Ejecuta ESLint y reporta errores de código           |

---

## Estructura del proyecto

```
/
├── app/                            # App Router de Next.js
│   ├── page.tsx                    # Página de inicio — compone todas las secciones
│   ├── layout.tsx                  # Layout raíz: fuentes, metadata, ThemeProvider
│   ├── globals.css                 # Variables CSS globales, keyframes, estilos base
│   ├── ilustraciones/
│   │   └── page.tsx                # Galería masonry con lightbox y deep-link ?open=id
│   ├── proyectos/
│   │   ├── enmarque/
│   │   │   └── page.tsx            # Detalle del proyecto ENMARQUE (paleta cálida)
│   │   └── flyera/
│   │       └── page.tsx            # Detalle del proyecto FLYERA (paleta azul)
│   └── legal/
│       └── page.tsx                # Aviso de privacidad
│
├── components/
│   ├── layout/                     # Elementos presentes en todas las páginas
│   │   ├── navigation.tsx          # Barra de navegación fija con menú mobile
│   │   └── footer.tsx              # Pie de página con redes sociales y copyright
│   │
│   ├── sections/                   # Secciones de una sola página (home)
│   │   ├── hero-section.tsx        # Portada a pantalla completa con rol rotatorio
│   │   ├── portfolio-section.tsx   # Grid de 2 tarjetas de proyectos destacados
│   │   ├── services-section.tsx    # 4 servicios + proceso de 4 pasos
│   │   ├── about-section.tsx       # Biografía, herramientas y barras de habilidades
│   │   ├── illustrations-promo.tsx # Teaser de la galería con 3 miniaturas
│   │   └── contact-section.tsx     # Formulario de contacto + datos directos
│   │
│   ├── providers/
│   │   └── theme-provider.tsx      # Wrapper de next-themes (dark mode forzado)
│   │
│   └── ui/                         # Primitivos shadcn/ui — no modificar directamente
│
├── types/
│   └── index.ts                    # Interfaces TypeScript compartidas en todo el proyecto
│
├── lib/
│   └── utils.ts                    # Función cn() (clsx + tailwind-merge)
│
├── hooks/                          # Hooks personalizados de React
│
├── public/
│   └── images/
│       ├── Ilustracioness/         # 12 ilustraciones digitales (.png)
│       └── *.jpg                   # Thumbnails de proyectos y otras imágenes
│
├── next.config.mjs                 # Config de Next.js (imagen sin optimizar, TS permisivo)
├── tailwind.config.ts              # Configuración de Tailwind CSS
├── tsconfig.json                   # Configuración de TypeScript
└── package.json                    # Dependencias y scripts
```

---

## Páginas

### Inicio — `app/page.tsx`

Página principal. Importa y apila todas las secciones en este orden:

```
Navigation → Hero → Portfolio → Services → About → IllustrationsPromo → Contact → Footer
```

### Galería de ilustraciones — `app/ilustraciones/page.tsx`

| Característica | Detalle |
|----------------|---------|
| Layout | CSS `columns` (masonry) para respetar las proporciones originales |
| Lightbox | Modal con navegación circular (← →) y soporte de teclado (Esc / flechas) |
| Deep link | `?open=<id>` abre automáticamente una ilustración al llegar a la página |
| Componente interno `Lightbox` | Modal overlay con controles de navegación |
| Componente interno `OpenFromParams` | Lee `useSearchParams` dentro de `<Suspense>` |

### Proyecto ENMARQUE — `app/proyectos/enmarque/page.tsx`

Paleta cálida: marrón oscuro `#3d1a0a` → dorado `#F29F05`. Texto crema.

### Proyecto FLYERA — `app/proyectos/flyera/page.tsx`

Paleta azul: azul marino `#0a1f4d` → cian `#05AFF2`. Texto blanco/celeste.

---

## Componentes

### `components/layout/`

| Archivo | Tipo | Descripción |
|---------|------|-------------|
| `navigation.tsx` | Client | Barra fija con links de anclaje y menú hamburguesa en mobile |
| `footer.tsx` | Server | Logo, íconos sociales (Instagram, LinkedIn, email) y aviso legal |

### `components/sections/`

| Archivo | Tipo | Descripción |
|---------|------|-------------|
| `hero-section.tsx` | Client | Pantalla completa; texto de especialidad rota cada 2.5 s |
| `portfolio-section.tsx` | Server | Grid de tarjetas con imagen, badge de categoría y descripción |
| `services-section.tsx` | Server | 4 tarjetas de servicios + 4 pasos del proceso de trabajo |
| `about-section.tsx` | Server | Bio, herramientas como tags y barras de habilidad |
| `illustrations-promo.tsx` | Server | 3 miniaturas enlazadas al lightbox + CTA a la galería completa |
| `contact-section.tsx` | Client | Formulario controlado con estado de éxito y botón de reseteo |

### `components/providers/`

| Archivo | Tipo | Descripción |
|---------|------|-------------|
| `theme-provider.tsx` | Client | Wrapper mínimo de `next-themes`; permite que `layout.tsx` sea Server Component |

### `components/ui/`

Componentes de [shadcn/ui](https://ui.shadcn.com/). **No editarlos directamente.**
Para agregar o actualizar componentes usa la CLI:

```bash
npx shadcn@latest add <component-name>
```

---

## Tipos compartidos

`types/index.ts` define las interfaces TypeScript usadas en todo el proyecto:

| Interface | Usado en |
|-----------|---------|
| `NavLink` | `navigation.tsx` — links del menú |
| `Project` | `portfolio-section.tsx` — tarjetas de proyecto |
| `Service` | `services-section.tsx` — tarjetas de servicio |
| `ProcessStep` | `services-section.tsx` — pasos del proceso |
| `Skill` | `about-section.tsx` — barras de habilidad |
| `Illustration` | `ilustraciones/page.tsx` — entradas de la galería |

---

## Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| [Next.js](https://nextjs.org/) | 15 / 16 | Framework principal (App Router) |
| [React](https://react.dev/) | 19 | UI y componentes |
| [TypeScript](https://www.typescriptlang.org/) | 5.7 | Tipado estático |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Estilos utilitarios |
| [shadcn/ui](https://ui.shadcn.com/) | — | Primitivos de UI accesibles |
| [Radix UI](https://www.radix-ui.com/) | varios | Base de shadcn/ui |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4 | Gestión de tema oscuro |
| [Lucide React](https://lucide.dev/) | 0.544 | Iconos SVG |
| [React Hook Form](https://react-hook-form.com/) | 7.54 | Manejo del formulario |
| [Zod](https://zod.dev/) | 3.24 | Validación de esquemas |

---

## Sistema de colores

Definidos como variables CSS HSL en `app/globals.css` y consumidos por Tailwind:

| Variable CSS | Valor hex | Clase Tailwind | Uso |
|-------------|-----------|----------------|-----|
| `--primary` | `#1C56F6` | `text-primary` / `bg-primary` | Azul principal |
| `--secondary` | `#A5ED1B` | `text-secondary` / `bg-secondary` | Lima / acento verde |
| `--accent` | `#F53B17` | `text-accent` / `bg-accent` | Rojo de énfasis |
| `--background` | `#0D0D0D` | `bg-background` | Fondo oscuro global |

Las páginas de proyecto usan paletas propias definidas mediante `style={{ ... }}` inline para no contaminar las variables globales.

---

## Tipografía

| Fuente | Variable CSS | Clase Tailwind | Uso |
|--------|-------------|----------------|-----|
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | `--font-space-grotesk` | `font-display` | Títulos, headings, nombres |
| [Inter](https://fonts.google.com/specimen/Inter) | `--font-inter` | `font-sans` | Cuerpo de texto, labels |

Cargadas desde Google Fonts vía `next/font/google` en `app/layout.tsx` para optimización automática.

---

## Imágenes

- Almacenadas en `public/images/`
- La optimización automática de Next.js está **desactivada** (`unoptimized: true` en `next.config.mjs`) para compatibilidad con exportación estática
- Las 12 ilustraciones están en `public/images/Ilustracioness/` con el formato `Ilustracion (N).png` donde `N` va del 1 al 12

---

## Notas para desarrolladores

- **Errores de TypeScript en build** están ignorados (`ignoreBuildErrors: true`) para agilizar el flujo de trabajo
- **Componentes client vs server**: solo agregar `"use client"` cuando realmente se necesita estado o eventos del navegador
- **`components/ui/`** no debe editarse manualmente; usar la CLI de shadcn
- **Alias de ruta** `@/` apunta a la raíz del proyecto (configurado en `tsconfig.json`)
- **Dark mode forzado**: `forcedTheme="dark"` en el ThemeProvider — no existe toggle de tema
