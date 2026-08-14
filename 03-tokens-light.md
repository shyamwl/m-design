# Light theme — complete token reference

`<html data-theme="light">` · 598 variables · extracted from computed styles.

**Only the semantic layer changes between themes.** The primitive ramps (`--ds-{hue}-base-*`, `--ds-{hue}-magic-*`), all spacing, radii, motion, layout and z-index tokens are byte-identical to dark — see `02-tokens-dark.md` for those.

---

## Semantic — Background

| Token | Light | (dark for comparison) |
|---|---|---|
| `--ds-background-canvas` | `#ededf3` | `#10101a` |
| `--ds-background-default` | `#fff` | `#171721` |
| `--ds-background-default-hovered` | `#7073930f` | `#b4b7c814` |
| `--ds-background-default-hovered-refreshed` | `#7073930f` | `#afb2ce14` |
| `--ds-background-sidebar` | `#fbfcfd` | `#10101a` |
| `--ds-background-foyer` | `#ededf3` | `#10101a` |
| `--ds-background-guest-portal` | `#ededf3` | `#10101a` |
| `--ds-background-surface-raised` | `#fff` | `#1e1e2a` |
| `--ds-background-surface-floating` | `#fff` | `#272735` |
| `--ds-background-surface-dialog` | `#fff` | `#171721` |
| `--ds-background-surface-frosted` | `#ffffff7a` | `#b4b7c833` |
| `--ds-background-primary` | `#5266eb` | `#5266eb` |
| `--ds-background-primary-hovered` | `#465bd1` | `#465bd1` |
| `--ds-background-primary-hovered-refreshed` | `#465bd1` | `#4354c8` |
| `--ds-background-secondary` | `#7073931a` | `#b4b7c81f` |
| `--ds-background-secondary-hovered` | `#70739329` | `#b4b7c833` |
| `--ds-background-secondary-hovered-refreshed` | `#70739329` | `#afb2ce33` |
| `--ds-background-secondary-high-contrast` | `#70739329` | `#b4b7c847` |
| `--ds-background-emphasized` | `#5266eb1a` | `#8da4f533` |
| `--ds-background-emphasized-hovered` | `#5266eb29` | `#8da4f547` |
| `--ds-background-inverted` | `#1e1e2a` | `#363644` |
| `--ds-background-destructive` | `#d032751a` | `#fc92b433` |
| `--ds-background-destructive-hovered` | `#d0327529` | `#fc92b447` |
| `--ds-background-error` | `#d032751a` | `#fc92b433` |
| `--ds-background-success` | `#1885541a` | `#77c59933` |
| `--ds-background-warning` | `#c450001a` | `#fc9b6f33` |
| `--ds-background-warning-hovered` | `#c4500029` | `#fc9b6f47` |
| `--ds-background-highlight` | `#007f951a` | `#77becf33` |
| `--ds-background-modal-scrim` | `#70739338` | `#00000029` |
| `--ds-background-input` | `#fbfcfd` | `#b4b7c814` |
| `--ds-background-input-refreshed` | `#fbfcfd` | `#afb2ce14` |
| `--ds-background-input-hovered` | `#fff` | `#b4b7c81f` |
| `--ds-background-input-focused` | `#fff` | `#b4b7c81f` |
| `--ds-background-input-focused-refreshed` | `#fff` | `#afb2ce1f` |
| `--ds-background-input-disabled` | `#7073930f` | `#272735` |
| `--ds-background-input-checked` | `#5266eb` | `#5266eb` |
| `--ds-background-input-checked-hovered` | `#465bd1` | `#465bd1` |
| `--ds-background-input-checked-disabled` | `#9d9da8` | `#535461` |
| `--ds-background-badge-user-role` | `#dddde5` | `#363644` |
| `--ds-background-role-admin` | `#cce8ea` | `#183d4a` |
| `--ds-background-role-bookkeeper` | `#dddde5` | `#363644` |
| `--ds-background-role-card-only` | `#d3e3d8` | `#293d31` |
| `--ds-background-role-custom` | `#dddbf4` | `#383255` |
| `--ds-background-role-employee` | `#d3e3d8` | `#293d31` |

