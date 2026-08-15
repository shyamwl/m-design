---
category: Theming
---

**Required at the root of every tree.** `tokens.css` defines the semantic layer only inside `[data-theme="dark"]` and `[data-theme="light"]` blocks, so nothing is styled without a `data-theme` ancestor — this component stamps it (and mirrors it onto `<html>`).

`defaultPref` accepts `system` | `dark` | `light`. Read and change it anywhere below with `useTheme()`.
