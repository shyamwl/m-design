import { cx } from '../lib/cx';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

/**
 * A 1px rule in `--ds-border-default`. Settings pages put one between every
 * field row; `SettingsRow` already carries its own.
 *
 * @example
 * <Divider />
 */
export function Divider({ orientation = 'horizontal', className }: DividerProps) {
  return (
    <hr
      className={cx('mds-divider', orientation === 'vertical' && 'mds-divider--vertical', className)}
      aria-orientation={orientation}
    />
  );
}
