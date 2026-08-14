# Foundations

## 1. Theming model

```html
<html data-theme="dark">   <!-- or data-theme="light" -->
```

- `color-scheme: dark | light` is also set on `:root`.
- There are **no** `.dark`/`.light` classes and **no** `prefers-color-scheme` media queries at the token layer — the app resolves "System default" in JS and writes `data-theme` explicitly.
- `<body>` has `background: transparent`. The page background comes from the layout shell, not the body.
- Appearance options exposed to the user: **System default / Dark mode / Light mode**.

### Recommended implementation

```js
// resolve once at boot, before first paint, to avoid a flash
const stored = localStorage.getItem('theme') ?? 'system';
const resolved = stored === 'system'
  ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  : stored;
document.documentElement.dataset.theme = resolved;
document.documentElement.style.colorScheme = resolved;
```

---

## 2. Typography

### Families

| Token | Value | Use |
|---|---|---|
| `--ds-font-family-text` | `"Arcadia Text", system-ui, sans-serif` | All UI text, body, labels, tables |
| `--ds-font-family-display` | `"Arcadia Display", system-ui, sans-serif` | Page titles, balances, big numbers |
| `--ds-font-family-monospace` | `"Roboto Mono", monospace` | Code, IDs |
| `--ds-font-family-micr` | `"MICR Encoding", monospace` | Cheque routing numbers only |

**Arcadia is Mercury's proprietary typeface and is not licensable.** Substitutes that preserve the feel (variable weight axis, slightly humanist grotesque, tight display cut):

- Best free match: **Inter** (text) + **Inter Display / Instrument Sans** (display).
- Closer to Arcadia Display's warmth: **Söhne**, **ABC Diatype**, or **Geist** if you have a licence.
- Set `font-optical-sizing: auto` and use a variable font so the 360/380/480 weights below survive.

### Weights actually used

Mercury uses a **variable weight axis** with non-standard stops. Do not round these to 400/500/600 — the difference is visible.

| Weight | Where |
|---|---|
| **360** | Icon glyphs, some inline controls, table cell containers |
| **380** | Arcadia Display only — all display/heading text |
| **400** | Default body, table cells, most labels |
| **480** | Emphasis: eyebrow labels, badges, active tabs, section subheads |

### Type scale (measured, both themes identical)

| Name | Family | Size | Line-height | Letter-spacing | Weight | Used for |
|---|---|---|---|---|---|---|
| `display-lg` | Display | 34px | 44px | -1.02px | 380 | Account page balance |
| `display-md` | Display | 28px | 36px | -0.84px | 380 | Page title ("Welcome, …"), card balance |
| `display-md-flat` | Display | 28px | 36px | normal | 380 | Page headings ("Accounts", "Transactions") |
| `display-cents` | Display | 20.44px | 36px | 0.01022px | 380 | Superscript cents next to a 28px balance |
| `display-cents-lg` | Display | 24.82px | 44px | 0.01241px | 380 | Superscript cents next to a 34px balance |
| `title-lg` | Text | 19px | 28px | -0.57px | 400 | Summary figures (Money in / Money out) |
| `title-lg-flat` | Text | 19px | 28px | normal | 400 | Card titles, section headings |
| `title-md` | Text | 17px | 28px | normal | 400 | Empty-state titles |
| `title-md-strong` | Text | 17px | 28px | normal | 480 | Banner titles |
| `body-lg` | Text | 15px | 24px | normal | 400 | **Default body text** |
| `body-lg-tight` | Text | 15px | 24px | -0.45px | 400 | Money amounts in tables |
| `body-lg-strong` | Text | 15px | 24px | normal | 480 | Emphasised body, menu item labels |
| `body-md` | Text | 14px | 20px | normal | 400 | Nav items, tabs, secondary body |
| `body-sm` | Text | 13px | 20px | 0.1px | 400 | Table headers, meta text, links |
| `body-sm-tight` | Text | 13px | 20px | -0.39px | 400 | Sidebar bookmark sublabels |
| `body-sm-strong` | Text | 13px | 20px | 0.1px | 480 | Toggle labels |
| `label` | Text | 12px | 20px | 0.2px | 400 | Badges, tags, small meta |
| `label-strong` | Text | 12px | 20px | 0.2px | 480 | Sidebar section headers ("Bookmarks") |
| `eyebrow` | Text | 12px | 24px | normal | 480 | **UPPERCASE** avatar initials, role labels |
| `eyebrow-sm` | Text | 10px | 24px | normal | 480 | **UPPERCASE** small avatar initials, role badges |
| `caption` | Text | 12px | normal | normal | 400 | Chart axis labels |
| `mono-cents` | Text | 10.95px | 24px | 0.005475px | 400 | Superscript cents next to 15px money |
| `mono-cents-lg` | Text | 13.87px | 28px | 0.006935px | 400 | Superscript cents next to 19px money |

