# Mercury Design System — Extracted Reference

Complete design system extracted from the live Mercury banking app (`app.mercury.com`) on **2026-08-14**, for both **dark** and **light** themes.

Everything here was read from **computed styles in the running app**, not guessed. All 598 CSS custom properties were dumped per theme, plus per-page component audits across 12 screens.

## Files

| File | What's in it |
|---|---|
| `00-README.md` | This index + how to use the system |
| `01-foundations.md` | Theming model, fonts, type scale, spacing, radii, shadows, motion, layout metrics |
| `02-tokens-dark.md` | All 598 CSS variables, dark theme, grouped |
| `03-tokens-light.md` | All 598 CSS variables, light theme, grouped |
| `04-components.md` | Measured specs for every UI component (buttons, inputs, tables, cards, nav, charts…) |
| `05-pages.md` | Layout anatomy of all 12 audited screens |
| `06-implementation-guide.md` | How to build this in React — file structure, Tailwind config, component contracts |
| `tokens.css` | Drop-in CSS: both themes as `[data-theme]` blocks |
| `tokens.json` | Same tokens as JSON (both themes) for tooling / Tailwind / Style Dictionary |
| `tailwind.config.js` | Tailwind v3 config wired to the CSS variables |
| `preview.html` | **Open this in a browser.** Live component gallery with a dark/light toggle, rendered from the real tokens |

## The 60-second version

- **Theming**: `<html data-theme="dark|light">`. Every colour is a CSS variable; nothing is hardcoded.
- **Fonts**: `Arcadia Text` (UI) and `Arcadia Display` (headings/balances). Both are Mercury-proprietary — substitute a variable grotesque. Weights used are unusual: **360, 380, 400, 480**.
- **Brand accent**: `#5266eb` (indigo). In dark mode most *text/icon* accents shift to the lighter `#8da4f5`.
- **Radii**: 4 / 8 / 12 / 16 / 26 / 100% — pill buttons (16px on a 32px control) are the signature.
- **Density**: 32px default control height, 40px inputs, 49px table rows, 15px/24px body text.
- **Sidebar**: 220px fixed. Header: 48px (dashboard) / 64px (settings). Content column: 968px max.

## Colour architecture (important)

Mercury uses a **three-layer** token system. Build your app on layer 3 only.

1. **Primitive ramps** — `--ds-{hue}-base-{000…1000}` and `--ds-{hue}-magic-{200…800}`
   Six hues: `neutral`, `purple`, `green`, `red`, `orange`, `blue`, plus `beige`.
   - `base` = desaturated UI greys/tints for surfaces.
   - `magic` = saturated brand-expressive colours for text, icons, accents.
   - `magic-*-alpha-{1..5}` = pre-baked transparency steps (5%, 12%, 20%, 28%, 36%).
   - **These are identical in both themes.** Only the semantic layer flips.
2. **Semantic tokens** — `--ds-background-*`, `--ds-text-*`, `--ds-icon-*`, `--ds-border-*`, `--ds-data-visualization-*`
   These are what actually change between dark and light.
3. **Component tokens** — `--ds-space-button-inset-*`, `--ds-space-input-inset-*`, `--budget-*`, layout vars.

**Rule for an implementing agent: never reference a `base`/`magic` primitive in component code. Always use a semantic token.** If a semantic token doesn't exist for your case, add one to both themes rather than reaching for a primitive.

## What "magic" means

`magic` colours are tuned per-theme for *legibility on that theme's surfaces*:

| Role | Light | Dark |
|---|---|---|
| Money in (text) | `#036e43` (green-magic-700) | `#77c599` (green-magic-400) |
| Money out (text) | `#b0175f` (red-magic-700) | `#fc92b4` (red-magic-400) |
| Link | `#465bd1` (purple-magic-700) | `#8da4f5` (purple-magic-400) |
| Warning | `#a44200` (orange-magic-700) | `#fc9b6f` (orange-magic-400) |

The pattern: **light mode uses the 600/700 step, dark mode uses the 400 step** of the same magic ramp. Learn this and most of the theme mapping is predictable.
