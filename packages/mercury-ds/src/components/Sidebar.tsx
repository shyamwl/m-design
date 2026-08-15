import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Avatar } from './Avatar';

export interface SidebarProps {
  /** Organisation name shown in the top row. */
  org?: string;
  /** Override the org glyph. Defaults to a 32px squared `Avatar` for `org`. */
  orgGlyph?: ReactNode;
  children?: ReactNode;
  /** Pinned to the bottom of the rail. */
  footer?: ReactNode;
  className?: string;
}

/**
 * The 220px fixed rail. Group `SidebarItem`s with `SidebarGroup` — each group
 * after the first draws the section divider automatically.
 *
 * @example
 * <Sidebar org="Northwind Hotels">
 *   <SidebarGroup>
 *     <SidebarItem icon={<Icon name="home" />} active>Dashboard</SidebarItem>
 *   </SidebarGroup>
 * </Sidebar>
 */
export function Sidebar({ org, orgGlyph, children, footer, className }: SidebarProps) {
  return (
    <nav className={cx('mds-sidebar', className)}>
      {org ? (
        <div className="mds-sidebar__org">
          {orgGlyph ?? <Avatar name={org} size={32} />}
          <span>{org}</span>
        </div>
      ) : null}
      {children}
      {footer ? <div style={{ marginTop: 'auto' }}>{footer}</div> : null}
    </nav>
  );
}

export interface SidebarGroupProps {
  /** 12px/480 uppercase-ish section header ("Bookmarks"). */
  label?: ReactNode;
  children?: ReactNode;
}

/** A divided group of nav rows inside `Sidebar`. */
export function SidebarGroup({ label, children }: SidebarGroupProps) {
  return (
    <div className="mds-sidebar__group">
      {label ? <div className="mds-sidebar__section">{label}</div> : null}
      {children}
    </div>
  );
}