## Semantic — Text

| Token | Light | (dark) |
|---|---|---|
| `--ds-text-title` | `#1e1e2a` | `#fff` |
| `--ds-text-emphasized` | `#1e1e2a` | `#f4f5f9` |
| `--ds-text-default` | `#363644` | `#dddde5` |
| `--ds-text-secondary` | `#535461` | `#c3c3cc` |
| `--ds-text-tertiary` | `#70707d` | `#9d9da8` |
| `--ds-text-disabled` | `#9d9da8` | `#70707d` |
| `--ds-text-placeholder` | `#9d9da8` | `#70707d` |
| `--ds-text-link` | `#465bd1` | `#8da4f5` |
| `--ds-text-link-hovered` | `#3442a6` | `#a7b6f8` |
| `--ds-text-focused` | `#5266eb` | `#8da4f5` |
| `--ds-text-error` | `#b0175f` | `#fc92b4` |
| `--ds-text-destructive` | `#b0175f` | `#fc92b4` |
| `--ds-text-success` | `#036e43` | `#77c599` |
| `--ds-text-warning` | `#a44200` | `#fc9b6f` |
| `--ds-text-money` | `#363644` | `#f4f5f9` |
| `--ds-text-money-in` | `#036e43` | `#77c599` |
| `--ds-text-money-out` | `#b0175f` | `#fc92b4` |
| `--ds-text-money-pending-or-null` | `#70707d` | `#c3c3cc` |
| `--ds-text-on-primary` | `#fff` | `#fff` |
| `--ds-text-on-secondary` | `#363644` | `#dddde5` |
| `--ds-text-on-secondary-hovered` | `#1e1e2a` | `#fff` |
| `--ds-text-on-emphasized` | `#363644` | `#363644` |
| `--ds-text-on-emphasized-hovered` | `#363644` | `#363644` |
| `--ds-text-on-inverted` | `#fff` | `#fff` |
| `--ds-text-on-inverted-secondary` | `#dddde5` | `#dddde5` |
| `--ds-text-badge-user-role` | `#363644` | `#f4f5f9` |
| `--ds-text-role-admin` | `#183d4a` | `#f0f9fa` |
| `--ds-text-role-bookkeeper` | `#363644` | `#f4f5f9` |
| `--ds-text-role-card-only` | `#293d31` | `#f1f7f3` |
| `--ds-text-role-custom` | `#383255` | `#f5f4fd` |
| `--ds-text-role-employee` | `#293d31` | `#f1f7f3` |

## Semantic — Icon

| Token | Light | (dark) |
|---|---|---|
| `--ds-icon-default` | `#363644` | `#dddde5` |
| `--ds-icon-emphasized` | `#1e1e2a` | `#fbfcfd` |
| `--ds-icon-secondary` | `#70707d` | `#9d9da8` |
| `--ds-icon-tertiary` | `#9d9da8` | `#70707d` |
| `--ds-icon-primary` | `#5266eb` | `#8da4f5` |
| `--ds-icon-primary-hovered` | `#465bd1` | `#a7b6f8` |
| `--ds-icon-error` | `#d03275` | `#fc92b4` |
| `--ds-icon-destructive` | `#d03275` | `#fc92b4` |
| `--ds-icon-success` | `#188554` | `#77c599` |
| `--ds-icon-warning` | `#c45000` | `#fc9b6f` |
| `--ds-icon-money-in` | `#188554` | `#77c599` |
| `--ds-icon-money-out` | `#d03275` | `#fc92b4` |
| `--ds-icon-on-primary` | `#fff` | `#fff` |
| `--ds-icon-on-inverted` | `#fff` | `#fff` |
| `--ds-icon-on-inverted-error` | `#fc92b4` | `#fc92b4` |
| `--ds-icon-on-inverted-success` | `#77c599` | `#77c599` |

