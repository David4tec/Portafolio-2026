/**
 * @file components/providers/theme-provider.tsx
 *
 * Thin wrapper around `next-themes` ThemeProvider.
 *
 * Exists as a separate Client Component so that the root `app/layout.tsx`
 * can remain a Server Component while still injecting the theme context.
 *
 * Usage in layout.tsx:
 * ```tsx
 * <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
 *   {children}
 * </ThemeProvider>
 * ```
 *
 * `forcedTheme="dark"` locks the site to dark mode permanently — no toggle is
 * exposed to the user.
 */

"use client"

import * as React from "react"
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from "next-themes"

/**
 * Wraps `NextThemesProvider` and forwards all props.
 * Accepts the same props as `next-themes` ThemeProvider.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
