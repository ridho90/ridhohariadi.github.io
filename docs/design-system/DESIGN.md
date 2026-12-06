# Late Service — design system for ridhohariadi.com

**Feel:** a brasserie after the last table has been served. The room is dark, the lights are warm, and the ledger is open. Calm, exact, and a little cinematic. The site is aimed at hospitality employers first and restaurant/cafe owners second, in English and Indonesian.

**Positioning (Dec 2026):** employers come first (hospitality & operations roles), clients second (restaurant/cafe websites only). This keeps the Oct 2026 audit rules: no unverified figures, titles or testimonials.

## Sources (styles.refero.design)

None of the three fits on its own. Each contributed one part of the system.

| Source | Taken | Dropped, and why |
|---|---|---|
| [Limón](https://styles.refero.design/style/f1b6a7d6-1ecb-4f1c-95b0-e03323363999), moody brasserie by candlelight | **Color**: Black Olive, Forest Ink, Lemon Zest, Warm Cream, Sage Mist. A lemon CTA only on dark backgrounds. Large edge-to-edge images. | VenusCom's wide tracking, which looks like a menu sign rather than a person's profile. 1px radius everywhere, which clashes with the pill buttons. Font Awesome, because the site uses typographic arrows only. |
| [Equals](https://styles.refero.design/style/dae7cbf2-0485-433b-8f63-eea8716ad14d), broadsheet meets spreadsheet | **Type**: a 400-weight condensed serif up to 110px, tight negative tracking, a precise grotesque for UI, a mono voice for labels. Hairline rules as "ledger lines" between rows of experience. | Orchid CTA and yellow announcement bar (color comes from Limón). Floating pastel cells, which are too playful for a recruiter. |
| [Dennis Snellenberg](https://styles.refero.design/style/28e8e762-8d8c-4e88-84ed-858f9917cb58), dark editorial canvas with giant headlines | **Components**: a giant name bleeding off the page edge, pill buttons and tags, 10px card radius, a 1px inset ring as the only elevation, one accent element per viewport. | Violet accent, single 450 weight, and 0.05em tracking on all text, which hurts body readability on phones. |

Also reviewed: Mews (hospitality software, too SaaS), Miranda (broadsheet with display type that is too wild for a recruiter), Customer.io (spruce + cream, too close to the current green), Linus Rogge (a single 14px size, too quiet for "stunning").

## Color

| Token | Hex | Role |
|---|---|---|
| `--night` | #1d0b0d | Dark canvas (hero, contact), text on light |
| `--forest` | #103b15 | Headings/links on light, deep panels |
| `--lemon` | #f7ea48 | Single accent: CTA fill, highlight |
| `--cream` | #fcf9f0 | Light canvas |
| `--sage` | #dbe2dc | Hairlines, quiet panels |
| `--ink-muted` | #4f5a50 | Secondary text on light *(added)* |
| `--night-muted` | #b9c2ba | Secondary text on dark *(added)* |
| `--night-faint` | #8f9a90 | Metadata on dark only *(added)* |

**Allowed pairs** (checked with `kontras.py`): cream/night 18.04 · lemon/night 15.21 · forest/cream 12.03 · cream/forest 12.03 · lemon/forest 10.14 · night-muted/night 10.39 · sage/forest 9.60 · ink-muted/cream 6.85 · night-faint/night 6.50 · ink-muted/sage 5.47.

**Forbidden:** lemon on cream (1.19), lemon as text on light, night-faint on light, and any new accent hue.

## Type

- **Display:** Instrument Serif 400 (+ italic for emphasis words), used in place of Equals' Serrif Condensed. Hero up to 110px, giant name up to 216px. Leading 0.95, tracking −0.02em. Never bold.
- **Body/UI:** Hanken Grotesk variable, 400 for body and 500–600 for buttons/labels. 17px body, 1.55 leading.
- **Labels:** IBM Plex Mono 400/500, 12px, uppercase, +0.08em. Used for metadata: years, places, "01 / OPERATIONS".
- Fonts are self-hosted in `assets/fonts/` as woff2, latin subset, OFL, from Fontsource. Nothing is loaded from Google.

## Shape & space

- 4px base. Section gap 72–136px (`--space-9`). Max width 76rem.
- Radius: pill 999px (buttons, tags) · 10px (cards, images) · 2px (inputs).
- Elevation: no drop shadows. On dark, a 1px inset ring (`--ring`). On light, a `--sage` hairline.

## Components

- **Pill button:** primary is a lemon fill with night text, used on dark only. Secondary is a ghost with a 1px ring. One primary per viewport.
- **Ledger row:** mono metadata on the left, serif title, grotesque description, separated by a hairline. Used for experience and services.
- **Giant name:** "Ridho Hariadi" at `--step-5`. It may bleed off the right edge (`overflow-x: clip` on the section, never `hidden`).
- **Project card:** a large 10px image, mono label, serif title, one line of text, and a link to a page that actually exists.
- **Language switch:** an `EN / ID` pill in the nav.

## Copy rules

- Facts only from the live site and the verified CV. No Head Steward title, no 90/100, no "150–300 guests", no client results, and no testimonials until real ones exist.
- One idea per headline. Use concrete operational verbs: roster, brief, order, close.
- Indonesian copy should be natural, not a literal translation.
- Respect `prefers-reduced-motion`. Text contrast must be at least 4.5:1.
