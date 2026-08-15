import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface SettingsRowProps {
  /** Left column, 220px, tertiary text. */
  label: ReactNode;
  /** Middle column — the current value. */
  value?: ReactNode;
  /** Right column — a button, a `Toggle`, a link. */
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * The label / value / action row that makes up every settings page, with the
 * full-width divider and ~24px vertical rhythm.
 *
 * @example
 * <SettingsRow label="Property name" value="Northwind Riverside"
 *   action={<Button variant="bordered" size="md">Edit</Button>} />
 */
export function SettingsRow({ label, value, action, children, className }: SettingsRowProps) {
  return (
    <div className={cx('mds-settings-row', className)}>
      <div className="mds-settings-row__label">{label}</div>
      <div className="mds-settings-row__value">{children ?? value}</div>
      {action ? <div className="mds-settings-row__action">{action}</div> : null}
    </div>
  );
}
