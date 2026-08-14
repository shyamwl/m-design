# Components — measured specs

Every value below was read from `getComputedStyle` on the live app. Where a value differs by theme, both are given as `dark / light`.

---

## Buttons

All buttons: `font-family: Arcadia Text`, `border: none` unless stated, `cursor: pointer`, `display: inline-flex; align-items: center`.

### Size matrix

| Variant | Height | Padding | Radius | Font |
|---|---|---|---|---|
| **Pill / default** | 32px | `4px 16px` | 16px | 15px / 400 |
| **Pill + leading icon** | 32px | `4px 16px 4px 12px` | 16px | 15px / 400 |
| **Pill + trailing icon** | 32px | `4px 12px 4px 16px` | 16px | 15px / 400 |
| **Pill, icon both sides** | 32px | `4px 12px` | 16px | 15px / 400 |
| **Large CTA** | 40px | `8px 32px` | 26px | 15px / 400 |
| **Bordered / select-like** | 40px | `7px 12px` | 8px | 15px / 400, `1px solid` |
| **Ghost small** | 38px | `7px 12px` | 8px | 15px / 400 |
| **Icon button (square)** | 32px | `4px 8px` | 8px | icon 16px, `gap: 6px` |
| **Icon button (round)** | 32px | `0` | 50% | icon 16px |
| **Icon button (tiny)** | 20–24px | `0` | 4px | icon 13.3–16px |
| **Table sort button** | 25px | `5px` | 5px | 12px |
| **Sidebar nav item** | 32px | `4px 6px 4px 2px` | 8px | 14px / 400, `gap: 8px` |
| **Notification tile** | 136px | `20px` | 12px | — |
| **Notification row** | 68px | `12px` | 0 | `gap: 8px 12px` |
| **Command FAB** | 56×56 | `0` | 20px | icon 24px |

### Colour variants

| Variant | Background | Text | Border |
|---|---|---|---|
| **Primary** | `#5266eb` (both) | `#fff` | none |
| Primary hover | `#465bd1` (both) | `#fff` | none |
| **Secondary** | `#b4b7c81f` / `#7073931a` | `#dddde5` / `#363644` | none |
| Secondary hover | `#b4b7c833` / `#70739329` | `#fff` / `#1e1e2a` | none |
| **Tertiary / ghost** | `transparent` | `#dddde5` / `#363644` | none |
| Tertiary hover | `#b4b7c814` / `#7073930f` | — | none |
| **Bordered** | `#171721` / `#fff` | `#f4f5f9` / `#1e1e2a` | `1px solid #b4b7c85c` / `#70739338` |
| **On-surface** | `#171721` / `#fff` | `#dddde5` / `#363644` | none |
| **Destructive** | `#fc92b433` / `#d032751a` | `#fc92b4` / `#b0175f` | none |
| Destructive hover | `#fc92b447` / `#d0327529` | — | none |
| **Emphasized** | `#8da4f533` / `#5266eb1a` | `#363644` (both) | none |
| **Disabled** | `#272735` / `#7073930f` | `#70707d` / `#9d9da8` | none |

Dashboard quick-actions row: first button is **Primary** (`Send`), the rest are **Tertiary** with leading icons — all 32px pills in a `gap: 8px` row.

---

## Inputs & form controls

### Text input

| Property | Value |
|---|---|
| Height | 40px |
| Padding | `7px 12px` (`--ds-space-input-inset-block-md` / `-inline-md` → 8/12) |
| Radius | 8px |
| Border | `1px solid` `#b4b7c833` / `#70739329` |
| Background | `#b4b7c814` / `#fbfcfd` |
| Text | 15px / 400, `#dddde5` / `#363644` |
| Placeholder | `#70707d` / `#9d9da8` |
| Hover | bg → `#b4b7c81f` / `#fff`; shadow `0 1px 4px #f4f5f91a` |
| Focus | border `#b4b7c847` / `#7073931a`; underline accent `#8da4f5` / `#5266eb` |
| Error | border `#fc92b45c` / `#d0327538`; underline `#fc92b4` / `#d03275` |
| Disabled | bg `#272735` / `#7073930f` |

Small variant: padding `4px 8px`.

### Combobox / select

