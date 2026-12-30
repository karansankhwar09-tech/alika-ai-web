# ALIKA AI — Design System ("Midnight to Dawn")

## Direction & Craft
Linear / Raycast / Vercel-grade dark-tech craft for a `Persuade` landing surface. Quiet tactile depth built from a 4-step obsidian luminance ladder, top-lit specular hairline edges, fine architectural hero grid, a restrained ice-cyan → faint dawn-amber horizon sheen along the top edge, and one disciplined interactive accent.

## 4-Step Obsidian Surface Luminance Ladder
- `color-scheme: dark` on `:root`
- **Base Canvas (`--bg-canvas`):** `#090d16` (never flat `#000000`)
- **Alternating Section Band (`--bg-band`):** `#0f1522`
- **Interactive Card Surface (`--bg-card`):** `#141c2d`
- **Card Hover / Floating Modal (`--bg-hover`):** `#1b253a`
- **Card Specular Rim:** `border: 1px solid rgba(255, 255, 255, 0.08)` + `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 12px 32px rgba(0, 0, 0, 0.34)`
- **Section Dividers:** Ultra-thin `1px` center-fading horizontal hairline (`linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)`)

## Text & Accent Tokens
- **Primary Ink:** `#f8fafc` (`>16:1` on canvas)
- **Secondary Ink:** `#a9b4c9` (`>8:1` on canvas)
- **Muted Ink Floor:** `#94a3b8` (`≥4.5:1` on dark; never `#64748b` on dark)
- **Primary Action:** `#22d3ee` surface with `#040812` ink (`>11:1`), subtle top sheen + hover lift
- **Dawn Horizon Accent:** Restrained top edge sheen blending `rgba(34, 211, 238, 0.16)` into `rgba(245, 158, 11, 0.10)`

## Typography
- **UI & Display:** `Instrument Sans` — H1 `clamp(2.7rem, 5.4vw, 4.4rem)`, tracking `-0.035em`, line-height `1.05`, solid `#f8fafc`.
- **Code / Hashes / Hotkeys Only:** `JetBrains Mono`
- **Floor:** UI labels minimum `12px`; body prose minimum `14px`.

## Atmosphere & Interaction
- **Hero & Install Console Grid:** Fine CSS grid (`rgba(255,255,255,0.035)`, `48px`) masked softly to transparent at edges.
- **Spotlight (`overdrive`):** Single delegated `pointermove` listener tracking `--mx`/`--my` on desktop cards (disabled on touch, `calm-mode`, and `prefers-reduced-motion`).
- **Scroll Choreography (`animate`):** `IntersectionObserver` reveal (`cubic-bezier(0.16, 1, 0.3, 1)`, `18px` lift + opacity, `60ms` sibling stagger), visible by default without JS and honoring `prefers-reduced-motion` + `calm-mode`.
- **Tactile Press (`delight`):** `scale(0.98)` active press on interactive controls + crisp `1px` rim framing on all screenshots/media.