### The money-amount pattern (signature detail)

Currency is **never** rendered as one string. Dollars and cents are separate spans at different sizes:

```html
<span class="money">
  <span class="money-dollars">$6,390</span><span class="money-cents">.80</span>
</span>
```

| Dollars | Cents | Ratio |
|---|---|---|
| 34px / 44lh / -1.02ls | 24.82px / 44lh / +0.01241ls | 0.730 |
| 28px / 36lh / -0.84ls | 20.44px / 36lh / +0.01022ls | 0.730 |
| 19px / 28lh / -0.57ls | 13.87px / 28lh / +0.006935ls | 0.730 |
| 15px / 24lh / -0.45ls | 10.95px / 24lh / +0.005475ls | 0.730 |

**Rules:** cents = `0.73 ×` the dollar size, same line-height, letter-spacing flips from negative to a tiny positive, `vertical-align: baseline` (not superscript), same colour.
Negative amounts use a **U+2212 minus sign (−)**, not a hyphen: `−$1,059.17`.

---

## 3. Spacing

Base unit **4px**. Full scale:

| Token | px | | Token | px |
|---|---|---|---|---|
| `--ds-space-25` | 2 | | `--ds-space-500` | 40 |
| `--ds-space-50` | 4 | | `--ds-space-600` | 48 |
| `--ds-space-75` | 6 | | `--ds-space-700` | 56 |
| `--ds-space-100` | 8 | | `--ds-space-800` | 64 |
| `--ds-space-150` | 12 | | `--ds-space-900` | 72 |
| `--ds-space-200` | 16 | | `--ds-space-1000` | 80 |
| `--ds-space-250` | 20 | | `--ds-space-1200` | 96 |
| `--ds-space-300` | 24 | | `--ds-space-1400` | 112 |
| `--ds-space-400` | 32 | | `--ds-space-1600` | 128 |

### Semantic spacing

| Token | Value | Applies to |
|---|---|---|
| `--ds-space-component-inset-2xs` → `3xl` | 2, 4, 6, 8, 12, 16, 20, 24 | Generic component padding |
| `--ds-space-button-inset-block-sm / lg` | 4 / 8 | Button vertical padding |
| `--ds-space-button-inset-inline-sm / lg` | 16 / 32 | Button horizontal padding |
| `--ds-space-input-inset-block-sm / md` | 4 / 8 | Input vertical padding |
| `--ds-space-input-inset-inline-sm / md` | 8 / 12 | Input horizontal padding |
| `--ds-space-option-inset-block-sm / md` | 2 / 4 | Listbox option vertical |
| `--ds-space-option-inset-inline-sm / md` | 4 / 8 | Listbox option horizontal |
| `--ds-space-listbox-inset-block / inline` | 4 / 4 | Dropdown panel padding |
| `--ds-space-surface-inset-xs → xl` | 16, 20, 24, 32, 40 | Card / panel padding |
| `--ds-space-page-inset-sm / md / lg` | 24 / 32 / 112 | Page gutters |
| `--ds-space-gap-block-*` | 2, 4, 6, 8, 12, 16, 24, 32, 40 | Vertical flex/grid gap |
| `--ds-space-gap-inline-*` | 2, 4, 6, 8, 12, 16, 24 | Horizontal flex/grid gap |

---

## 4. Border radius

| Token | Value | Used for |
|---|---|---|
| `--ds-border-radius-small` | `4px` | Icon buttons, tiny chips, inline inputs |
| `--ds-border-radius-medium` | `8px` | Inputs, selects, dropdown panels, secondary buttons, tiles |
| `--ds-border-radius-large` | `12px` | Cards, promo panels, notification tiles |
| `--ds-border-radius-round` | `100%` | Avatars, circular icon buttons |