Same as text input plus:
- Trailing chevron well: `--combobox-component-input-arrow-width: 24px`
- Width `100%`
- Split/segmented form: left segment `border-radius: 8px 0 0 8px`, right segment `0 8px 8px 0`
- Measured: `h=40, pad=7px 0 7px 12px, bg=#fbfcfd (light), border 1px rgba(112,115,147,.16)`

### Listbox / dropdown panel

| Property | Value |
|---|---|
| Background | `#272735` / `#fff` |
| Radius | 8px |
| Padding | `4px` (`--ds-space-listbox-inset-block/inline`) |
| Shadow | `popover` (see foundations) |
| Option height | 32px |
| Option padding | `0 8px` md · `0 4px` sm |
| First option | `padding: 4px 4px 0`, radius `8px 8px 0 0` |
| Last option | `padding: 0 4px 4px`, radius `0 0 8px 8px` |
| Option hover | `#b4b7c814` / `#7073930f` |
| Option label | 15px / 480 when selected, 15px / 400 otherwise |

### Menu item

`h=32, padding: 0 12px, radius 0, background transparent, color #fff / #1e1e2a`.
Variants measured with asymmetric padding for icon alignment: `0 4px 0 6px`, `0 12px 0 6px`, `0 4px 0 12px`.

### Toggle / switch

| Property | Value |
|---|---|
| Track | 20px tall, radius 10px (height ÷ 2) |
| Off | `#b4b7c833` / `#70739329` |
| On | `#5266eb` (both) |
| On, disabled | `#535461` / `#9d9da8` |
| Knob | white circle, radius 100% |

### Checkbox

Radius 4px, checked fill `#5266eb`, checkmark `#fff`, unchecked border `#b4b7c833` / `#70739329`.

### Inline editable input (security page)

`h=20, padding: 0 2px, radius 4px, bg #171721 / #fff, 13px/400`.

---

## Cards & surfaces

### Standard card

| Property | Value |
|---|---|
| Background | `#1e1e2a` / `#fff` |
| Radius | 12px |
| Border | `1px solid #b4b7c81f` / `#7073931a` |
| Padding | 20–24px (`--ds-space-surface-inset-sm/md`) |
| Shadow (dark) | none — elevation is the lighter surface + border |
| Shadow (light) | none by default |

### Raised / promo card

Adds `rgba(175,178,206,.56) 0 0 2px 0, rgba(4,4,52,.10) 0 1px 4px 0`.

### Highlighted card

Adds glow: `rgba(180,183,200,.12) 0 0 20px 0` / `rgba(112,115,147,.10) 0 0 20px 0`.

### Dialog / modal

Background `#171721` / `#fff`, radius 24px (top corners `24px 24px 0 0` for sheets), `modal` shadow, scrim `#00000029` / `#70739338`.

### Popover / floating surface

Background `#272735` / `#fff`, radius 8px, padding 4px, `popover` shadow.

### Command composer

Radius 20px, background gradient `linear-gradient(#171721, #b4b7c81f)` / `linear-gradient(#fff, #7073931a)`, focus ring `0 0 0 1px #8da4f5` / `#a7b6f8`.

---

## Navigation

### Sidebar

| Property | Value |
|---|---|
| Width | 220px, fixed, full height |
| Background | `#10101a` / `#fbfcfd` |
| Right border | `1px solid #b4b7c81f` / `#7073931a` |
| Section divider | same 1px border between groups |

**Org header** (top): 32px avatar/logo square (radius 8px, bg `#554e7b` / `#dddbf4`) + org name 14px/400.

**Nav item**

| State | Background | Text |
|---|---|---|
| Rest | transparent | `#dddde5` / `#363644` |
| Hover | `#b4b7c814` / `#7073930f` | — |
| **Active** | `#b4b7c81f` / `#7073931a` | `#fff` / `#1e1e2a` |

Geometry: height 32px, padding `4px 6px 4px 2px`, radius 8px, `gap: 8px`, icon 16px, label 14px/400. Items are inset ~8px from the sidebar edges.

**Sub-nav** (e.g. Accounts › Financing): indented ~20px, no icon, same 14px/400, active gets the same tinted pill.

**Section header** ("Bookmarks"): 12px / 480 / `0.2px` letter-spacing, `#9d9da8` / `#70707d`.

