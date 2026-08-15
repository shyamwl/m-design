import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface EmptyStateProps {
  title: ReactNode;
  /** One or two lines explaining what would appear here. */
  body?: ReactNode;
  /** Optional glyph or illustration above the title. */
  icon?: ReactNode;
  /** Buttons — conventionally one primary 32px pill. */
  actions?: ReactNode;
  className?: string;
}

/**
 * The centred empty message used inside tables and content wells: a 17px
 * secondary title over 15px tertiary body.
 *
 * @example
 * <EmptyState title="No arrivals today" body="Bookings due to check in will appear here."
 *   actions={<Button>New booking</Button>} />
 */
export function EmptyState({ title, body, icon, actions, className }: EmptyStateProps) {
  return (
    <div className={cx('mds-empty', className)}>
      {icon}
      <p className="mds-empty__title">{title}</p>
      {body ? <p className="mds-empty__body">{body}</p> : null}
      {actions ? <div className="mds-empty__actions">{actions}</div> : null}
    </div>
  );
}
