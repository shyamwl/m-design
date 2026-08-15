# Building with Mercury DS

## 1. Wrap the tree — nothing is styled without this

`tokens.css` defines every semantic colour **only** inside `[data-theme="dark"]`
and `[data-theme="light"]` blocks. With no `data-theme` ancestor, every
`var(--ds-*)` resolves to nothing and the UI renders unstyled. `ThemeProvider`
stamps it (on its own wrapper *and* `<html>`), so it is required at the root:

```jsx
<ThemeProvider defaultPref="dark">
  <AppShell sidebar={<Sidebar org="Northwind Hotels">…</Sidebar>} header={<Header />}>
    …
  </AppShell>
</ThemeProvider>
```

Dark is the system's home theme. `defaultPref` takes `dark` | `light` | `system`.

## 2. The styling idiom: components + tokens, NOT utility classes

This DS styles itself. The internal class names (`mds-btn`, `mds-card`, …) are
**implementation detail — never write them yourself**; they are not a public
vocabulary and inventing more of them produces nothing.

For your own layout glue, use the CSS variables. They work in plain `style`,
in a stylesheet, or as Tailwind arbitrary values against *stock* Tailwind with
no config:

```jsx
<div style={{ display: 'grid', gap: 'var(--ds-space-200)',
              background: 'var(--ds-background-surface-raised)',
              border: '1px solid var(--ds-border-default)',
              borderRadius: 'var(--ds-border-radius-large)' }} />

<div className="bg-[var(--ds-background-canvas)] text-[var(--ds-text-default)]" />
```

The families you will actually reach for:

| Family | Examples |
|---|---|
| Surface | `--ds-background-canvas`, `-default`, `-surface-raised`, `-surface-floating`, `-sidebar`, `-secondary` |
| Text | `--ds-text-default`, `-secondary`, `-tertiary`, `-title`, `-link`, `-money-in`, `-money-out` |
| Border | `--ds-border-default`, `-input`, `-input-emphasized`, `-focus-ring` |
| Space | `--ds-space-100` (8px) … `--ds-space-400` (32px); `--ds-space-gap-inline-md` |
| Radius | `--ds-border-radius-small` 4 · `-medium` 8 · `-large` 12 · `-round` |
| Type | `--ds-font-size-body-lg` (15/24), `-title-lg`, `-display-lg`; weights 360/380/400/480 |

**Never hardcode a hex.** A literal colour survives one theme and breaks in the
other — that is the single most common way to get this system wrong.

## 3. Three rules that are specific to Mercury

- **Every currency amount is `<Money cents={…} />`.** Never format money by
  hand. The two-span split (cents at 0.73× the dollars, baseline-aligned) and
  the true minus sign `−` are the most recognisable things in the system.
- **Pills use `radius = height / 2`.** A 32px control gets 16px; the 40px CTA
  gets 26px. `Button`'s `sm`/`md`/`lg` already encode this.
- **Weights are 360 / 380 / 400 / 480** — not 500/600/700.

## 4. Where the truth lives

- `_ds/<folder>/styles.css` → imports `tokens/tokens.css` (all 598 tokens, both
  themes), the fonts, and the component CSS. **Read it before styling anything.**
- `components/<group>/<Name>/<Name>.prompt.md` — per-component usage and props.
- Layout metrics are tokens too: `--layout-side-bar-width` 220px,
  `--layout-dashboard-top-bar-height` 48px, `--layout-dashboard-content-width` 968px.

## 5. A screen, idiomatically

```jsx
<ThemeProvider defaultPref="dark">
  <AppShell
    sidebar={
      <Sidebar org="Northwind Hotels">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />} active>Today</SidebarItem>
          <SidebarItem icon={<Icon name="calendar" />} trailing={<Badge variant="count">34</Badge>}>
            Arrivals
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    }
    header={<Header actions={<Button iconLeading={<Icon name="plus" />}>New booking</Button>} />}
    overlay={<CommandFab />}
  >
    <div style={{ display: 'grid', gap: 'var(--ds-space-300)' }}>
      <Card title="Room revenue">
        <Money cents={60350000} size="lg" tone="default" />
      </Card>
      <DataTable
        density="default"
        rows={arrivals}
        columns={[
          { key: 'guest', header: 'Guest' },
          { key: 'status', header: 'Status', render: (r) => <Badge tone="success">{r.status}</Badge> },
          { key: 'total', header: 'Folio total', align: 'right',
            render: (r) => <Money cents={r.total} tone="default" /> },
        ]}
      />
    </div>
  </AppShell>
</ThemeProvider>
```

**A note on the fonts:** Arcadia Text/Display are Mercury-proprietary and are
not shipped. `--ds-font-family-*` is bound to **Hanken Grotesk** (variable,
100–900, so the 360/380/480 weights are real) with **Roboto Mono** for the
monospace token. Use the tokens, not the family names.
