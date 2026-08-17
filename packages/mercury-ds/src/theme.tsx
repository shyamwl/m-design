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
  // Deliberately NOT seeded from localStorage. Under SSR the server has no
  // localStorage, so a seeded initializer makes the first client render differ
  // from the server markup — and React does not patch mismatched attributes
  // ("A tree hydrated but some attributes ... didn't match. This won't be
  // patched up."). The wrapper below would keep the server's theme forever
  // while <html> got the right one from the effect, leaving the whole subtree
  // on the wrong palette until something else forced a re-render.
  //
  // Instead: render defaultPref on both sides, then adopt the stored
  // preference in an effect. See the `mounted` note on the wrapper for why
  // this does not flash.
  const [pref, setPref] = useState<ThemePref>(defaultPref);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (storageKey && typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(storageKey) as ThemePref | null;
      if (stored === 'dark' || stored === 'light' || stored === 'system') setPref(stored);
    }
  }, [storageKey]);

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
    // Guarded on `mounted` so the initial defaultPref render cannot overwrite
    // the user's stored preference before the effect above has read it.
    if (!mounted) return;
    if (storageKey && typeof localStorage !== 'undefined') localStorage.setItem(storageKey, pref);
  }, [pref, storageKey, mounted]);

  useEffect(() => {
    if (!syncDocument || typeof document === 'undefined') return;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
  }, [resolved, syncDocument]);

  const value = useMemo(() => ({ pref, setPref, resolved }), [pref, resolved]);

  return (
    <ThemeCtx.Provider value={value}>
      {/*
        Before mount we omit data-theme entirely rather than guessing, so the
        subtree inherits the value the blocking <head> script already stamped on
        <html> — the correct theme on the very first paint, with no flash and
        nothing for React to mismatch. After mount we stamp the resolved value.

        When syncDocument is false there is no <html> stamp to inherit, so the
        wrapper must carry the attribute from the start.
      */}
      <div
        className={className ? `mds-root ${className}` : 'mds-root'}
        {...(mounted || !syncDocument ? { 'data-theme': resolved } : {})}
      >
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}

/** Read and change the active theme from anywhere inside <ThemeProvider>. */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeCtx);
}
