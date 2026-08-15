import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface AppShellProps {
  /** The 220px rail — pass a `<Sidebar>`. */
  sidebar?: ReactNode;
  /** The top bar — pass a `<Header>`. */
  header?: ReactNode;
  children?: ReactNode;
  /** Rendered after the content column, for a `CommandFab` or a toast region. */
  overlay?: ReactNode;
  /** Let the content column run full-bleed instead of the 968px column. */
  fullWidth?: boolean;
  className?: string;
}

/**
 * The application frame: fixed 220px rail, top bar, and a 968px content column
 * centred beneath it with the measured 24/32/112px insets.
 *
 * Every screen in this system starts here. Put it inside `<ThemeProvider>`.
 *
 * @example
 * <ThemeProvider>
 *   <AppShell sidebar={<Sidebar org="Northwind Hotels">…</Sidebar>} header={<Header />}>
 *     <h1>Today</h1>
 *   </AppShell>
 * </ThemeProvider>
 */
export function AppShell({
  sidebar,
  header,
  children,
  overlay,
  fullWidth,
  className,
}: AppShellProps) {
  return (
    <div className={cx('mds-shell', className)}>
      {sidebar}
      <div className="mds-shell__main">
        {header}
        <main className="mds-shell__content" style={fullWidth ? { maxWidth: 'none' } : undefined}>
          {children}
        </main>
      </div>
      {overlay}
    </div>
  );
}
