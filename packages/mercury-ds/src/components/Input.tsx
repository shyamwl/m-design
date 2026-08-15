import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Field label rendered above the control. */
  label?: ReactNode;
  /** Helper text below the control. Turns red when `error` is set. */
  hint?: ReactNode;
  /** Error message — replaces `hint` and switches the control to the error treatment. */
  error?: ReactNode;
  /** 40px default, or the 32px compact variant. */
  size?: 'md' | 'sm';
}

/**
 * The 40px text input: 8px radius, translucent fill, and a focus treatment that
 * draws an accent underline rather than a heavy ring. The compact `sm` size is
 * the 32px inline variant.
 *
 * @example
 * <Input label="Guest email" placeholder="name@company.com" />
 * <Input label="Rate" defaultValue="18500" error="Must be below the rack rate" />
 */
export function Input({ label, hint, error, size = 'md', className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const message = error ?? hint;

  return (
    <div className="mds-field">
      {label ? (
        <label className="mds-field__label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={cx(
          'mds-input',
          size === 'sm' && 'mds-input--sm',
          error && 'mds-input--error',
          className,
        )}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {message ? (
        <span className={cx('mds-field__hint', error && 'mds-field__hint--error')}>{message}</span>
      ) : null}
    </div>
  );
}
