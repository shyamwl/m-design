import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface DialogProps {
  /** When false, nothing renders. */
  open?: boolean;
  title?: ReactNode;
  children?: ReactNode;
  /** Footer actions — conventionally a tertiary cancel plus a primary confirm. */
  footer?: ReactNode;
  onClose?: () => void;
  className?: string;
}

/**
 * A modal on the 24px-radius dialog surface, behind the measured scrim. The
 * scrim is `position: absolute`, so the dialog fills whatever positioned
 * container you render it into rather than escaping to the viewport.
 *
 * @example
 * <Dialog open title="Cancel this booking?" footer={
 *   <><Button variant="tertiary">Keep</Button><Button variant="destructive">Cancel booking</Button></>
 * }>
 *   The guest will be refunded in full.
 * </Dialog>
 */
export function Dialog({ open = true, title, children, footer, onClose, className }: DialogProps) {
  if (!open) return null;
  return (
    <div className="mds-dialog-scrim" onClick={onClose} role="presentation">
      <div
        className={cx('mds-dialog', className)}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {title ? <h2 className="mds-dialog__title">{title}</h2> : null}
        <div className="mds-dialog__body">{children}</div>
        {footer ? <div className="mds-dialog__footer">{footer}</div> : null}
      </div>
    </div>
  );
}
