# Implementation guide — building this in React

Written for an AI coding agent. Follow it literally.

---

## 0. Non-negotiables

1. **Never hardcode a colour.** Every colour comes from a `--ds-*` semantic token.
2. **Never use a primitive ramp (`--ds-neutral-base-700`) in component code.** If no semantic token fits, add one to *both* theme blocks in `tokens.css`.
3. **Theme = `<html data-theme="dark|light">`.** Do not use Tailwind's `dark:` variant — the variables already flip, so `bg-bg-default` is correct in both themes with no variant.
4. **Weights are 360 / 380 / 400 / 480.** Not 500/600/700.
5. **Pills use `radius = height / 2`**, not `rounded-full` on non-pill shapes.
6. Money is always **two spans** (dollars + cents at 0.73×). Negative uses `−` (U+2212).

---

## 1. Setup

```bash
npm create vite@latest app -- --template react-ts
cd app && npm i -D tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p
```

Copy `tokens.css` and `tailwind.config.js` from this folder into the project root, then:

```css
/* src/index.css */
@import './tokens.css';
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body { height: 100%; }
body {
  margin: 0;
  background: var(--ds-background-canvas);
  color: var(--ds-text-default);
  font-family: var(--ds-font-family-text);
  font-size: 15px;
  line-height: 24px;
  -webkit-font-smoothing: antialiased;
}
*, *::before, *::after { box-sizing: border-box; }
:focus-visible { outline: none; box-shadow: 0 0 0 1px var(--ds-border-focus-ring); }
```

### Fonts

Arcadia is proprietary. Use Inter as the stand-in and keep the variable axis so 360/380/480 render correctly:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
:root {
  --ds-font-family-text: 'Inter', system-ui, sans-serif;
  --ds-font-family-display: 'Inter', system-ui, sans-serif;
}
```
Add `font-variation-settings` if your build strips numeric weights.

---

## 2. Theme provider

```tsx
// src/theme.tsx
import { createContext, useContext, useEffect, useState } from 'react';

type Pref = 'system' | 'dark' | 'light';
const Ctx = createContext<{ pref: Pref; setPref: (p: Pref) => void; resolved: 'dark' | 'light' }>(null!);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [pref, setPref] = useState<Pref>(() => (localStorage.getItem('theme') as Pref) ?? 'system');
  const [resolved, setResolved] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const r = pref === 'system' ? (mq.matches ? 'dark' : 'light') : pref;
      document.documentElement.dataset.theme = r;
      document.documentElement.style.colorScheme = r;
      setResolved(r);
    };
    apply();
    localStorage.setItem('theme', pref);
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [pref]);

  return <Ctx.Provider value={{ pref, setPref, resolved }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);
```

Add this **blocking** script in `index.html` `<head>` to prevent a flash:

```html
<script>
  (function () {
    var p = localStorage.getItem('theme') || 'system';
    var r = p === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : p;
    document.documentElement.dataset.theme = r;
    document.documentElement.style.colorScheme = r;
  })();
</script>
```

---

## 3. File structure

```
src/
  index.css              @import tokens.css + tailwind
  theme.tsx              ThemeProvider / useTheme
  components/
    primitives/
      Button.tsx         variant + size
      IconButton.tsx
      Input.tsx
      Select.tsx
      Toggle.tsx
      Checkbox.tsx
      Badge.tsx          status chips
      Avatar.tsx
      Money.tsx          dollars/cents split  ← build this early
      Card.tsx
      Divider.tsx
    overlays/
      Menu.tsx           popover surface + items
      Dialog.tsx
      Tooltip.tsx
    nav/
      Sidebar.tsx
      SidebarItem.tsx
      Header.tsx
      Tabs.tsx
      ProfileMenu.tsx    includes the Appearance submenu
    data/
      DataTable.tsx      density: 'compact' | 'default' | 'comfortable'
      EmptyState.tsx
      BalanceChart.tsx
  layouts/
    AppShell.tsx         sidebar + header + content
    SettingsShell.tsx    settings sidebar variant
    SettingsRow.tsx      the label/value/action row
  pages/
    Dashboard.tsx  Tasks.tsx  Command.tsx  Accounts.tsx
    Transactions.tsx  Cards.tsx  Payments.tsx  Invoicing.tsx
    Reimbursements.tsx  Profile.tsx  Notifications.tsx  Security.tsx
