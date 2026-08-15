import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface SidebarItemProps {
  children?: ReactNode;
  /** 16px glyph in the leading slot. Sub-items conventionally have none. */
  icon?: ReactNode;
  active?: boolean;
  /** Indent ~20px for a second-level item (Accounts › Financing). */
  sub?: boolean;
  /** 13px secondary line under the label — used by bookmark rows. */
  sublabel?: ReactNode;
  /** Trailing slot — a count badge, a chevron. */
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * A 32px nav row. Active state is the tinted pill (`--ds-background-secondary`)
 * with the label promoted to `--ds-text-title`; hover is the lighter wash.
 *
 * @example
 * <SidebarItem icon={<Icon name="home" />} active>Dashboard</SidebarItem>
 * <SidebarItem sub>Financing</SidebarItem>
 */
export function SidebarItem({
  children,
  icon,
  active,
  sub,
  sublabel,
  trailing,
  href,
  onClick,
  className,
}: SidebarItemProps) {
  const content = (
    <>
      {icon ? <span className="mds-sidebar-item__icon">{icon}</span> : null}
      <span className="mds-sidebar-item__label">
        {children}
        {sublabel ? <div className="mds-sidebar-item__sublabel">{sublabel}</div> : null}
      </span>
      {trailing}
    </>
  );

  const classes = cx(
    'mds-sidebar-item',
    active && 'mds-sidebar-item--active',
    sub && 'mds-sidebar-item--sub',
    className,
  );

  if (href) {
    return (
      <a className={classes} href={href} aria-current={active ? 'page' : undefined}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick} aria-current={active ? 'page' : undefined}>
      {content}
    </button>
  );
}
