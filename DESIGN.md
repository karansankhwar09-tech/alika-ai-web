# ALIKA AI — Design System ("Midnight to Dawn")

## Direction & Restraint
Handcrafted dark-tech precision (Linear / Vercel discipline) for a `Persuade` landing surface. Quiet obsidian surfaces, crisp 1px hairline borders, neutral elevation shadows, and **one** disciplined ice-cyan accent. Zero decorative neon glows, zero radial halos, zero gradient headings, zero purple/indigo heading accents, zero nested card stacks, and zero blinking dots.

## Color Tokens
- **Canvas (Base):** `#050914` (`--ink`)
- **Surface (Alternate Section):** `#080e1d`
- **Surface (Elevated Card):** `#0b1223`
- **Hairline Border:** `rgba(196, 210, 255, 0.12)` (`--line`)
- **Primary Text:** `#f8fafc` / `#f4f6fb` (`--pearl`, >16:1 on canvas)
- **Secondary Text:** `#a9b4c9` (`--mist`, >8:1 on canvas)
- **Muted Text (Floor):** `#94a3b8` (`slate-400`, ≥4.5:1 on dark surfaces; never `#64748b` on dark)
- **Accent (Single):** `#a8dcff` (`--ice`) for focus rings, links, and active state borders; `#00f0ff` / `#22d3ee` primary buttons MUST carry dark ink `#040812` (≥10:1 contrast).
- **Amber Badges:** When `bg-amber-400` is used, pair with `#0f172a` dark text (≥10:1 contrast).

## Typography
- **UI & Display:** `Instrument Sans` (loaded via Google Fonts) with tight display tracking (`-0.035em` H1, `-0.025em` H2), balanced headings (`text-wrap: balance`), and crisp solid `#f8fafc`.
- **Code / Hashes / Hotkeys Only:** `JetBrains Mono` (strictly inside `<code>`, SHA-256 digests, and hotkey badges — never as decorative tech costume).
- **Floor:** Functional UI text minimum `12px` (`0.75rem`); body prose minimum `14px` (`0.875rem`).

## Depth, Shape & Motion
- **Depth:** Flat surfaces separated by `1px solid var(--line)` and subtle vertical offset shadows where needed; zero-offset colored halos are banned.
- **Radius:** `12px` controls/buttons, `18px` cards/panels, full circle only for the ALIKA persona stage and logo mark.
- **Motion:** Purposeful exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`); no bounce easing, no decorative `animate-pulse`/`animate-ping` on static indicators, no infinite marquee lines.
- **Focus & Selection:** Visible `2px solid var(--ice)` focus outline with `3px` offset; themed dark-cyan text selection.
