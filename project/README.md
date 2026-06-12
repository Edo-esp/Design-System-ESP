# ESP Renewables — Design System

> ESP Renewables is a group of passionate experts, excited to support renewable projects.
>
> •We offer consultancy from the **early tender stage, through operations to decommissioning and everything in between**.
>
> •Our **trusted network** of professionals have delivered success through reliable services and support for over 15 years in the renewable energy industry where we value integrity and long-term relationships.
>
> •**‘Strength by Knowledge’** is our motto, where we believe in the connection within our network to be able to provide the knowledge you need. We have been involved in both onshore and offshore wind farms, solar energy and hydrogen power, always keeping in mind the journey to net-zero and developing a sustainable future together.

This folder is a working brand kit for ESP Renewables. It contains the colours, typography, logos, imagery, copy guidelines, layout motifs, and ready-to-use UI/slide components needed to design anything in the ESP Renewables voice.

---

## At a glance

|  |  |
| --- | --- |
| **Brand name** | ESP Renewables (never just "ESP") |
| **Motto** | "Strength by Knowledge" |
| **Taglines** | "WE ARE HERE" (caps for statements; "We Are Here" otherwise) · "Connected by energy" |
| **Mission** | Building a trusting network of consultants in renewables, valuing integrity, long-term partnerships and quality on the journey to net-zero. |
| **Sectors** (canonical order) | (Offshore) AC & DC substations · Offshore wind · Onshore wind · Grid operations · Energy storage (BESS) · Hydrogen · Solar |
| **Primary palette** | ESP Blue `#003057` · ESP Green `#bad739` · White |
| **Type** | Exo 2 — Medium for headings, Thin/Light for body (Google Font) |
| **Tone of voice** | Brave but Intelligent · Trustworthy and Caring · Professional but informal |
| **Web** | https://www.linkedin.com/company/esp-renewables/ |

---

## Sources

This system was distilled from:

- `uploads/ESP Renewables - Brandbook.pdf` — the official June 2023 brand book (17 pages), covering brand story, logo, colour, typography, tone of voice, visual identity, merchandise, social and email signature.
- **Official logo & icon artwork** from the Marketing SharePoint (`2. Logo/OVERLAY` and `2. Logo/ICON`) — the gradient wordmark, white-on-overlay lockups, and the full square/rounded app-icon + favicon set. These are the *real* assets and live in `assets/logos/` and `assets/logos/icons/`.

Real brand assets **were** provided: the official gradient logo + icon/favicon set (`assets/logos/`), real project photography pulled from the company deck (`assets/imagery/`), the brand book PDF, and the live "We Are Here" company deck (rebuilt as the `templates/we-are-here/` template). A standalone website / Figma file was not provided, so the marketing-site UI kit is a first-principles reconstruction in the brand book's voice — flag anywhere you need pixel-perfect fidelity to a real ESP Renewables web surface and we'll iterate.

---

## Brand book rules — the canonical checklist

Every rule below comes straight from the ESP Renewables Brand Book (June 2023). Treat this as the compliance checklist for **anything brand-facing**. When a request conflicts with one of these, flag it.

**Colour**
- Use **only** ESP Blue (`#003057`), ESP Green (`#bad739`) and white. **No other colours** in brand/marketing work. (Greys + status colours exist for product UI only — never brand material.)
- Transparency is allowed.
- **Avoid ESP Green *with* transparency.** If you want a transparent green effect, achieve it via the wind-turbine photo on an ESP Blue background with the green at 20–50% — not by fading a green shape.
- **Avoid printing CMYK lime green on big surfaces** (print-production rule).

**Logo**
- Always centre the logo **from the start of the *E***, not the edge of the wing (clear-space anchor).
- On a navy/dark item, use the **green logo**. **No white logo** — ESP Renewables does not use one.
- Brand mark "feeling": Electrifying · Energetic · Powerful · Brave / Sharp / Smart / Wings.

**Typography**
- **Exo 2** only (Google font, full family). **Medium** for headings, **Thin / Light** for body.

**The shapes (visual identity)**
- **Parallelogram**: use as-is or with rounded corners; any orientation. On a **white** background it's ESP Blue *or* Green; on a **blue** background it's ESP Green. May carry **10–50% transparency**.
- **Circle overlay**: always **ESP Green**, always placed **in a corner**, on blue / white / image.
- Use these shape elements when talking about the **core values**.

**Layout**
- Keep designs **simple and clean**, one clear message. **Don't overload** the page with elements and text.

