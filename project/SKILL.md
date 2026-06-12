---
name: ESP Renewables Design System
description: >
  Brand kit and component library for ESP Renewables — a renewable-energy
  consultancy. Sectors, in canonical order: (Offshore) AC & DC substations, offshore
  wind, onshore wind, grid operations, energy storage (BESS), hydrogen, solar. Use whenever creating ANY ESP Renewables material: decks,
  LinkedIn/social graphics, marketing pages, documents, one-pagers. Covers the
  two-colour palette (ESP Blue + ESP Green), Exo 2 typography, the gradient logo
  + icon set, the parallelogram/circle motifs, the green-on-blue "glow", real
  project photography, tone of voice, and ready-made templates.
---

# ESP Renewables Design System

Strength by Knowledge. A renewable-energy consultancy. Tone: **Brave but Intelligent · Trustworthy and Caring**, professional but informal.

## Start here
1. **Read `README.md`** — it has the full brand foundations AND a "Brand book rules — the canonical checklist" you must follow for anything brand-facing.
2. **Link the tokens**: every file `@import`s `colors_and_type.css` (colour, type, spacing, radii, shadow, motion, glow). Don't hard-code hexes — use the CSS vars.
3. **Browse `preview/`** — one card per concept (colour scales, type, components, motifs, glow, imagery, tone). These are the living spec.

## The rules that matter most (from the brand book)
- **Only ESP Blue `#003057`, ESP Green `#bad739` and white** in brand/marketing work. No other colours. (Greys + status colours = product UI only, never brand.)
- **No white logo.** On navy, use the **green** logo (`assets/logos/logo-esp-green-transparent.png`). Primary on white = the **gradient** logo.
- **Exo 2** only — Medium for headings, Thin/Light for body. Self-hosted (variable font) + italics via CDN.
- **Parallelogram** motif: rounded or sharp, any orientation; blue or green on white, green on blue; 10–50% transparency. **Circle** motif: always green, always in a corner.
- **Avoid green-with-transparency as a flat shape** — get green-on-blue depth from imagery or the glow instead.
- **Keep it simple and clean.** One message per composition. Don't overload.
- Copy: always "ESP Renewables" (never "ESP"); "partnerships" (never "relationships"); 'WE ARE HERE' in caps for statements.
- **Sector order** (canonical, substations first): (Offshore) AC & DC substations · Offshore wind · Onshore wind · Grid operations · Energy storage (BESS) · Hydrogen · Solar. Write "Solar", not "Solar energy".
- **No emoji.** ESP has an **official icon set** in `assets/brand-icons/` (core-value + contact, green & navy) — use it.

## What's here
- **`colors_and_type.css`** — all design tokens.
- **`preview/`** — design-system cards (the spec, by group: Colors, Type, Spacing, Components, Brand).
- **`assets/logos/`** — official gradient/green/blue logos + `icons/` (app icons + favicon).
- **`assets/imagery/`** — real ESP project photos (offshore wind, solar, substation, operations).
- **`assets/brand-icons/`** — official icon set: core-value (knowledge / partnership / performance / planet) + contact (office / web / phone), each in green & navy.
- **`assets/motifs/`** — parallelogram, circle, WE-ARE-HERE SVGs.
- **`templates/we-are-here/`** — the company deck as a reusable template (6 slides; open `WeAreHere.dc.html`).
- **`ui_kits/marketing-site/`** — a marketing-website kit (reconstruction; React + `site.css`).

## Building new material
- **A deck / presentation** → start from `templates/we-are-here/` (it's a Design Component; text is directly editable).
- **A web page / app UI** → reuse `ui_kits/marketing-site/` patterns and the tokens.
- **A social/LinkedIn graphic or document** → compose with the tokens, the glow on ESP Blue, the motifs, and real photography. LinkedIn is the primary channel.
- Lean on the **glow** (green light on ESP Blue) and the **gradient logo** — that's the living, applied identity — but keep the canonical shapes clean per the brand book.

## Flags / substitutions (review if a real source exists)
- **Status colours**: derived, product-UI only.
- **Marketing-site UI kit**: reconstruction, not a real ESP web product.