**Bookmark item**: 14px label + 13px/`-0.39px` sublabel in `#9d9da8` / `#70707d`.

### Settings sidebar

Same 220px shell but with a `‹ Settings` back row at top, and grouped labels (`Company`, `Team`, `Security & Controls`, `API`, `Personal`) styled as section headers. Active item uses the same tinted pill. This sidebar scrolls independently with an overlay scrollbar track.

### Top header

| Property | Value |
|---|---|
| Height | 48px (dashboard) / 64px (settings shell) |
| Background | transparent over canvas |
| Left | Search field — icon + "Search for anything", 15px, `#9d9da8` / `#70707d` |
| Right | `Move money` action, icon buttons (hide-balances, settings, notifications), avatar |
| Icon buttons | 20–24px hit area, radius 4px, icon `#9d9da8` / `#70707d` |
| Avatar | 28px circle, radius 100%, bg `#183d4a` / `#cce8ea`, initials 10px/480 uppercase `#f0f9fa` / `#183d4a` |

### Tabs

| Property | Value |
|---|---|
| Height | ~40px |
| Label | 14px / 400 |
| Rest colour | `#9d9da8` / `#70707d` |
| Active colour | `#dddde5` / `#363644` |
| Rail | `inset 0 -1px 0 0 #b4b7c81f` / `#7073931a` on the container |
| Active indicator | `inset 0 -2px 0 0 #8da4f5` / `#5266eb` |
| Gap | 24px between tabs |

---

## Tables

Mercury has **three** table densities. Match the right one to the context.

### A. Transactions table (49px rows)

| Element | Spec |
|---|---|
| Header cell (`th`) | h=40, padding `8px 16px` (first `8px 16px 8px 0`, last `8px 24px 8px 0`), 13px/400, `0.1px` ls, `#9d9da8` / `#70707d` |
| Checkbox column | `th`/`td` padding `0 0 0 10px` |
| Body cell (`td`) | h=49, padding `8px 16px`, 15px/400 |
| Row border | `1px solid #b4b7c81f` / `#7073931a` bottom |
| Row hover | `#b4b7c814` / `#7073930f` |
| Sort button | h=25, padding 5px, radius 5px, 12px |
| Amount cell | 15px/`-0.45px` + cents at 10.95px; green `#77c599` / `#036e43`, out `#fc92b4` / `#b0175f` |
| Party avatar | 24px circle, initials 10px/480 uppercase |
| Category chip | inline combobox, h=40 → renders as a bordered pill inside the cell |

Sorted-column indicator: a `linear-gradient` underline drawn at 58%–65% of the cell height in `#77c599` / `#036e43` (money-in) or `#f4f5f9` / `#1e1e2a` (neutral).

### B. Accounts table (65px rows)

`th` h=37, padding `8px 40px 8px 0`; `td` h=65, padding `8px 40px 8px 0`. Wider column gutters, used for list-of-entities views. First cell carries a 32px circular account glyph.

### C. Cards table (58px rows, compact header)

`th` h=33, padding `6px 8px`, **12px** font. `td` h=58, padding `0 8px`, **14px** font. Borders drop to `0.5px solid #b4b7c81f` / `#7073931a`. Card art thumbnail radius 3px.

### Table empty / loading state

Skeleton rows are the real table with content replaced by rounded grey bars at `#b4b7c814` / `#7073930f`, with a `linear-gradient(transparent 0%, #171721 100%)` / `(transparent, #fff)` fade mask over the lower rows and a centred message on top (17px/400 title + 15px/400 body in `#c3c3cc` / `#535461`).

---

## Badges, chips, tags

| Type | Height | Padding | Radius | Font | Colours |
|---|---|---|---|---|---|
| **Status pill** | ~20px | `2px 8px` | 100px | 12px / 400 / `0.2px` | tint bg + magic text |
| **Role badge** | ~20px | `2px 8px` | 4px | 10px / 480 uppercase | see role tokens |
| **Count badge** | 24px | `0` | 100px | 13px | `#b4b7c81f` / `#7073931a` |
| **Beta / New tag** | ~18px | `2px 6px` | 4px | 12px / 400 | `#b4b7c81f` bg |
| **Channel chip** (Email/Push) | ~20px | `2px 6px` | 4px | 12px / 400 | `#77c59933` bg + `#77c599` text / `#1885541a` + `#036e43` |