**Tone of voice** — Brave but Intelligent · Trustworthy and Caring
- Always **"ESP Renewables"**, never just **"ESP"**.
- Professional but **informal** tone.
- Always **"partnerships"**, never **"relationships"**.
- **'WE ARE HERE'**: capitals when making a statement, otherwise *'We Are Here'*.
- **Sectors** are always listed in this **canonical order**, with substations first: **(Offshore) AC & DC substations · Offshore wind · Onshore wind · Grid operations · Energy storage (BESS) · Hydrogen · Solar**. Write the energy sector as **"Solar"** (not "Solar energy").

**Channel**
- Primary social platform is **LinkedIn**; same tone of voice everywhere.
- Email signature: Name · Job description · Phone · Email · "Follow us on LinkedIn for up to date news."

> **One known tension to be aware of:** ESP's *applied* identity (the gradient logo, the green-on-blue **glow**) goes slightly beyond the flat 2023 book. The glow is kept because it's real and user-confirmed, and reads as the book's sanctioned "green-on-blue via imagery/transparency" treatment — but the canonical **shapes** (parallelogram, circle) should stay solid/clean per the rules above. See *The glow* below.

---

## Visual Foundations

### Colour

ESP Renewables runs on a **two-colour system**: a deep navy (ESP Blue, `#003057`) and a sharp lime accent (ESP Green, `#bad739`), on white. The palette is deliberately tight — the brand book explicitly forbids introducing other colours. Transparency is allowed (10–50% on the parallelogram overlay), but **never apply transparency to ESP Green directly** — instead drop the wind-turbine photo onto an ESP Blue field and let the green sit at full opacity on top.

For UI work we add a small set of derived tints/shades (`--esp-blue-100 / 600 / 800 / 900`, `--esp-green-100 / 700`) for hover states, surface elevations and dividers — these stay visually within the two-colour rule. **Status colours** (success / warning / danger) live in `colors_and_type.css` but are scoped **product-UI only** (form errors, system alerts) and must **never** appear in brand or marketing material — the brand book forbids any colour outside ESP Blue, ESP Green and white. Neutrals (greys) are likewise functional UI tokens, not brand colours.

### Typography

Exo 2 only. **Medium (500) for all headings**, often in ALL CAPS for statements; **Thin (200) or Light (300) for body**. The combination is core to the "Brave but Intelligent" feel — geometric, slightly futurist, with the wide-open italics on the "WE ARE HERE" lockup giving it speed. Tracking on uppercase eyebrows is wide (`0.18em`); on display headlines, slightly tight.

### The motif: angled parallelogram + circle

Two reusable shapes the brand book defines:

1. **Parallelogram overlay** — a slanted slab (≈ −22°), used either with sharp or rounded corners, in any orientation. It can be ESP Blue or ESP Green on white, or ESP Green on blue. Allowed transparency: 10–50%. This is the same angle that frames the "WE ARE HERE" tagline.
2. **Circle overlay** — always placed in a *corner* of a composition; ESP Green on a blue / white / image background.

Use these as compositional devices, not decoration. They're how the brand says "look here" without changing colours.

### The logo

The ESP Renewables wordmark is **bold ESP + lighter italic RENEWABLES**, with a wing-flourish sweeping off the *E*. Its defining feature: the lettering is filled with a **lime-green → deep-teal/navy gradient** (`logo-esp-blue-to-green-transparent.png` and its reverse). Use:

- **Gradient on white** — primary lockup (`logo-esp-blue-to-green-transparent.png`).
- **Green on navy / overlay** — `logo-esp-green-transparent.png` (the brandbook merchandise rule: *green logo on a navy item*). **We do not use a white logo.**
- **Solid ESP Blue** — `logo-esp-blue-solid-transparent.png` for ESP Green backgrounds or single-colour print.

The **icon** (mark only, the stylised *ESP*) ships as square and rounded tiles on blue/green/gradient backgrounds plus a favicon set in `assets/logos/icons/`. Centre the wordmark from the start of the *E*, not the wing tip.

### The glow (green light on blue)

ESP's **applied** identity — its logos, icons and Canva collateral — uses a signature effect the 2023 brand book never wrote down: a **green glow / horizontal green→navy gradient on ESP Blue**, plus the **blue↔green gradient** in the wordmark itself. Hues are sampled from the official artwork (forest-green `#3a644e` left-edge → navy `#003057`; wordmark lime `#bad739` → teal `#2f5a4e` → blue `#003057`). This is the one sanctioned departure from the flat two-colour rule, and it only ever runs *one direction*: ESP Green is the **light source**, ESP Blue is the **surface**. Tokens and utilities:

