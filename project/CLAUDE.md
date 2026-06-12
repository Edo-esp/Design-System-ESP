# ESP Renewables Design System — project notes

## "WE ARE HERE" stripe motif (official house style)

The ESP tagline rule is **one continuous line**, not two separate green strokes.
Construction:
- A **white** stroke comes down diagonally from upper-left, **bends (knik) to horizontal**, then runs a short horizontal segment.
- The **knik (corner) sits directly under the apostrophe** (`'`) at the start of the tagline.
- The horizontal line runs **only until under `WE A`** and stops there — it does NOT run under the full tagline.
- The tagline `'WE ARE HERE'` is **green** (`#bad739`), italic, Exo 2, set just **above** the line (the line passes under the text start). Tagline is NOT overlapped by the line and is never on a green stroke.

Canonical SVG (viewBox `0 0 400 130`), as used in `linkedin/hse-availability.html` and
`templates/we-are-here/WeAreHere.dc.html` (title + contact slides):

```html
<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">
  <polyline points="66,32 150,100 232,100" fill="none" stroke="#ffffff"
            stroke-width="3" stroke-linejoin="miter" stroke-linecap="butt"></polyline>
  <text x="142" y="92" text-anchor="start" font-family="'Exo 2', system-ui, sans-serif"
        font-size="34" font-weight="500" font-style="italic" letter-spacing="0.04em"
        fill="#bad739">'WE ARE HERE'</text>
</svg>
```

Common mistakes to avoid (all corrected in past iterations):
- ❌ Two green diagonal strokes (skewX rules) — wrong, that is not the house style.
- ❌ Green line instead of white.
- ❌ Tagline overlapping / sitting on top of the line.
- ❌ Knik placed left of the apostrophe, with a detached horizontal stub.
- ❌ Horizontal line running under the whole tagline (should stop under `WE A`).

## Brand colors
- ESP blue (navy): `#003057`
- ESP green: `#bad739` (also seen as `#ccf421` brighter variant in some slides)
- The "Red Horizon" deck contains a red shape (`#e81e25`) in media but the actual slides do NOT use red — slides stay blue/green.

## Background photo treatment (slides + LinkedIn posts)
Photo fades into background via a navy scrim gradient + a green radial glow
(mix-blend screen, anchored bottom-left). Logo top-left in green-transparent.
Photo assets live in `assets/imagery/`; logos in `assets/logos/`.

## Project map (deck "Our Projects" slide)
Geografisch correcte Noordzee-kaart, NIET met de hand getekend. Coastline-data
komt van `johan/world.geo.json` (per-land GeoJSON), Mercator-geprojecteerd via
een script naar SVG-paths. Brondata + projectie staan in `preview/nweurope-map.json`.
NLD/BEL/DNK = echte data; GB/IRL/FRA/NOR/DEU = anker-punt-outlines (kunnen later
met echte data vervangen worden). Pins worden uit echte lon/lat geprojecteerd.

## LinkedIn post format
1080×1350 canvas, scaled to fit viewport. Add `?solo=1` to the URL for a clean
native-size PNG export. Register the post as an asset.