Note `icon-on-inverted-*` keep the **dark-theme** magic-400 values in both themes — because they sit on an inverted (dark) surface.

## Semantic — Border

| Token | Light | (dark) |
|---|---|---|
| `--ds-border-default` | `#7073931a` | `#b4b7c81f` |
| `--ds-border-emphasized` | `#70739329` | `#b4b7c833` |
| `--ds-border-emphasized-refreshed` | `#70739329` | `#afb2ce33` |
| `--ds-border-frosted` | `#ffffffa3` | `#b4b7c81f` |
| `--ds-border-avatar` | `#707393` | `#7073930f` |
| `--ds-border-error` | `#d0327538` | `#fc92b45c` |
| `--ds-border-focus-ring` | `#a7b6f8` | `#8da4f5` |
| `--ds-border-focus-ring-refreshed` | `#707393` | `#b4b7c8` |
| `--ds-border-on-inverted` | `#b4b7c833` | `#b4b7c833` |
| `--ds-border-input` | `#70739329` | `#b4b7c833` |
| `--ds-border-input-refreshed` | `#70739329` | `#afb2ce33` |
| `--ds-border-input-emphasized` | `#70739338` | `#b4b7c85c` |
| `--ds-border-input-focused` | `#7073931a` | `#b4b7c847` |
| `--ds-border-input-focused-refreshed` | `#707393` | `#b4b7c8` |
| `--ds-border-input-focused-underline` | `#5266eb` | `#8da4f5` |
| `--ds-border-input-error` | `#d0327538` | `#fc92b45c` |
| `--ds-border-input-error-underline` | `#d03275` | `#fc92b4` |
| `--ds-border-input-error-focused-refreshed` | `#d03275` | `#fc92b4` |
| `--ds-border-badge-user-role` | `#dddde5` | `#363644` |

## Semantic — Data visualization

| Token | Light | (dark) |
|---|---|---|
| `--ds-data-visualization-line-primary` | `#5266eb` | `#8da4f5` |
| `--ds-data-visualization-line-secondary` | `#535461` | `#c3c3cc` |
| `--ds-data-visualization-line-money-in` | `#0a5736` | `#77c599` |
| `--ds-data-visualization-line-money-out` | `#d03275` | `#d03275` |
| `--ds-data-visualization-line` | `#70739338` | `#b4b7c85c` |
| `--ds-data-visualization-line-marker` | `#535461` | `#c3c3cc` |
| `--ds-data-visualization-axis-line` | `#7073931a` | `#b4b7c847` |
| `--ds-data-visualization-tick-line` | `#70739329` | `#b4b7c833` |
| `--ds-data-visualization-tick-line-minor` | `#7073931a` | `#b4b7c81f` |
| `--ds-data-visualization-segment-primary` | `#5266eb` | `#5266eb` |
| `--ds-data-visualization-segment-secondary` | `#a7b6f8` | `#8da4f5` |
| `--ds-data-visualization-segment-background` | `#70739329` | `#b4b7c85c` |
| `--ds-data-visualization-area-primary-gradient-start` | `#5266eb29` | `#8da4f547` |
| `--ds-data-visualization-area-primary-gradient-stop` | `#5266eb05` | `#8da4f514` |
| `--ds-data-visualization-area-money-in-gradient-start` | `#18855429` | same |
| `--ds-data-visualization-area-money-in-gradient-stop` | `#18855405` | same |
| `--ds-data-visualization-area-money-out-gradient-start` | `#d0327529` | same |
| `--ds-data-visualization-area-money-out-gradient-stop` | `#d0327505` | same |

## Budget card colours (light)

