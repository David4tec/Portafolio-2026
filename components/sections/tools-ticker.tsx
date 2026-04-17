/**
 * @file components/sections/tools-ticker.tsx
 *
 * Infinite horizontal ticker strip — "herramientas que manejo".
 *
 * Sits between the Hero section and the Portfolio section as a visual
 * rhythm-break. Shows the designer's tools scrolling from right to left
 * in a seamless loop, separated by colored diamond separators.
 *
 * ## How the loop works
 * The track renders `tools` twice back-to-back. The CSS `marquee` keyframe
 * (defined in tailwind.config.ts) translates the track by -50% — exactly
 * one full copy — so the end of copy 1 is identical to the start of copy 2,
 * creating a perfect seamless loop.
 *
 * ## Pause on hover
 * The track pauses (`animation-play-state: paused`) when the user hovers,
 * giving them a chance to read the labels comfortably.
 *
 * This is a Server Component (no state or browser events).
 */

/** Design tools and skills shown in the ticker. */
const tools = [
  "Photoshop",
  "Illustrator",
  "Figma",
  "InDesign",
  "After Effects",
  "Canva",
  "Branding",
  "Identidad Visual",
  "Diseño Editorial",
  "Tipografía",
  "Ilustración Digital",
  "Redes Sociales",
]

/**
 * Renders one item in the ticker: a diamond separator + label.
 * The diamond alternates colors between primary (blue) and secondary (lime)
 * to add visual rhythm without being distracting.
 */
function TickerItem({ label, index }: { label: string; index: number }) {
  const diamondColor = index % 3 === 0
    ? "text-primary"
    : index % 3 === 1
    ? "text-secondary"
    : "text-accent"

  return (
    <span className="inline-flex items-center gap-5 px-5">
      <span className={`text-xs ${diamondColor}`} aria-hidden="true">◆</span>
      <span className="text-sm font-medium tracking-wide text-muted-foreground whitespace-nowrap">
        {label}
      </span>
    </span>
  )
}

/**
 * Tools ticker — full-width strip with infinitely scrolling tool names.
 *
 * The outer `<div>` clips overflow. The inner track is twice as wide as the
 * visible area and animates via the `animate-marquee` Tailwind class.
 */
export function ToolsTicker() {
  return (
    <div
      className="w-full overflow-hidden border-y border-border bg-background py-4"
      aria-label="Herramientas que manejo"
    >
      {/* Track: two identical copies for seamless infinite loop */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {/* Copy 1 */}
        {tools.map((tool, i) => (
          <TickerItem key={`a-${tool}`} label={tool} index={i} />
        ))}
        {/* Copy 2 — must be identical to copy 1 for the seamless loop */}
        {tools.map((tool, i) => (
          <TickerItem key={`b-${tool}`} label={tool} index={i} />
        ))}
      </div>
    </div>
  )
}
