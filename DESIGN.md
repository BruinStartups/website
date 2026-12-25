---
name: Bruin Startups
description: UCLA's quarterly student-run accelerator, presented as a serious operator-run program through information density rather than hero drama.
colors:
  primary:
    orange: "#f2600c"
    orange-deep: "#c94c08"
    orange-darker: "#9e3d06"
  neutral:
    paper: "#ffffff"
    cream: "#faf6ee"
    stone: "#f2ede1"
    stone-deep: "#ebe4d4"
    ink: "#141311"
    ink-soft: "#55534c"
    ink-faint: "#6e6b60"
    line: "rgba(17, 17, 15, 0.14)"
    line-strong: "rgba(17, 17, 15, 0.38)"
    placeholder: "#ebe4d4"
typography:
  heading-lg:
    fontFamily: "var(--font-archivo), system-ui, sans-serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  heading-md:
    fontFamily: "var(--font-archivo), system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "var(--font-archivo), system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "var(--font-archivo), system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "var(--font-archivo), system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.neutral.ink}"
    textColor: "{colors.neutral.paper}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.neutral.ink}"
  button-accent:
    backgroundColor: "{colors.primary.orange-deep}"
    textColor: "{colors.neutral.paper}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-accent-hover:
    backgroundColor: "{colors.primary.orange-darker}"
  button-link:
    textColor: "{colors.neutral.ink}"
    typography: "{typography.label}"
---

# Design System: Bruin Startups

## Overview
**Creative North Star: "The Working Memo"**

Bruin Startups presents itself the way an operating memo presents a real program: facts first, in plain Archivo type, on white paper, with exactly one color reserved for the single thing that matters most on each page. The direction was pinned directly by the user — "redesign the website. be like YC's website" — not rolled or derived from a concept seed, and elaborated in their own words as "minimal, utilitarian, information-dense, black text on white/cream, bright orange accent, plain sans-serif, simple tables and lists, little to no decoration or gradients." This replaces the prior dark "Institutional Arcade" navy/gold theme in full; nothing from that system's colors, serif display face, pill buttons, or arch motif carries forward.

The system earns trust through density and plain speech, not hero drama. It refuses a serif display headline, the warm cream-as-primary-ground choice of the old theme, pill-shaped buttons, arch-framed photography, and soft same-size fact-card grids — a UCLA founder should land, read the page as a serious operator-run program, scan the facts in seconds, and be able to apply within the first minute. No image is allowed to compete with the first viewport on any page; campus photography (Royce Hall arcade, Anderson School) is retained but demoted to inline or closing-band scale, never a hero.

**Key Characteristics:**
- Pure white primary ground (`--paper`) with a warm cream secondary panel tone (`--cream`) reserved for alternating sections, never the primary ground.
- Near-black ink text (`--ink`, not pure `#000`) — one text color doing the primary-copy job, not a near-black/gray template gradient.
- One committed signal-orange accent family, deliberately split across three values by role rather than one flat hex: a bright, non-text `--orange` for small identity marks and focus states, and a darkened `--orange-deep`/`--orange-darker` pair for the one place orange carries text (the signature accent button).
- Archivo alone, at every weight and role — no display serif, no second typeface anywhere in the system.
- Zero border-radius anywhere: every corner is square, including buttons — a deliberate, total break from the previous theme's pill-button and arch-frame conventions.
- Black hairlines (`--line`, `--line-strong`) divide dense rows throughout the site; there is no bordered or shadowed card component anywhere in the codebase.

