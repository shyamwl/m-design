import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './Icon';

export interface CommandFabProps {
  'aria-label'?: string;
  onClick?: () => void;
  /** Override the glyph. Defaults to the 24px sparkle. */
  children?: ReactNode;
  className?: string;
}

/**
 * The 56px command launcher pinned to the bottom-right of the shell, on the
 * floating surface with the popover shadow and a 20px radius.
 *
 * Pass it to `AppShell.overlay` so it sits above the content column.
 *
 * @example
 * <AppShell overlay={<CommandFab onClick={openCommand} />}>…</AppShell>
 */
export function CommandFab({
  'aria-label': ariaLabel = 'Open command',
  onClick,
  children,
  className,
}: CommandFabProps) {
  return (
    <button type="button" className={cx('mds-fab', className)} aria-label={ariaLabel} onClick={onClick}>
      {children ?? <Icon name="sparkle" size={24} />}
    </button>
  );
}