Values found in use beyond the tokens:

| Radius | Where |
|---|---|
| `2px` | Micro indicators |
| `3px` | Card art thumbnails |
| `5px` | Table sort buttons |
| `10px` | Toggle/switch track (half of 20px height) |
| `16px` | **Pill buttons** — on a 32px-high control this is a full pill |
| `17px` / `26px` / `30px` | Pills at 34 / 40 / 60px heights (always height ÷ 2) |
| `20px` | Command composer surface (`--command-composer-surface-border-radius`) |
| `24px` | Large modal / command surfaces |
| `50%` | Avatar circles (alternative to 100%) |
| `100px` | Fully-rounded small badges |
| `8px 0 0 8px` / `0 8px 8px 0` | Split/segmented input groups |
| `8px 8px 0 0` / `0 0 8px 8px` | First / last option in a listbox |

**Rule: pills use `radius = height / 2`, not a fixed 9999px.** Round buttons at 32px → 16px, 40px → 20px…26px was measured on primary CTAs (40px tall with extra optical rounding).

---

## 5. Elevation / shadows

Mercury's dark theme uses **borders and surface-lightening** for elevation, and reserves real shadows for floating layers.

| Name | Value | Use |
|---|---|---|
| `avatar-ring` | `0 0 0 1px <surface-color>` | Overlapping avatar stack. Dark: `rgb(23,23,33)`. Light: `rgb(255,255,255)` |
| `focus-ring` | `0 0 0 1px var(--ds-border-focus-ring)` | Focused command input. Dark: `#8da4f5`. Light: `#a7b6f8` |
| `card-glow` | Dark: `rgba(180,183,200,.12) 0 0 20px 0`<br>Light: `rgba(112,115,147,.10) 0 0 20px 0` | Highlighted card |
| `card-raised` | `rgba(175,178,206,.56) 0 0 2px 0, rgba(4,4,52,.10) 0 1px 4px 0` | Promo cards, card-table rows |
| `popover` | `rgba(183,187,219,.14) 0 1px 4px 0,`<br>`rgba(175,178,206,.90) 0 0 1px 0,`<br>`rgba(14,14,45,.08) 0 8px 12px 0,`<br>`rgba(4,4,52,.02) 0 14px 20px 0` | Dropdown menus, floating command button |
| `modal` | `rgba(175,178,206,.65) 0 0 2px 0,`<br>`rgba(0,0,0,.09) 0 0 3px 0,`<br>`rgba(0,0,0,.01) 0 12px 16px 0,`<br>`rgba(0,0,0,.04) 0 22px 28px 0` | Dialogs, sheets |
| `tab-rail` | `inset 0 -1px 0 0 <border-default>` | Inactive tab underline rail |
| `tab-active` | `inset 0 -2px 0 0 <accent>` | Active tab underline. Dark `#8da4f5`, light `#5266eb` |
| `input-hover` | `--ds-box-shadow-input-hovered` = `0 1px 4px #f4f5f91a` | Input hover |

**Note:** `popover` and `modal` shadow values are **identical across both themes** — they are not theme-swapped.

---

## 6. Motion

### Durations

`--ds-motion-duration-{50,100,150,200,250,300,350,400,450,500,600,700,800,900,1000,1500,2000}` → `50ms, .1s, .15s … 2s`

### Semantic durations

| Token | Value |
|---|---|
| `appear-fast / default / slow` | `.15s / .2s / .25s` |
| `appear-emphasize-fast / default / slow` | `.3s / .4s / .5s` |
| `disappear-fast / default / slow` | `.1s / .15s / .2s` |
| `disappear-emphasize-fast / default / slow` | `.25s / .35s / .45s` |
| `fade-fast / default / slow` | `.1s / .15s / .2s` |
| `transform-fast / default / slow` | `.15s / .2s / .25s` |
| `transform-emphasize-fast / default / slow` | `.3s / .4s / .5s` |

### Easings