```

---

## 4. Component contracts

### Money — build this first

```tsx
type MoneySize = 'lg' | 'md' | 'title' | 'body';
type MoneyTone = 'default' | 'in' | 'out' | 'pending';

const SIZES = {
  lg:    { d: 'text-[34px] leading-[44px] tracking-[-1.02px] font-display', c: 'text-[24.82px] leading-[44px] tracking-[0.01241px] font-display' },
  md:    { d: 'text-[28px] leading-[36px] tracking-[-0.84px] font-display', c: 'text-[20.44px] leading-[36px] tracking-[0.01022px] font-display' },
  title: { d: 'text-[19px] leading-[28px] tracking-[-0.57px]',              c: 'text-[13.87px] leading-[28px] tracking-[0.006935px]' },
  body:  { d: 'text-[15px] leading-[24px] tracking-[-0.45px]',              c: 'text-[10.95px] leading-[24px] tracking-[0.005475px]' },
};
const TONES = {
  default: 'text-text-money', in: 'text-text-money-in',
  out: 'text-text-money-out', pending: 'text-text-money-pending-or-null',
};

export function Money({ cents, size = 'body', tone, showSign = true }:
  { cents: number; size?: MoneySize; tone?: MoneyTone; showSign?: boolean }) {
  const neg = cents < 0;
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100).toLocaleString('en-US');
  const frac = String(abs % 100).padStart(2, '0');
  const auto: MoneyTone = tone ?? (neg ? 'out' : 'in');
  const s = SIZES[size];
  return (
    <span className={`inline-flex items-baseline ${TONES[auto]}`}>
      <span className={s.d}>{showSign && neg ? '−' : ''}${dollars}</span>
      <span className={s.c}>.{frac}</span>
    </span>
  );
}
```

Note `−` — the real minus sign, matching Mercury.

### Button

```tsx
type Variant = 'primary' | 'secondary' | 'tertiary' | 'bordered' | 'destructive';
type Size = 'sm' | 'md' | 'lg';   // 32px pill | 40px bordered | 40px CTA

const VARIANT = {
  primary:     'bg-bg-primary text-text-on-primary hover:bg-bg-primary-hovered',
  secondary:   'bg-bg-secondary text-text-on-secondary hover:bg-bg-secondary-hovered hover:text-text-on-secondary-hovered',
  tertiary:    'bg-transparent text-text-default hover:bg-bg-default-hovered',
  bordered:    'bg-bg-default text-text-emphasized border border-border-input-emphasized hover:bg-bg-default-hovered',
  destructive: 'bg-bg-destructive text-text-destructive hover:bg-bg-destructive-hovered',
};
const SIZE = {
  sm: 'h-8 px-4 rounded-[16px] text-[15px]',
  md: 'h-10 px-3 rounded-[8px] text-[15px]',
  lg: 'h-10 px-8 rounded-[26px] text-[15px]',
};
```
Base: `inline-flex items-center gap-2 font-normal transition-colors duration-fast ease-transform whitespace-nowrap`.
With a leading icon, swap `px-4` for `pl-3 pr-4`; trailing icon `pl-4 pr-3`.

### DataTable densities

| Density | th height | th font | td height | td font | border |
|---|---|---|---|---|---|
| `compact` (Cards) | 33px | 12px | 58px | 14px | 0.5px |
| `default` (Transactions) | 40px | 13px | 49px | 15px | 1px |
| `comfortable` (Accounts) | 37px | 13px | 65px | 15px | 1px |

Header cells: `text-text-tertiary tracking-[0.1px]`, `padding: 8px 16px`.
Rows: `border-b border-border-default hover:bg-bg-default-hovered`.

### Badge

```tsx
const TONE = {
  success:     'bg-bg-success text-text-success',
  error:       'bg-bg-error text-text-error',
  warning:     'bg-bg-warning text-text-warning',
  info:        'bg-bg-highlight text-blue-magic-600',
  neutral:     'bg-bg-secondary text-text-default',
  brand:       'bg-bg-emphasized text-text-focused',
};
// base: 'inline-flex items-center h-5 px-2 rounded-[100px] text-[12px] tracking-[0.2px]'
```

### Sidebar item

```tsx
<a className={[
  'flex items-center gap-2 h-8 pl-0.5 pr-1.5 py-1 rounded-lg text-[14px] leading-5',
  'transition-colors duration-fast',
  active
    ? 'bg-bg-secondary text-text-emphasized'
    : 'text-text-default hover:bg-bg-default-hovered',
].join(' ')} />
```

### Menu / popover

```tsx
<div className="min-w-[205px] p-1 rounded-lg bg-bg-surface-floating shadow-popover">
  {/* items: h-8 px-3 rounded-sm text-[15px] hover:bg-bg-default-hovered */}