## Colors
A white-and-cream palette with near-black text and a single orange accent family, split by role to keep every use of orange legible.
### Primary
- **Orange** (`#f2600c`): the bright, non-text, non-fill signal color — the header/footer identity square, the homepage closing-band identity marker, the input focus ring, and text-selection highlight. At roughly 3.25:1 against white it fails AA for text or button fill, so it is never used as either.
- **Orange Deep** (`#c94c08`): the one accent-button fill (`Button` `accent` variant — the homepage closing "Apply now" CTA and the `/apply` form's submit button) and the Steps numerals (01/02/03); ~4.65:1 contrast, used wherever orange needs to carry text or sit under paper-colored text.
- **Orange Darker** (`#9e3d06`): hover state for the orange-deep fill.
### Neutral
- **Paper** (`#ffffff`): the primary page ground for every section outside an explicit cream/placeholder panel; also the guaranteed-light text color on dark or orange fills.
- **Cream** (`#faf6ee`): the secondary panel ground, used only for alternating sections — the homepage "Run by people" band, `/program`'s "What you get" panel, the `/apply` form panel, and `/sponsors`' "At a glance" panel. Never the page's default ground.
- **Stone** (`#f2ede1`) / **Stone Deep** (`#ebe4d4`): present in the token set but used almost nowhere in shipped components beyond `--placeholder`, which reuses the Stone Deep value as the `PlaceholderImage` fill.
- **Ink** (`#141311`): primary text color, near-black rather than pure black.
- **Ink Soft** (`#55534c`): secondary body copy (~7.7:1 on white).
- **Ink Faint** (`#6e6b60`): metadata, captions, and `dt` labels (~5.3:1 on white, ~4.9:1 on cream — corrected up from an earlier #8a8779 that failed the 4.5:1 AA floor).
- **Line** / **Line Strong**: translucent-ink hairlines (14%/38% opacity against near-black) used for every structural division and the few real borders (the `/apply` form panel edge, team photo borders, placeholder-image frames).
### Named Rules
**The One Signal, Split by Role Rule.** Orange carries exactly one job system-wide — the single most important thing on a surface — but is split into three values so that job never breaks contrast: `--orange` marks small non-text identity elements, `--orange-deep` is the only value permitted to sit under text (the signature accent button, the Steps numerals), and `--orange-darker` is its hover state only. No surface should introduce a fourth orange value or use `--orange` as a text or button-fill color.

**The Hairline, Not a Card Rule.** Every repeated-row pattern in the system — the homepage fact row, Steps, the Program "what you get" `dl`, the Sponsors "at a glance" `dl`, the Apply "after applying" `dl`, and `FeatureList` — uses a 1px `--line` divider between rows instead of a bordered or shadowed card. No bordered-card component exists anywhere in the codebase; none should be introduced.

## Typography
**Sole Font:** Archivo (`next/font/google`, variable `--font-archivo`) for every heading, body, label, and button — no display serif, no second typeface anywhere in the system. Headings carry authority through bold weight and tight tracking at size, not through a different family.
### Hierarchy
- **Heading Large** (700, 34–52px responsive, leading 1.1, tight tracking): homepage H1 only.
- **Heading Medium** (700, 24–46px depending on context, leading 1.1): `PageHeader` H1 on interior pages, major section H2s (CTA bands, "Run by people," "What you get").
- **Title** (700, 15–16px, tight tracking): fact-row and FeatureList/Steps item titles, team member names, panel sub-headings ("At a glance").
- **Body** (400, 13.5–18px, leading relaxed): paragraph copy, measure-capped (`max-w-[440px]`–`max-w-[560px]`) rather than run full-width.
- **Label** (500, 11–14.5px): nav links, footer links, form labels, `dt` metadata, captions.

## Layout
Max container width is `1280px`, centered, with `px-6 sm:px-10` gutters throughout — unchanged from the previous theme's measure. Vertical section rhythm runs `py-16`/`sm:py-20`–`py-24` for full sections and tighter `py-7`/`lg:py-9` for dense rows (the homepage fact row, Steps, `dl` rows). Breakpoints are Tailwind defaults; `sm` and `lg` are the only ones used in practice. Grids collapse to single column below `lg`; the homepage fact row is the one place a 4-column hairline-divided row replaces a card grid.

## Shapes
Zero border-radius anywhere in the system — no `rounded-*` utility appears in any component or page. Every corner is square, including buttons, a deliberate total break from the previous theme's pill-button convention. There is no secondary soft-shape language (no arches, no pills) coexisting with the square language; square is the only shape.

## Components
**Button** (`components/button.tsx`). Exactly three variants, no fourth shape: `primary` (`bg-ink text-paper`, `hover:bg-ink/85` — the default action, including header/footer "Apply" and most in-page CTAs), `accent` (`bg-orange-deep text-paper`, `hover:bg-orange-darker` — reserved for the one signature action per surface: the homepage closing CTA), and `link` (underlined ink text, `hover:text-orange-deep` + `decoration-orange-deep`, no fill). All variants are square-cornered, `cursor-pointer`, with a global `scale(0.97)` active-press transform and a 2px orange focus-visible outline.

**PageHeader.** The shared interior-page header: bold heading (32–46px) plus an optional `ink-soft` description, both measure-capped, no kicker, no eyebrow, no rule above the heading.

**FeatureList.** Hairline-divided title + body rows (`220px` label column + flexible body on `sm:`), used for list content that doesn't warrant individual cards.

**Steps.** Arabic-numeral markers (01, 02, 03 — zero-padded, `tabular-nums`, `text-orange-deep`) precede each ordered step's title and body, divided by hairlines. This is a legitimate exception to the no-decoration rule: it numbers a real, ordered program sequence, not a decorative label above unordered content.

**Form fields** (`Label`, `TextInput`, `TextArea`, `Select`). Flat `bg-paper`, `border-line-strong`, square corners, no floating labels — labels sit above the field. Focus state is a `border-orange` + orange `color-mix` box-shadow ring defined globally in `app/globals.css`, not per-component.

**Header/Footer.** Sticky, blurred-paper header (`bg-paper/95 backdrop-blur-sm`) with a small solid `bg-orange` square (14px) beside the plain-text "Bruin Startups" wordmark — no logo image or SVG asset anywhere in the shipped header or footer; the previous theme's gold/navy wordmark and icon image assets were retired entirely. Active nav state is bold ink text, not a color chip. Footer repeats the identity mark at 12px, plain `ink-soft` nav links, and inline SVG social icons (`hover:text-orange-deep`) above a hairline-ruled colophon line.

**PlaceholderImage.** Flat `--placeholder` (Stone Deep) fill with a bottom-left caption label and a `--line` border; used only where real photography is not yet on hand, per PRODUCT.md's no-fabricated-evidence principle.

## Do's and Don'ts
### Do:
- **Do** use a 1px `--line` hairline to separate repeated items (facts, steps, `dl` rows, footer nav) instead of a bordered or shadowed card.
- **Do** keep every corner square — zero border-radius, including on buttons.
- **Do** reserve `--orange` for small non-text marks only (identity squares, focus ring, selection) and route any text-bearing or button-fill use through `--orange-deep`/`--orange-darker`.
- **Do** cap body copy measure (`max-w-[440px]`–`max-w-[560px]`) rather than letting it run full container width.
- **Do** use the zero-padded numeral marker (`components/steps.tsx`) only when the content is a real ordered sequence — this is numbering, not decoration.
- **Do** keep `--cream` to alternating secondary panels; the default page ground is always `--paper`.

### Don't:
- **Don't** introduce a serif display face or any second typeface — Archivo carries every role, headings included.
- **Don't** reintroduce a pill-shaped button or an arch-framed image; both were deliberate, total removals from the previous theme.
- **Don't** place a decorative kicker or eyebrow mark above a label for visual rhythm — none exists in the shipped system.
- **Don't** build a same-size bordered card grid to stand in for an ordered or hierarchical list; use the hairline-divided row pattern (`FeatureList`, the fact row, the various `dl` tables) instead.
- **Don't** let an image compete with the first viewport on any page; photography runs at moderate inline scale or as a closing full-bleed band with a dark ink overlay, never as a hero.
- **Don't** fabricate portfolio companies, sponsor logos, or demo-day outcomes to fill a visual slot — PRODUCT.md records this as the founding cohort with no alumni yet; use `PlaceholderImage` or an honest "hasn't run one yet" statement instead.
