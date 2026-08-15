import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface MenuProps {
  children?: ReactNode;
  className?: string;
}

/**
 * The floating surface behind menus, popovers and dropdowns: 8px radius, 4px
 * inset, `--ds-shadow-popover`, minimum 205px wide. Compose it from
 * `MenuItem`, `MenuLabel` and `MenuSeparator`.
 *
 * Menu renders in place — position it yourself (or inside a popover library);
 * the DS owns the surface, not the placement.
 *
 * @example
 * <Menu>
 *   <MenuLabel>Appearance</MenuLabel>
 *   <MenuItem selected>Dark</MenuItem>
 *   <MenuItem>Light</MenuItem>
 * </Menu>
 */
export function Menu({ children, className }: MenuProps) {
  return (
    <div className={cx('mds-menu', className)} role="menu">
      {children}
    </div>
  );
}

export interface MenuItemProps {
  children?: ReactNode;
  /** Renders the label at weight 480, matching a selected listbox option. */
  selected?: boolean;
  /** Tone the item for a destructive action. */
  destructive?: boolean;
  icon?: ReactNode;
  /** Trailing content — a shortcut hint, a check, a chevron for a submenu. */
  trailing?: ReactNode;
  onClick?: () => void;
  className?: string;
}

/** A 32px row inside `Menu`. */
export function MenuItem({
  children,
  selected,
  destructive,
  icon,
  trailing,
  onClick,
  className,
}: MenuItemProps) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cx(
        'mds-menu__item',
        selected && 'mds-menu__item--selected',
        destructive && 'mds-menu__item--destructive',
        className,
      )}
    >
      {icon}
      <span style={{ flex: 1 }}>{children}</span>
      {trailing}
    </button>
  );
}

/** A 12px/480 section header inside `Menu`. */
export function MenuLabel({ children }: { children?: ReactNode }) {
  return <div className="mds-menu__label">{children}</div>;
}

/** A hairline rule between groups of `MenuItem`s. */
export function MenuSeparator() {
  return <div className="mds-menu__separator" role="separator" />;
}
