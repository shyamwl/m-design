import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type BannerTone = 'neutral' | 'highlight' | 'success' | 'warning' | 'error';

export interface BannerProps {
  title?: ReactNode;
  children?: ReactNode;
  tone?: BannerTone;
  /** Leading glyph or illustration. */
  icon?: ReactNode;
  /** Buttons — conventionally a primary + secondary 32px pill pair. */
  actions?: ReactNode;
  /** Renders a tertiary dismiss control in the top-right. */
  onDismiss?: () => void;
  className?: string;
}

/**
 * The inline callout: 12px radius, 20-24px inset, 17px/480 title over 15px
 * secondary body. `neutral` sits on the card surface; the tinted tones drop
 * the border and use the matching status wash.
 *
 * @example
 * <Banner title="SMS receipt matching" actions={<Button size="sm">Turn on</Button>}>
 *   Reply to a text to attach a receipt the moment a card is charged.
 * </Banner>
 */
export function Banner({
  title,
  children,
  tone = 'neutral',
  icon,
  actions,
  onDismiss,
  className,
}: BannerProps) {
  return (
    <div className={cx('mds-banner', tone !== 'neutral' && `mds-banner--${tone}`, className)}>
      {icon}
      <div className="mds-banner__content">
        {title ? <p className="mds-banner__title">{title}</p> : null}
        {children ? <p className="mds-banner__body">{children}</p> : null}
        {actions ? <div className="mds-banner__actions">{actions}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="mds-icon-btn mds-icon-btn--tiny"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
