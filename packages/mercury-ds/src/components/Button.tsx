import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'bordered'
  | 'destructive'
  | 'emphasized';

/** `sm` = the 32px pill (the signature control). `md` = 40px/8px radius. `lg` = the 40px/26px CTA. */
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeading?: ReactNode;
  iconTrailing?: ReactNode;
  /** Stretch to the container width. */
  block?: boolean;
  type?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
}

/**
 * The Mercury button. Defaults to the 32px pill — `radius = height / 2` is the
 * system's signature, so `sm` carries a 16px radius and the `lg` CTA 26px.
 *
 * Padding tightens on whichever side holds an icon, matching the measured
 * `4px 16px 4px 12px` / `4px 12px 4px 16px` insets.
 *
 * @example
 * <Button variant="primary" iconLeading={<Icon name="arrow-up-right" />}>Send</Button>
 * <Button variant="tertiary">Request</Button>
 */
export function Button({
  variant = 'primary',
  size = 'sm',
  iconLeading,
  iconTrailing,
  block,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const iconClass =
    iconLeading && iconTrailing
      ? 'mds-btn--icon-both'
      : iconLeading
        ? 'mds-btn--icon-leading'
        : iconTrailing
          ? 'mds-btn--icon-trailing'
          : null;

  return (
    <button
      type={type}
      className={cx(
        'mds-btn',
        `mds-btn--${variant}`,
        `mds-btn--${size}`,
        iconClass,
        block && 'mds-btn--block',
        className,
      )}
      {...rest}
    >
      {iconLeading}
      {children}
      {iconTrailing}
    </button>
  );
}
