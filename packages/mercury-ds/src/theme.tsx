import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type ThemePref = 'system' | 'dark' | 'light';
export type ResolvedTheme = 'dark' | 'light';

interface ThemeContextValue {
  /** What the user asked for. */
  pref: ThemePref;
  setPref: (p: ThemePref) => void;
  /** What `system` actually resolved to — always a concrete theme. */
  resolved: ResolvedTheme;
}

const ThemeCtx = createContext<ThemeContextValue>({
  pref: 'dark',
  setPref: () => {},
  resolved: 'dark',
});

export interface ThemeProviderProps {
  children?: ReactNode;
  /** Initial preference. `system` follows prefers-color-scheme. Default `dark`. */
  defaultPref?: ThemePref;
  /** Persist the preference to localStorage under this key. Pass null to disable. */
  storageKey?: string | null;
  /** Also stamp data-theme on <html>, so page chrome outside the subtree retones. Default true. */
  syncDocument?: boolean;
  className?: string;
}

/**
 * The Mercury DS root. Stamps `data-theme` on its own wrapper — which is what
 * makes every `--ds-*` semantic token resolve — and mirrors it onto <html>.
 *
 * Nothing in this design system is styled without a `data-theme` ancestor:
 * tokens.css defines the semantic layer only inside `[data-theme="dark"]` and
 * `[data-theme="light"]` blocks. Wrap your app once, at the top.
 *
 * @example
 * <ThemeProvider defaultPref="dark">
 *   <AppShell sidebar={<Sidebar … />}>…</AppShell>
 * </ThemeProvider>
 */
export function ThemeProvider({
  children,
  defaultPref = 'dark',
  storageKey = 'theme',
  syncDocument = true,
  className,
}: ThemeProviderProps) {
  const [pref, setPref] = useState<ThemePref>(() => {
    if (storageKey && typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(storageKey) as ThemePref | null;
      if (stored === 'dark' || stored === 'light' || stored === 'system') return stored;
    }
    return defaultPref;
  });

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>('dark');

  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => setSystemTheme(mq.matches ? 'dark' : 'light');
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const resolved: ResolvedTheme = pref === 'system' ? systemTheme : pref;

  useEffect(() => {
    if (storageKey && typeof localStorage !== 'undefined') localStorage.setItem(storageKey, pref);
  }, [pref, storageKey]);

  useEffect(() => {
    if (!syncDocument || typeof document === 'undefined') return;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
  }, [resolved, syncDocument]);

  const value = useMemo(() => ({ pref, setPref, resolved }), [pref, resolved]);

  return (
    <ThemeCtx.Provider value={value}>
      <div className={className ? `mds-root ${className}` : 'mds-root'} data-theme={resolved}>
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}

/** Read and change the active theme from anywhere inside <ThemeProvider>. */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeCtx);
}