| Colour | card | pane | tag | icon | icon-bg | icon-bg-hover |
|---|---|---|---|---|---|---|
| gray | `#fbfcfd` | `#dddde5` | `#f4f5f9` | `#707393` | `#b4b7c833` | `#b4b7c847` |
| blue | `#fafdfd` | gradient ↓ | `#f4fafb` | `#318c99` | `#5c9fac3d` | `#5c9fac61` |
| green | `#fcfdfa` | gradient ↓ | `#f9fbf4` | `#6b8d2a` | `#8eac5c3d` | `#8eac5c61` |
| pink | `#fdfafd` | gradient ↓ | `#fbf4f9` | `#c264a7` | `#e282c93d` | `#e282c961` |
| purple | `#fbfafd` | gradient ↓ | `#f7f4fb` | `#8971b8` | `#8e7ab43d` | `#8e7ab461` |
| yellow | `#fdfcfa` | gradient ↓ | `#fbf8f4` | `#a38131` | `#d59b4c3d` | `#d59b4c61` |

Icon and icon-background colours are **identical in both themes**; only card / pane / tag flip.

Pane gradients (12-stop `linear-gradient(to bottom, …)`):

- **blue** `#eaf3f5 0%, #e8f1f3 9%, #e4edef 18%, #dfe9ec 27%, #dae4e8 36%, #d5e0e4 45%, #d1dce1 54%, #cdd9df 64%, #ccd7df 73%, #d0d9e1 82%, #d6dee5 91%, #dee6eb 100%`
- **green** `#f1f5ea 0%, #eff3e8 9%, #ebefe4 18%, #e8ecdf 27%, #e4e8da 36%, #e0e4d5 45%, #dde1d1 54%, #dcdfcd 64%, #dddfcc 73%, #e1e1d0 82%, #e4e5d6 91%, #e9ebde 100%`
- **pink** `#f5eaf2 0%, #f3e8f0 9%, #efe4ec 18%, #ecdfe8 27%, #e8dae3 36%, #e4d5df 45%, #e1d1db 54%, #dfcdd7 64%, #dfccd5 73%, #e1d0d7 82%, #e5d6dd 91%, #ebdee5 100%`
- **purple** `#eeeaf5 0%, #ece8f3 9%, #e8e4ef 18%, #e4dfec 27%, #e0dae8 36%, #dcd5e4 45%, #d9d1e1 54%, #d7cddf 64%, #d8ccdf 73%, #dcd0e1 82%, #e0d6e5 91%, #e5deeb 100%`
- **yellow** `#f5f0ea 0%, #f3eee8 9%, #efeae4 18%, #ece5df 27%, #e8e1da 36%, #e4dcd5 45%, #e1d8d1 54%, #dfd4cd 64%, #dfd2cc 73%, #e1d4d0 82%, #e5dad6 91%, #ebe3de 100%`

---

## Theme-mapping cheat sheet

If you need to add a new semantic token, follow these observed rules:

| Category | Light rule | Dark rule |
|---|---|---|
| Surfaces | Solid whites, stepping *down* to `#ededf3` for canvas | Solid darks, stepping *up* from `#10101a` canvas |
| Overlay tints | `neutral-magic-600` (`#707393`) + alpha | `neutral-magic-400` (`#b4b7c8`) + alpha |
| Status tints (bg) | `{hue}-magic-600` + alpha `1a`/`29` | `{hue}-magic-400` + alpha `33`/`47` |
| Status text/icon | `{hue}-magic-600` or `700` | `{hue}-magic-400` |
| Borders | `#707393` + alpha `1a`/`29`/`38` | `#b4b7c8` + alpha `1f`/`33`/`47`/`5c` |
| Text ramp | `neutral-base` `900 → 700 → 600 → 500 → 400` (dark→light) | `neutral-base` `000 → 100 → 200 → 300 → 400 → 500` (light→dark) |
| Brand | `#5266eb` everywhere | `#5266eb` for *fills*, `#8da4f5` for *text/icon* |

The one asymmetry worth memorising: **in dark mode, brand-coloured text and icons brighten to `#8da4f5`, but brand-coloured button fills stay `#5266eb`.** Getting this backwards is the most common way to make a Mercury clone look wrong.
