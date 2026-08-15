import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface ToggleProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Label rendered beside the track. */
  children?: ReactNode;
  disabled?: boolean;
  name?: string;
  className?: string;
}

/**
 * The 20px switch — track radius is exactly half its height, the knob a white
 * circle. On is always brand indigo, in both themes.
 *
 * @example
 * <Toggle checked={enabled} onChange={setEnabled}>Auto-assign rooms</Toggle>
 */
export function Toggle({ checked, onChange, children, disabled, name, className }: ToggleProps) {
  return (
    <label
      className={cx(
        'mds-toggle',
        checked && 'mds-toggle--on',
        disabled && 'mds-toggle--disabled',
        className,
      )}
    >
      <input
        type="checkbox"
        role="switch"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="mds-toggle__track">
        <span className="mds-toggle__knob" />
      </span>
      {children ? <span>{children}</span> : null}
    </label>
  );
}
