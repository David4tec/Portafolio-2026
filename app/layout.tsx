/**
 * @file app/layout.tsx
 *
 * Root layout — wraps every page in the application.
 *
 * Responsibilities:
 * - Loads the two Google Fonts (Space Grotesk for headings, Inter for body)
 *   and exposes them as CSS custom properties via `next/font`.
 * - Sets global `<html>` metadata (title, description, theme color).
 * - Injects `ThemeProvider` with `forcedTheme="dark"` so the site is permanently
 *   in dark mode — no light mode toggle is exposed.
 *
 * This is a Server Component. `ThemeProvider` is a Client Component defined in
 * `components/providers/theme-provider.tsx`.
 */

import React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/providers/theme-provider"

import "./globals.css"

// ---------------------------------------------------------------------------
// Fonts
// ---------------------------------------------------------------------------

/**
 * Space Grotesk — used for headings and display text.
 * Exposed as the `--font-space-grotesk` CSS variable.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

/**
 * Inter — used for body copy and UI labels.
 * Exposed as the `--font-inter` CSS variable.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

/** Page-level metadata picked up automatically by Next.js for `<head>`. */
export const metadata: Metadata = {
  title: "David Gonzalez | Graphic Designer",
  description:
    "Portafolio de David Gonzalez - Diseñador Grafico Jr. Branding, ilustraciones digitales y diseño para redes sociales.",
}

/** Controls the browser theme-color meta tag (used by mobile browsers). */
export const viewport: Viewport = {
  themeColor: "#0D0D0D",
}

// ---------------------------------------------------------------------------
// Layout component
// ---------------------------------------------------------------------------

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {/*
         * forcedTheme="dark"  — locks the theme to dark mode permanently.
         * enableSystem={false} — ignores the OS-level light/dark preference.
         */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
