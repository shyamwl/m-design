import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import { Menu, MenuItem, MenuLabel, MenuSeparator } from './Menu';
import { Icon } from './Icon';
import type { ThemePref } from '../theme';

export interface ProfileMenuProps {
  name: string;
  email?: string;
  /** Current appearance preference — the submenu marks it selected. */
  themePref?: ThemePref;
  onThemeChange?: (pref: ThemePref) => void;
  /** Extra rows inserted above the appearance group. */
  children?: ReactNode;
  onSignOut?: () => void;
}

const APPEARANCE: Array<{ id: ThemePref; label: string }> = [
  { id: 'system', label: 'System' },
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
];

/**
 * The account popover, including the Appearance group that drives theming.
 * Wire `onThemeChange` to `useTheme().setPref` and this menu flips the whole
 * app between themes — the fastest way to prove your token wiring end to end.
 *
 * @example
 * const { pref, setPref } = useTheme();
 * <ProfileMenu name="Priya Raman" email="priya@northwind.co" themePref={pref} onThemeChange={setPref} />
 */
export function ProfileMenu({
  name,
  email,
  themePref = 'dark',
  onThemeChange,
  children,
  onSignOut,
}: ProfileMenuProps) {
  return (
    <Menu>
      <MenuItem icon={<Avatar name={name} size={24} />} trailing={undefined}>
        <span style={{ display: 'block' }}>{name}</span>
        {email ? (
          <span style={{ display: 'block', fontSize: 13, color: 'var(--ds-text-tertiary)' }}>
            {email}
          </span>
        ) : null}
      </MenuItem>
      <MenuSeparator />
      {children}
      <MenuLabel>Appearance</MenuLabel>
      {APPEARANCE.map((option) => (
        <MenuItem
          key={option.id}
          selected={themePref === option.id}
          onClick={() => onThemeChange?.(option.id)}
          trailing={themePref === option.id ? <Icon name="check" size={14} /> : undefined}
        >
          {option.label}
        </MenuItem>
      ))}
      <MenuSeparator />
      <MenuItem onClick={onSignOut}>Sign out</MenuItem>
    </Menu>
  );
}
