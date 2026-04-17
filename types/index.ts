/**
 * @file types/index.ts
 * Shared TypeScript interfaces used across the portfolio site.
 */

import type { ComponentType } from "react"

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

/** A single link item rendered in the top navigation bar. */
export interface NavLink {
  /** Human-readable label shown to the user. */
  label: string
  /** Anchor or path the link points to (e.g. "#hero" or "/proyectos/enmarque"). */
  href: string
}

// ---------------------------------------------------------------------------
// Portfolio
// ---------------------------------------------------------------------------

/** Data for one project card in the portfolio grid. */
export interface Project {
  /** Display name of the project (uppercase). */
  title: string
  /** Short category label shown on the card badge (e.g. "Branding & Identidad Visual"). */
  category: string
  /** One-sentence summary of the project scope. */
  description: string
  /** Tailwind background-color class for the category badge (e.g. "bg-primary"). */
  color: string
  /** Tailwind text-color class for the arrow icon (e.g. "text-primary"). */
  textColor: string
  /** Internal route to the project detail page. */
  href: string
  /** Path (relative to /public) for the thumbnail image. */
  image: string
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

/** One card in the services grid. */
export interface Service {
  /** Lucide-react (or compatible) icon component rendered on the card. */
  icon: ComponentType<{ className?: string }>
  /** Service name shown as card heading. */
  title: string
  /** Short description of what the service includes. */
  description: string
  /** Tailwind text-color class for the icon (e.g. "text-primary"). */
  color: string
  /** Tailwind class applied on group-hover to tint the card border. */
  borderColor: string
}

/** One step in the "how I work" process list. */
export interface ProcessStep {
  /** Zero-padded step number string displayed in large type (e.g. "01"). */
  number: string
  /** Short action verb heading (e.g. "Escuchar"). */
  title: string
  /** One-sentence description of what happens in this step. */
  description: string
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

/** A skill with a percentage proficiency level used to render progress bars. */
export interface Skill {
  /** Skill or software name (e.g. "Adobe Photoshop"). */
  name: string
  /** Proficiency percentage from 0 to 100. */
  level: number
}

// ---------------------------------------------------------------------------
// Illustrations
// ---------------------------------------------------------------------------

/** One illustration entry in the masonry gallery. */
export interface Illustration {
  /**
   * Unique numeric identifier that also maps to the file name:
   * `Ilustracion (id).png`.
   */
  id: number
  /** Public path to the PNG image file. */
  src: string
  /** Accessible alt text describing the illustration content. */
  alt: string
  /**
   * Whether Next.js should eagerly preload this image.
   * Set `true` for the first 4 items visible above the fold.
   */
  priority: boolean
}
