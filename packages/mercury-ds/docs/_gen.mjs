// Generates one doc per component: `category` frontmatter drives the group the
// component lands in on claude.ai/design, and the body is the guidance the
// design agent reads in <Name>.prompt.md. Re-run after adding a component.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const DOCS = {
  // ── Primitives ────────────────────────────────────────────────────────────
  Button: ['Primitives', `The default control. \`size="sm"\` is the 32px pill Mercury uses almost everywhere — reach for \`lg\` only for a page-level CTA and \`md\` when the button sits in a form row beside 40px inputs.

Use \`primary\` once per view. Everything else in an action row should be \`tertiary\`, which is how the dashboard quick-actions row reads.`],

  IconButton: ['Primitives', `An icon-only control. \`square\` for toolbar actions, \`round\` for avatar-adjacent controls, \`tiny\` for the 24px header chrome. \`aria-label\` is required — there is no visible text.`],

  Icon: ['Primitives', `The 16px stroked glyph set. Icons inherit \`currentColor\`, so they take the colour of the button, nav row, or text they sit inside — never colour them directly.

Pass to \`Button.iconLeading\`, \`SidebarItem.icon\`, or as \`IconButton\` children.`],

  Money: ['Primitives', `**Use this for every currency amount — never format money by hand.** The two-span split (cents at exactly 0.73× the dollar size, baseline-aligned) is the single most recognisable thing about this design system.

Negatives render the true minus sign (U+2212). Tone defaults to \`in\`/\`out\` from the sign; pass \`tone="default"\` for a neutral balance.`],

  Badge: ['Primitives', `Small tinted labels. \`variant="status"\` (default) is the 20px pill for state; \`role\`, \`count\`, \`tag\` and \`channel\` cover the other measured shapes.

Each tone pairs a translucent background with the matching text colour, so badges stay legible on both themes.`],

  Avatar: ['Primitives', `Initials avatar. Colour is hashed deterministically from \`name\`, so a person is the same colour everywhere without storing a choice. Size 32 is the squared org glyph; the rest are circles.`],

  AvatarStack: ['Primitives', `Overlapping avatars with a ring separator drawn as a box-shadow — a border would eat into the circle. Overflow past \`max\` collapses into a +N bubble.`],

  Card: ['Primitives', `The standard 12px-radius surface. In dark mode elevation reads as the lighter surface plus its border, so \`flat\` needs no shadow — use \`raised\` for promo cards and \`highlighted\` for a focal one.`],

  Divider: ['Primitives', `A 1px rule in \`--ds-border-default\`. \`SettingsRow\` already draws its own, so don't stack them.`],

  Input: ['Primitives', `The 40px text field. Focus draws an accent underline rather than a heavy ring. Pass \`error\` to switch the border and underline to the error tokens — it replaces \`hint\`.`],

  Select: ['Primitives', `The combobox-style select — the input shell plus a 24px chevron well. Pass \`options\`, or \`children\` if you need option groups.`],

  Toggle: ['Primitives', `The 20px switch. Controlled: pass \`checked\` and \`onChange\`. On is brand indigo in both themes.`],

  Checkbox: ['Primitives', `A 16px checkbox on a 4px radius. Controlled: pass \`checked\` and \`onChange\`. Omit children for a table selection column.`],

  // ── Overlays ──────────────────────────────────────────────────────────────
  Menu: ['Overlays', `The floating surface for menus, popovers and dropdowns. It renders **in place** and owns only the surface — position it yourself or inside a popover library.

Compose from \`MenuItem\`, \`MenuLabel\` and \`MenuSeparator\`.`],

  MenuItem: ['Overlays', `A 32px row inside \`Menu\`. \`selected\` promotes the label to weight 480; \`destructive\` tones it red.`],
  MenuLabel: ['Overlays', `A 12px/480 section header inside \`Menu\` (e.g. "Appearance").`],
  MenuSeparator: ['Overlays', `A hairline rule between groups of \`MenuItem\`s.`],

  Dialog: ['Overlays', `A modal on the 24px-radius dialog surface behind the measured scrim. The scrim is \`position: absolute\`, so it fills the nearest positioned container rather than escaping to the viewport — wrap it in a \`position: relative\` element.

Footer convention: a tertiary cancel then the primary or destructive confirm.`],

  Tooltip: ['Overlays', `The inverted tooltip surface. Like \`Menu\`, it renders in place and owns only the surface.`],

  // ── Navigation ────────────────────────────────────────────────────────────
  Sidebar: ['Navigation', `The 220px fixed rail. Group rows with \`SidebarGroup\` — each group after the first draws its own section divider. Pass \`org\` to get the squared org glyph and name at the top.`],

  SidebarGroup: ['Navigation', `A divided group of nav rows. \`label\` renders the 12px/480 section header ("Bookmarks").`],

  SidebarItem: ['Navigation', `A 32px nav row. Active is the tinted pill with the label promoted to \`--ds-text-title\`. Use \`sub\` for a second-level row (Accounts › Financing) — those carry no icon.`],

  Header: ['Navigation', `The top bar: 48px on the dashboard, 64px in the settings shell, transparent over the canvas. Search sits left, actions right. Replace the left slot with \`leading\` for a page title.`],

  Tabs: ['Navigation', `A 40px tab rail. The container carries the 1px inset rule; the active tab overdraws it with a 2px accent indicator. Controlled: pass \`value\` and \`onChange\`.`],

  ProfileMenu: ['Navigation', `The account popover, including the Appearance group that drives theming. Wire \`onThemeChange\` to \`useTheme().setPref\` and it flips the whole app between themes.`],

  // ── Data ──────────────────────────────────────────────────────────────────
  DataTable: ['Data', `Mercury's table in all three measured densities. Match the density to the content: \`default\` (49px) for transaction lists, \`comfortable\` (65px) for lists of entities, \`compact\` (58px) for dense inventory grids.

Amount columns should render \`<Money>\` and set \`align: 'right'\`. Pass \`empty\` an \`<EmptyState>\` for the zero-row case.`],

  EmptyState: ['Data', `The centred empty message used inside tables and content wells. Keep \`body\` to one or two lines and give it one primary action.`],

  BalanceChart: ['Data', `The balance graph — a 1px line over a two-stop area gradient. Dependency-free: it draws its own SVG, so it works anywhere the bundle loads.

Values are in minor units (cents), matching \`Money\`. Use \`tone="money-in"\`/\`"money-out"\` for directional series.`],

  // ── Layout ────────────────────────────────────────────────────────────────
  AppShell: ['Layout', `The application frame: 220px rail, top bar, and a 968px content column with the measured 24/32/112px insets. **Every screen starts here.** Put it inside \`<ThemeProvider>\`.

Pass \`<Sidebar>\` to \`sidebar\`, \`<Header>\` to \`header\`, and \`<CommandFab>\` to \`overlay\`.`],

  SettingsShell: ['Layout', `The settings variant: the same rail with a \`‹ Settings\` back row and grouped labels, over the 64px header. Fill the content column with \`SettingsRow\`s.`],

  SettingsRow: ['Layout', `The label / value / action row that makes up every settings page, with its own full-width divider and ~24px rhythm.`],

  CommandFab: ['Layout', `The 56px command launcher pinned bottom-right, on the floating surface with a 20px radius. Pass it to \`AppShell.overlay\`.`],

  // ── Feedback ──────────────────────────────────────────────────────────────
  Banner: ['Feedback', `The inline callout. \`neutral\` sits on the card surface with a border; the tinted tones drop the border and use the matching status wash. Actions are conventionally a primary + secondary 32px pill pair.`],

  LoadingDots: ['Feedback', `Three 6px brand dots on a staggered pulse — the DS's loading indicator, centred in whatever area is waiting.`],

  // ── Theming ───────────────────────────────────────────────────────────────
  ThemeProvider: ['Theming', `**Required at the root of every tree.** \`tokens.css\` defines the semantic layer only inside \`[data-theme="dark"]\` and \`[data-theme="light"]\` blocks, so nothing is styled without a \`data-theme\` ancestor — this component stamps it (and mirrors it onto \`<html>\`).

\`defaultPref\` accepts \`system\` | \`dark\` | \`light\`. Read and change it anywhere below with \`useTheme()\`.`],
};

mkdirSync(here, { recursive: true });
let n = 0;
for (const [name, [category, body]] of Object.entries(DOCS)) {
  writeFileSync(join(here, `${name}.md`), `---\ncategory: ${category}\n---\n\n${body.trim()}\n`);
  n += 1;
}
console.log(`docs: wrote ${n} component docs`);