- `--glow-green-edge` — green light rising from a corner; `.esp-glow-surface` (+ `.glow-tl/tr/bl/br/seam`) applies it to a blue panel.
- `--gradient-overlay-bg` — the horizontal forest-green → navy background behind the white logo (`.esp-overlay-bg`).
- `--gradient-blue-green` / `--gradient-green-blue` — the wordmark/icon transition fill (`.esp-gradient`).
- `--glow-green-sm/md/lg` — a green halo (box-shadow) to lift a card or logo off navy (`.esp-glow-halo`).
- `--glow-green-rim` — a green edge glowing *inward* on a blue panel (`.esp-glow-rim`).

Rules: glow only on ESP Blue (never on white, never on imagery as a wash), green never tints toward another hue, keep it subtle — it's a rim light, not a spotlight. See the **Brand glow** card.

### Imagery

Wide, calm, atmospheric photography of offshore-wind environments — fog, water reflections, big skies, blue-orange contrast where workers in PPE sit on platforms. Cool palette, daylight, almost meditative. Avoid stock-renewables clichés (oversaturated solar farms at golden hour, illustrated cityscapes). When imagery is the focus, lay the parallelogram or circle overlay on top in ESP Green to anchor the brand.

### Layout & background

Designs should be **simple and clean** — the brand book's exact words: *"Don't overload the page with elements and text."* Big breathing room, generous gutters (`--gutter: clamp(20px, 4vw, 56px)`), one or two anchor shapes per composition. Backgrounds are **flat colour** (white, ESP Blue) or **full-bleed photography**. The one permitted enrichment is the **green glow on ESP Blue** (see *The glow* above) — used sparingly as a rim light. **No textures, no patterns, and no gradients other than the sanctioned blue↔green transition.**

### Animation

Minimal and confident. Standard easing is `cubic-bezier(0.2, 0.6, 0.2, 1)`; emphasised motion uses `cubic-bezier(0.16, 1, 0.3, 1)`. No bounces, no springiness. Hovers fade or shift colour over 140 ms; entries and parallax over 240–420 ms. The parallelogram motif can sweep in across an angle on first paint — that's the most "branded" motion the system has.

### States

- **Hover**: darken navy by \~12% (`--esp-blue-600`), shift green by \~6% (`--esp-green-700`); on photographic surfaces, lift opacity from 0.9 → 1.
- **Press**: drop one elevation step (`--shadow-2 → --shadow-1`), no scale change. Buttons can shrink \~1px in Y.
- **Focus**: `0 0 0 3px rgba(186,215,57,0.45)` — a soft ESP Green ring. On green elements, switch to the blue ring.
- **Disabled**: 40% opacity; no colour shift.

### Borders, radii, elevation

- **Radii** range from `2px` (chips, tags) → `8px` (buttons, inputs) → `14px` (cards) → `24px` (hero panels). Pills (`999px`) are reserved for the parallelogram-style CTAs and small status tags.
- **Borders** are 1px in `--line` (`#cdd5dd`) on light surfaces; on navy, `rgba(255,255,255,0.18)`.
- **Cards** are white surfaces with `--shadow-2` and 1px `--line-soft` border, 14px radius. No coloured left-border accents.
- **Inner shadows** are reserved for inputs (`--shadow-inset-soft`) and the parallelogram overlay's edge.
- **Transparency & blur** is used only on the parallelogram overlay (10–50%) and on small glass header strips over hero photography (`backdrop-filter: blur(12px)` over `rgba(0,48,87,0.4)`). It is *not* a general decorative tool.

---

## Content Fundamentals

ESP Renewables writes with **four concurrent moods**, all called out in the brand book:

- **Brave** — proud of who we are, confident in our network, comfortable making statements.
- **Intelligent** — we know what we talk about; we're a group of experts. Specifics, not slogans.
- **Trustworthy** — communications signal reliability. "You can rely on ESP Renewables."
- **Caring** — we listen. We talk about consultants and clients as people.

### Tone rules

- **Voice**: First-person plural ("we", "our team"), addressing the reader as "you". Not corporate-third-person, not aggressively first-person-singular.
- **Register**: Professional but informal. No jargon-padding, no marketing-speak ("synergies", "leverage"). Plain English carries the expertise.
- **Casing**:
  - Headlines and statements: **ALL CAPS** in italics for hero declarations like *'WE ARE HERE'*. Title Case for inline references like *We Are Here*.
  - Eyebrows / labels: UPPERCASE with wide tracking.
  - Body: Sentence case.