Status tint pairs:

| Status | Dark bg / text | Light bg / text |
|---|---|---|
| Success | `#77c59933` / `#77c599` | `#1885541a` / `#036e43` |
| Error | `#fc92b433` / `#fc92b4` | `#d032751a` / `#b0175f` |
| Warning | `#fc9b6f33` / `#fc9b6f` | `#c450001a` / `#a44200` |
| Info / highlight | `#77becf33` / `#77becf` | `#007f951a` / `#00697b` |
| Neutral | `#b4b7c81f` / `#dddde5` | `#7073931a` / `#363644` |
| Brand | `#8da4f533` / `#8da4f5` | `#5266eb1a` / `#465bd1` |

---

## Avatars

| Size | Radius | Font | Use |
|---|---|---|---|
| 20px | 100% | 10px / 480 uppercase | Table party |
| 24px | 100% | 10px / 480 uppercase | Table party, compact |
| 28px | 100% | 10px / 480 uppercase | Header |
| 32px | 8px (square) | 12px / 480 uppercase | Org logo |
| 40px | 100% | 12px / 480 uppercase | Profile page |

- Background is a deterministic hash into the base ramps — observed: `#183d4a` (blue-700), `#554e7b` (purple-600), `#293d31` (green-700), `#363644` (neutral-700). Light mode uses the matching `-200` step (`#cce8ea`, `#dddbf4`, `#d3e3d8`, `#dddde5`).
- Text colour is the matching `-100` tint in dark (`#f0f9fa`), the `-700` in light (`#183d4a`).
- Overlapping stacks use `box-shadow: 0 0 0 1px <surface>` as the separating ring, not a border.

---

## Charts (balance graph)

| Element | Dark | Light |
|---|---|---|
| Line | `#8da4f5`, `stroke-width: 1px` | `#5266eb` |
| Area fill top | `#8da4f547` | `#5266eb29` |
| Area fill bottom | `#8da4f514` | `#5266eb05` |
| Axis line | `#b4b7c847` | `#7073931a` |
| Tick line | `#b4b7c833` | `#70739329` |
| Tick line minor | `#b4b7c81f` | `#7073931a` |
| Axis label text | 12px, `#9d9da8` | 12px, `#70707d` |
| Hover marker | `#c3c3cc` | `#535461` |
| Money-in line | `#77c599` | `#0a5736` |
| Money-out line | `#d03275` | `#d03275` |

The area gradient is a real SVG `linearGradient` with the two stops above, top → bottom, and the line is drawn on top with no marker dots at rest.

Segment/bar charts: primary `#5266eb`, secondary `#8da4f5` / `#a7b6f8`, track `#b4b7c85c` / `#70739329`.

---

## Banners & callouts

**Inline banner** (e.g. "SMS receipt matching"): radius 12px, border `1px solid #b4b7c81f` / `#7073931a`, padding 20–24px, title 17px/480, body 15px/400 secondary, actions are a Primary + Secondary 32px pill pair with `gap: 8px`.

**Promo card with art**: two-column, text left, illustration right inside a `12px` radius well at `#b4b7c828` / `#7073930f`. Dismiss `×` is a 20px tertiary icon button top-right.

**Notification tile** (Important Updates): 136px tall, radius 12px, padding 20px, bg `#b4b7c81f` / `#7073931a`, title 15px/400, body 13px/400 secondary, footer row of `Edit ›` button + channel chips.

---

## Misc

- **Focus ring**: `box-shadow: 0 0 0 1px var(--ds-border-focus-ring)` — a 1px ring, not the browser default outline. On the command composer it's the full-surface variant.
- **Scrollbars**: `--scrollbar-width: 0px` — overlay scrollbars, no gutter reserved.
- **Overflow fade**: `--ds-gradient-overflow-fade-mask: linear-gradient(to left, transparent 0%, black 48px, black 100%)` applied as a `mask-image` on horizontally scrolling rows.
- **Loading indicator**: three 6px dots in `#5266eb` / `#8da4f5`, staggered opacity pulse, centred in the content area.
- **Divider**: `1px solid var(--ds-border-default)`; settings pages use a full-width divider between each field row with `~24px` vertical padding per row.
