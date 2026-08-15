import { useId } from 'react';
import type { ReactNode, SelectHTMLAttributes } from 'react';
import { cx } from '../lib/cx';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Options to render. Ignored when you pass `children` instead. */
  options?: SelectOption[];
  /** Leading placeholder rendered as a disabled first option. */
  placeholder?: string;
}

/**
 * The combobox-style select: the text-input shell plus a 24px chevron well on
 * the trailing edge.
 *
 * @example
 * <Select label="Room type" options={[{ value: 'dlx', label: 'Deluxe king' }]} />
 */
export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  className,
  id,
  children,
  ...rest
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const message = error ?? hint;

  return (
    <div className="mds-field">
      {label ? (
        <label className="mds-field__label" htmlFor={selectId}>
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        className={cx('mds-select', error && 'mds-input--error', className)}
        aria-invalid={error ? true : undefined}
        {...rest}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {children ??
          options?.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
      </select>
      {message ? (
        <span className={cx('mds-field__hint', error && 'mds-field__hint--error')}>{message}</span>
      ) : null}
    </div>
  );
}
