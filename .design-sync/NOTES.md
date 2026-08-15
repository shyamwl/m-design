# design-sync notes — Mercury DS (m-design)

## What this repo is

A **spec** design system, not a code library: `tokens.css` / `tokens.json` /
`tailwind.config.js` plus measured component specs (`04-components.md`) and a
React implementation guide (`06-implementation-guide.md`), all extracted from
the live Mercury app. There was no buildable package here originally.

`packages/mercury-ds/` was created by the first sync (2026-08-14) to give the
converter something real to bundle. It implements `04`'s measured values and
`06`'s contracts. **The repo-root files remain the source of truth** — the
package's build copies `tokens.css`/`tokens.json` from the repo root into
`dist/` on every run, so tokens never drift.

## Gotchas this sync hit (don't rediscover these)

- **`extraFonts` keeps ONLY `@font-face` rules.** design-sync parses that CSS,
  extracts the font-face rules, rewrites their `url()`s and discards everything
  else. Custom-property declarations placed there vanish silently. The
  `--ds-font-family-*` overrides therefore live in `src/styles/base.css`, which
  ships verbatim as `_ds_bundle.css` (imported LAST in the `styles.css`
  closure). Symptom when this regresses: computed `--ds-font-family-text`
  resolves to `"Arcadia Text"` and `document.fonts` shows `unloaded`.
- **`tokensGlob` requires `tokensPkg`** and resolves inside
  `node_modules/<tokensPkg>`, not the package dir. Hence
  `packages/mercury-ds/node_modules/mercury-ds -> ..` (a self-symlink) plus
  `tokensPkg: "mercury-ds"`. **The symlink is gitignored — recreate it on a
  fresh clone** or `tokens/` comes out empty and no `--ds-*` is defined.
- **`tokensGlob` must match only `.css`.** Every file it copies is `@import`ed
  into `styles.css` verbatim; a matched `.json` would produce an invalid
  import. That's why `tokens.json` is not shipped (it's tooling convenience —
  `tokens.css` is the real contract).
- **Nothing renders without `data-theme`.** `tokens.css` defines the semantic
  layer only inside `[data-theme="dark"]` / `[data-theme="light"]`. Previews
  work because `cfg.provider` wraps them in `ThemeProvider`, which stamps
  `data-theme` on its own wrapper div (not just `<html>`) — keep that wrapper.

## Findings about the extracted tokens (upstream, worth fixing at source)

- **`--ds-text-on-emphasized` is illegible on dark.** It is `#363644` in both
  themes (`04-components.md` §Colour variants records it that way), but the
  dark `--ds-background-emphasized` is `#8da4f533` — a translucent light-blue
  over the dark canvas. Dark grey on it is effectively invisible. `Button`'s
  `emphasized` variant carries a dark-only override to `--ds-text-focused`;
  the light pairing is untouched. Any other component using that pair will hit
  the same problem.

## Fonts

Arcadia Text / Arcadia Display are Mercury-proprietary and cannot ship. The
user chose **Hanken Grotesk** (SIL OFL 1.1) over Inter — a variable grotesque
whose 100..900 axis renders the unusual 360/380/400/480 weights exactly.
General Sans was considered and rejected: Fontshare serves it as *static*
per-weight instances, which would snap those weights to 400.
**Roboto Mono** (SIL OFL) backs `--ds-font-family-monospace` for real.
`--ds-font-family-micr` (MICR cheque-encoding face) is mapped to the monospace
stack — proprietary, and nothing outside a printed cheque uses it.

## Known render warns (expected — not new)

- `[FONT_MISSING] "Arcadia Text", "Arcadia Display", "MICR Encoding"` — these
  families are *named* in `tokens.css`'s own declarations, so the scraper sees
  them, but `base.css` overrides every `--ds-font-family-*` to a shipped face.
  Verified in a real render: computed family is Hanken Grotesk, status
  `loaded`. Substitution is user-approved.

## Preview-authoring house style (folded from the 5 fan-out batches)

All 35 previews follow these, learned the hard way in wave 1 — keep them when
authoring or editing any preview:

- **Every preview root needs its own padding.** The card template pads
  `.ds-cell`, but the `ThemeProvider` `.mds-root` inside it has none, so content
  sits flush on the canvas edge. Shadows (popover, raised) become invisible and
  the downscaled contact sheet reads it as a clipped first character even when
  the raw capture is fine. **All 5 batches hit this independently.** House
  style: wrap each story in
  `{ padding: 24, background: 'var(--ds-background-canvas)' }`.
  A global fix would be padding on the card template's mount div — that lives
  in design-sync's `lib/emit.mjs`, which must not be forked, so per-preview
  padding is the correct answer.
- **Bound anything that sizes to its parent.** `Sidebar` is `height: 100%` and
  collapses without a bounded wrapper (`{ height: 420, display: 'flex' }`).
  Shells need `{ height: 520, overflow: 'hidden' }`.
- **`position: relative` does NOT contain `CommandFab`** (it is `position:
  fixed`). `transform: translateZ(0)` on the wrapper does — that creates a
  containing block for fixed descendants.
