import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './Icon';

export interface HeaderProps {
  /** Placeholder for the search affordance on the left. */
  searchPlaceholder?: string;
  /** Replace the whole left slot (e.g. a page title on a settings shell). */
  leading?: ReactNode;
  /** Right-hand actions — icon buttons, a Move money button, the avatar. */
  actions?: ReactNode;
  /** 48px dashboard bar (default) or the 64px settings bar. */
  variant?: 'dashboard' | 'settings';
  className?: string;
}

/**
 * The top bar: 48px on the dashboard, 64px in the settings shell, transparent
 * over the canvas. Search sits left, actions right.
 *
 * @example
 * <Header actions={<><IconButton aria-label="Notifications" shape="tiny"><Icon name="bell" /></IconButton><Avatar name="Priya Raman" /></>} />
 */
export function Header({
  searchPlaceholder = 'Search for anything',
  leading,
  actions,
  variant = 'dashboard',
  className,
}: HeaderProps) {
  return (
    <header className={cx('mds-header', variant === 'settings' && 'mds-header--settings', className)}>
      {leading ?? (
        <div className="mds-header__search">
          <Icon name="search" />
          <span>{searchPlaceholder}</span>
        </div>
      )}
      <div className="mds-header__actions">{actions}</div>
    </header>
  );
}
