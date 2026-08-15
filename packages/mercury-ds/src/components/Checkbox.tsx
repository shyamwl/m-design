import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface CheckboxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  children?: ReactNode;
  disabled?: boolean;
  name?: string;
  className?: string;
}

/**
 * A 16px checkbox on a 4px radius — checked fills with brand indigo and a white
 * check. Table selection columns use it with no label.
 *
 * @example
 * <Checkbox checked={agreed} onChange={setAgreed}>Email the folio</Checkbox>
 */
export function Checkbox({ checked, onChange, children, disabled, name, className }: CheckboxProps) {
  return (
    <label
      className={cx(
        'mds-checkbox',
        checked && 'mds-checkbox--checked',
        disabled && 'mds-checkbox--disabled',
        className,
      )}
    >
      <input
        type="checkbox"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="mds-checkbox__box">
        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {children ? <span>{children}</span> : null}
    </label>
  );
}