- **Punctuation**: British English — *recognise, organisation, specialised*. Single quotes for short statements `'…'`. Em-dashes — used sparingly.
- **No emoji**, ever. The brand book uses none and the tone doesn't support them. A unicode arrow (`→`) is fine for navigation; emoji are not.
- **Names**:
  - Always *ESP Renewables*, never *ESP* alone.
  - Always *partnerships*, never *relationships*.
  - The team are *consultants* / *experts* / *professionals*. Never *staff* or *employees*.

### Taglines & example phrasings (in voice)

The brand runs three short anchors — use them as signature lines, not in body copy:
- **"Strength by Knowledge"** — the motto.
- **"WE ARE HERE"** — the statement tagline (ALL CAPS in italics when making a statement; "We Are Here" inline).
- **"Connected by energy"** — relationship/network tagline; Title Case.

> Strength by Knowledge.

> WE ARE HERE — adding value to the renewable energy transition.

> Connected by energy.

> Building a trusting network of consultants with experience in the renewable energy industry.

> Always backed-up in the field, by their team members all over the world.

> We've been involved in onshore and offshore wind farms, solar energy and hydrogen power.

> Reliable, honest partnerships — with the long-term view to deliver future value.

### When in doubt

- Cut adjectives until only the specific ones survive.
- If a sentence could come from any consultancy, rewrite it.
- If a paragraph doesn't mention either *people*, *the journey to net-zero*, or *a specific technology* (wind / solar / substations / storage), it's probably filler.

---

## Iconography

ESP Renewables has an **official icon set** (in `assets/brand-icons/`), each icon supplied in **ESP Green and ESP Blue (navy)**:

**Core-value icons** — these map 1:1 to the four brand values:

| Icon | Value | File stem |
|---|---|---|
| Head + gears | Strength by (combining) Knowledge | `knowledge-` |
| Handshake | Integrity & partnership | `partnership-` |
| Gauge | Performance | `performance-` |
| Globe | Planet | `planet-` |

**Contact icons** — `office-`, `web-`, `phone-` (office building, www globe, phone), green and navy.

Use **green on navy/white**, or **navy on white/green** — same two-colour rule as everything else. Each stem has `-green.png` and `-navy.png`.

```html
<img src="assets/brand-icons/knowledge-green.png" alt="Strength by Knowledge" height="48">
```

**Other guidance**

- **No emoji.** Ever.
- **Unicode arrows** (`→ ← ↗`) are acceptable as inline navigational glyphs in body copy.
- The **wing flourish** on the ESP logo is the brand's mark — not a reusable icon. Don't isolate it.
- The official icons are **filled/solid** (core values) and **circular line** (contact) — match that weight if you ever need a glyph beyond the set.

---

## Folder index

```
README.md                 — this file
SKILL.md                  — Agent SKills front-matter wrapper for this kit
colors_and_type.css       — CSS vars: colour, type, spacing, radii, shadow, motion
preview/                  — Design-system preview cards (one per concept)
assets/
  logos/                  — Official ESP Renewables logo lockups (gradient, white, solid)
    icons/                — Official app icons (square/rounded, blue/green/gradient) + favicon
  imagery/                — Brand photography from the brand book
ui_kits/
  marketing-site/         — Public marketing-website kit (header, hero, services,
                            insights, contact, footer + JSX components)
slides/                   — 16:9 presentation templates (title, statement, services,
                            quote, image, end-card)
uploads/                  — Original source materials (brand book PDF + extracts)
```

---

## Caveats & flags

- **Fonts**: Exo 2 is loaded via Google Fonts; that matches the brand book exactly, no substitution needed.
- **Icons**: ESP's **official icon set** is in `assets/brand-icons/` (core-value + contact, green & navy). No substitution needed.
- **No live product**: the UI kit and slides are reconstructions from the brand book's principles, not from a shipped ESP Renewables app or website. If you have a Figma / staging URL / codebase, attach it and we'll re-derive.
- **Status colours** (success / warning / danger) are derived — they are not in the brand book. Override if there's an approved set.
- **Imagery library** now includes real ESP project photography (offshore wind, solar, onshore substation, operations) pulled from the deck. For new campaigns, drop more wind / solar / substation / storage photography into `assets/imagery/`.
