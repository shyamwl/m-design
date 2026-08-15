import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './Icon';
import { SidebarGroup } from './Sidebar';
import { SidebarItem } from './SidebarItem';

export interface SettingsShellProps {
  /** Rail content — conventionally `SidebarGroup`s of `SidebarItem`s. */
  nav?: ReactNode;
  /** Label on the back row at the top of the rail. */
  backLabel?: string;
  onBack?: () => void;
  /** Page heading above the rows. */
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * The settings variant of the shell: the same 220px rail with a `‹ Settings`
 * back row and grouped labels, over a 64px header. Fill the content column
 * with `SettingsRow`s.
 *
 * @example
 * <SettingsShell title="Security" nav={<SidebarGroup label="Personal"><SidebarItem active>Security</SidebarItem></SidebarGroup>}>
 *   <SettingsRow label="Two-factor" value="Authenticator app" action={<Button variant="bordered" size="md">Change</Button>} />
 * </SettingsShell>
 */
export function SettingsShell({
  nav,
  backLabel = 'Settings',
  onBack,
  title,
  children,
  className,
}: SettingsShellProps) {
  return (
    <div className={cx('mds-shell', className)}>
      <nav className="mds-sidebar">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="chevron-left" />} onClick={onBack}>
            {backLabel}
          </SidebarItem>
        </SidebarGroup>
        {nav}
      </nav>
      <div className="mds-shell__main">
        <header className="mds-header mds-header--settings">
          {title ? (
            <div style={{ fontSize: 19, color: 'var(--ds-text-title)', letterSpacing: '-0.57px' }}>
              {title}
            </div>
          ) : null}
        </header>
        <main className="mds-shell__content">{children}</main>
      </div>
    </div>
  );
}