</div>
```

### Balance chart (Recharts)

```tsx
<AreaChart data={data}>
  <defs>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stopColor="var(--ds-data-visualization-area-primary-gradient-start)" />
      <stop offset="100%" stopColor="var(--ds-data-visualization-area-primary-gradient-stop)" />
    </linearGradient>
  </defs>
  <CartesianGrid stroke="var(--ds-data-visualization-tick-line)" vertical={false} />
  <XAxis
    tick={{ fill: 'var(--ds-text-tertiary)', fontSize: 12 }}
    axisLine={{ stroke: 'var(--ds-data-visualization-axis-line)' }}
    tickLine={false}
  />
  <Area
    type="monotone" dataKey="v"
    stroke="var(--ds-data-visualization-line-primary)" strokeWidth={1}
    fill="url(#area)" dot={false}
  />
</AreaChart>
```

---

## 5. App shell

```tsx
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-canvas">
      <aside className="fixed inset-y-0 left-0 w-sidebar bg-bg-sidebar border-r border-border-default flex flex-col">
        {/* org header, nav groups, bookmarks */}
      </aside>
      <div className="pl-sidebar">
        <header className="h-header flex items-center justify-between px-6">
          {/* search left, actions + avatar right */}
        </header>
        <main className="mx-auto max-w-content px-8 pt-6 pb-28">{children}</main>
      </div>
      <CommandFab />
    </div>
  );
}
```

`CommandFab`: `fixed bottom-7 right-7 h-14 w-14 rounded-composer bg-bg-surface-floating shadow-popover grid place-items-center`.

---

## 6. Build order

1. `tokens.css` + Tailwind config + `ThemeProvider` + the head script.
2. `Money`, `Button`, `Badge`, `Avatar`, `Card`, `Divider`.
3. `AppShell`, `Sidebar`, `Header`, `ProfileMenu` (with Appearance submenu — this proves theming end to end).
4. `DataTable` with all three densities + `EmptyState`.
5. `Input`, `Select`, `Toggle`, `Checkbox`, `Menu`, `Dialog`.
6. `BalanceChart`.
7. Pages in this order: Dashboard → Transactions → Accounts → Cards → Settings shell → the rest.

---

## 7. Self-check before calling it done

- [ ] Toggle dark ↔ light on every page — no hardcoded colour survives the flip.
- [ ] No literal hex in any `src/components/**` file (`grep -rE '#[0-9a-fA-F]{3,8}' src/components` returns nothing).
- [ ] Money renders cents at exactly 0.73× the dollar size, baseline-aligned, with `−` for negatives.
- [ ] Every 32px pill has a 16px radius; every 40px CTA has 26px.
- [ ] Body text is 15px/24px, table headers 13px/20px with `0.1px` tracking.
- [ ] Sidebar is exactly 220px, header 48px, content max-width 968px.
- [ ] `:focus-visible` shows a 1px ring in `--ds-border-focus-ring`, not the UA outline.
- [ ] Compare side by side with `preview.html` in both themes.