- **Floating surfaces need a width host.** `.mds-menu` has `min-width: 205px`
  and no max, so a bare `<Menu>` stretches the full card width and stops
  reading as a popover. Wrap in `{ width: 240–292, padding: 20 }`.
- **`Dialog`** renders inside `{ position: 'relative', minHeight: 380,
  overflow: 'hidden' }` — 320 is too tight for the form variant.
- **Never hardcode a hex in a preview.** Use `var(--ds-*)`, or the card breaks
  in the other theme.
- Controlled components (`Toggle`, `Checkbox`, `Tabs`, `ProfileMenu`) take
  literal props — previews render once, so show states as separate exports.
- **`ThemeProvider` demos** need `storageKey={null}` AND `syncDocument={false}`,
  or nested theme cards fight over the `<html>` attribute.

## More findings about the DS / source tokens

- **`--ds-text-on-emphasized` is illegible on dark** (see above) — the one that
  needed a real code fix.
- **`.mds-sidebar-item` / `.mds-menu__item` were a hard 32px.** Correct for a
  single-line row, but bookmark rows (14px label + 13px sublabel) and the
  ProfileMenu identity row (name over email) clipped, and an `active` pill cut
  through the middle of the text. Changed to `min-height: 32px` — single-line
  rows still measure exactly 32px, two-line rows grow. (Fixed 2026-08-14.)
- **`AvatarStack` overlap was a fixed `-8px`**, which swallowed the second
  initial at sizes 20/24 ("Marcus Bell" read as `ME`). Now proportional:
  the component sets `--mds-stack-overlap` to `-size/4`. (Fixed 2026-08-14.)
- **`Avatar`'s `paletteFor()` hash is not uniformly distributed** — a natural
  set of 8 names hashed 6 into `green`. Not a bug (it is deterministic and
  stable, which is the point), but pick names deliberately when a preview needs
  to show all four palette slots.
- **`IconButton`'s `shape` axis is invisible at rest** — `.mds-icon-btn` is
  `background: transparent` until hover, so square/round/tiny all render as a
  bare glyph. Its preview passes a hovered background inline to show the
  footprints. Not a defect; just counter-intuitive when reviewing the card.
- **`Toggle` has no `aria-label` prop** — label it with children, or wrap it.

## Re-sync risks (read this first on the next sync)

- **The self-symlink is gitignored.** `packages/mercury-ds/node_modules/mercury-ds -> ..`
  must be recreated on a fresh clone (`ln -sfn .. packages/mercury-ds/node_modules/mercury-ds`)
  or `tokensGlob` silently resolves nothing and `tokens/` ships empty — which
  means NO `--ds-*` is defined and every design renders unstyled. This is the
  highest-consequence, lowest-visibility failure in this setup.
- **Fonts are fetched from Google Fonts at author time, not at build time.**
  The woff2 files are committed under `packages/mercury-ds/assets/fonts/`. If
  they are ever deleted, re-download Hanken Grotesk (variable, wght 100..900)
  and Roboto Mono (variable, wght 100..700) — the *variable* files, not static
  instances; static weights would break the 360/380/480 axis.
- **`LoadingDots` is animation-dependent.** A capture lands on an arbitrary
  frame of the staggered opacity pulse. It has captured well every time so far,
  but an unlucky frame could show all three dots at 0.25 opacity and read as a
  regression. Re-look before believing it broke.
- **Not statically verifiable, deliberately absent from previews:** all hover
  states; `Input`/`Select` **focus** (the accent underline is Mercury's most
  distinctive input treatment and is NOT covered by any card); the native
  `Select` listbox panel (option height / hover / selected weight). Verifying
  those needs a pre-capture focus/open decorator.
- **The shells clip at the 520px fold on purpose** (the cut lands on a divider).
  Not a layout bug — don't "fix" it.
- **`AppShell` / `SettingsShell` carry an explicit `viewport` override**, and
  viewport is part of the grade key — changing it clears those two grades and
  forces a recapture.
- Build assumed: node v22.15.0, npm, esbuild 0.24, TypeScript 5.6, playwright
  chromium (installed to `~/.cache/ms-playwright` during this sync).

## Sync 1 outcome (2026-08-14)

35 components, 131 preview cells, all graded `good`; render check 35/35 clean
(0 bad / 0 thin / 0 variants-identical); `package-validate.mjs` exit 0; driver
verdict `ok: true` with empty `pendingGrade`, `canary` and `learningsUnmerged`.
Uploaded 224 files to project `bfb48ac4-0c88-4bc4-934a-7099c3247575` (M-design).

Not done, deliberately (user asked to wrap up): the `.review.html` human-review
pass. Serve it with
`node .ds-sync/storybook/http-serve.mjs ./ds-bundle` and open `/.review.html`.

**This repo is not a git repo.** The durable set that should be committed once
`git init` runs: `.design-sync/{config.json,NOTES.md,conventions.md,previews/}`,
`packages/mercury-ds/**` (minus `dist/`, `node_modules/`), `.gitignore`.