| Token | Curve |
|---|---|
| `--ds-motion-ease-appear` | `cubic-bezier(0, 0, .25, 1)` |
| `--ds-motion-ease-appear-emphasize` | `cubic-bezier(.15, 1.2, .25, 1)` — overshoots |
| `--ds-motion-ease-disappear` | `cubic-bezier(.35, 0, 1, 1)` |
| `--ds-motion-ease-disappear-emphasize` | `cubic-bezier(.4, 0, .6, -.2)` — undershoots |
| `--ds-motion-ease-fade` | `cubic-bezier(.35, 0, .5, 1)` |
| `--ds-motion-ease-fade-in` | `cubic-bezier(.35, 0, .5, 0)` |
| `--ds-motion-ease-fade-out` | `cubic-bezier(.35, 1, .5, 1)` |
| `--ds-motion-ease-transform` | `cubic-bezier(.35, 0, .25, 1)` |
| `--ds-motion-ease-transform-emphasize` | `cubic-bezier(.35, 1.2, .25, 1)` |

Global fallback: `--transition: all 80ms linear`. Route navigation fade: `--navigate-fade-duration: .25s`.

**Pattern:** things entering are slower and eased-out; things leaving are faster and eased-in. Emphasised motion uses the overshoot curves.

---

## 7. Layout metrics

| Token | Value | Meaning |
|---|---|---|
| `--layout-side-bar-width` | `220px` | Primary left nav |
| `--layout-legacy-side-bar-width` | `216px` | Older screens |
| `--layout-dashboard-top-bar-height` | `48px` | App header on dashboard routes |
| `--header-height` | `64px` | Header on marketing/settings shells |
| `--admin-top-bar-height` | `64px` | Settings shell header |
| `--layout-dashboard-content-width` | `968px` | Max width of main content column |
| `--layout-dashboard-callout-width` | `393px` | Right-hand callout column |
| `--layout-dashboard-horizontal-padding` | `32px` | Content gutter |
| `--layout-dashboard-full-width-horizontal-padding` | `24px` | Full-bleed gutter |
| `--layout-dashboard-top-padding` | `24px` | Space under header |
| `--layout-dashboard-padding-bottom` | `112px` | Bottom breathing room |
| `--layout-dashboard-top-bar-max-width` | `calc(100vw - 220px)` | Header sits right of sidebar |
| `--admin-horizontal-padding` | `32px` | Settings gutter |
| `--onboarding-section-width` | `480px` | Onboarding column |
| `--command-message-list-width` | `620px` | Command chat column |
| `--books-entity-panel-width` | `max(35vw, 584px)` | Side panel |
| `--split-view-left-scrollable-container-min-width` | `calc(425px + 150px + 150px)` | Split view min |
| `--transactions-detail-panel-margin` | `8px` | Detail drawer inset |
| `--admintable-cell-and-header-min-height` | `40px` | Admin table row min |
| `--scrollbar-width` | `0px` | Scrollbars are hidden/overlay |

### Z-index scale

| Token | Value |
|---|---|
| `--banner-z-index` | 4 |
| `--popup-menu-z-index` | 4 |
| `--header-bar-above-background-z-index` | 5 |
| `--onboarding-header-z-index` | 5 |
| `--full-screen-overlay-z-index` | 6 |
| `--tooltip-over-modal-z-index` | 7 |
| `--cardtable-maximum-z-index-…` | 7 |
| `--help-menu-z-index` | 8 |
| `--tooltip-over-help-menu-z-index` | 9 |

### App shell

```
┌────────────┬──────────────────────────────────────────────┐
│            │  header  48px  (search · actions · avatar)   │
│  sidebar   ├──────────────────────────────────────────────┤
│  220px     │                                              │
│  fixed     │   content, max-width 968px, gutter 32px      │
│  full-ht   │   padding-top 24px, padding-bottom 112px     │
│            │                                              │
└────────────┴──────────────────────────────────────────────┘
```

- Sidebar background is **different from** the canvas: dark `#10101a` vs canvas `#10101a` (same), light `#fbfcfd` vs canvas `#ededf3` (lighter).
- Content sits on `--ds-background-default`: dark `#171721`, light `#fff`.
- A floating **Command** launcher button sits bottom-right: 56×56, radius 20px, `popover` shadow, `--ds-background-surface-floating`, offset `28px` from bottom and right.
