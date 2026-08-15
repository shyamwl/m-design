import type { SVGProps } from 'react';

export type IconName =
  | 'home'
  | 'card'
  | 'transactions'
  | 'accounts'
  | 'payments'
  | 'invoicing'
  | 'search'
  | 'bell'
  | 'settings'
  | 'plus'
  | 'check'
  | 'close'
  | 'chevron-down'
  | 'chevron-right'
  | 'chevron-left'
  | 'arrow-up-right'
  | 'arrow-down-left'
  | 'eye-off'
  | 'sparkle'
  | 'calendar'
  | 'user'
  | 'key';

/** 16px stroked glyphs at weight 1.5 — the icon vocabulary Mercury's chrome uses. */
const PATHS: Record<IconName, string> = {
  home: 'M2.5 6.5 8 2l5.5 4.5V13a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V6.5Z',
  card: 'M2 4.5h12v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-7Zm0 2.5h12',
  transactions: 'M3 5.5h10M3 5.5 5.5 3M13 10.5H3M13 10.5 10.5 13',
  accounts: 'M2.5 6.5 8 3l5.5 3.5M3.5 6.5v6M12.5 6.5v6M2 12.5h12',
  payments: 'M8 2.5v11M11 5.5c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2',
  invoicing: 'M4 2.5h8v11l-2-1.2-2 1.2-2-1.2-2 1.2v-11ZM6.5 6h3M6.5 9h3',
  search: 'M7.25 12a4.75 4.75 0 1 0 0-9.5 4.75 4.75 0 0 0 0 9.5ZM10.75 10.75 14 14',
  bell: 'M8 2.5a4 4 0 0 0-4 4c0 3-1 4-1 4h10s-1-1-1-4a4 4 0 0 0-4-4ZM6.5 13a1.75 1.75 0 0 0 3 0',
  settings:
    'M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM13 8a5.2 5.2 0 0 0-.1-1l1.2-.9-1.3-2.2-1.4.6a5 5 0 0 0-1.7-1L9.5 2h-3l-.2 1.5c-.6.2-1.2.6-1.7 1l-1.4-.6-1.3 2.2 1.2.9a5.2 5.2 0 0 0 0 2l-1.2.9 1.3 2.2 1.4-.6c.5.4 1 .8 1.7 1l.2 1.5h3l.2-1.5c.6-.2 1.2-.6 1.7-1l1.4.6 1.3-2.2-1.2-.9c.06-.3.1-.66.1-1Z',
  plus: 'M8 3.5v9M3.5 8h9',
  check: 'M3.5 8.5 6.5 11.5 12.5 5',
  close: 'M4 4l8 8M12 4l-8 8',
  'chevron-down': 'M4 6l4 4 4-4',
  'chevron-right': 'M6 4l4 4-4 4',
  'chevron-left': 'M10 4 6 8l4 4',
  'arrow-up-right': 'M5 11 11 5M6 5h5v5',
  'arrow-down-left': 'M11 5 5 11M10 11H5V6',
  'eye-off': 'M3 3l10 10M6.5 6.6A2 2 0 0 0 9.4 9.4M2 8s2.4-4 6-4c1 0 1.9.3 2.7.8M13.6 6.3c.3.5.4.9.4 1.7 0 0-2.4 4-6 4-.5 0-1-.1-1.4-.2',
  sparkle: 'M8 2.5 9.3 6.2 13 7.5l-3.7 1.3L8 12.5 6.7 8.8 3 7.5l3.7-1.3L8 2.5Z',
  calendar: 'M3 4.5h10v9H3v-9ZM3 7h10M5.5 2.5v3M10.5 2.5v3',
  user: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3.5 13.5c0-2 2-3.5 4.5-3.5s4.5 1.5 4.5 3.5',
  key: 'M10 3a3 3 0 1 1-2.6 4.5L3 12v1.5h2V12h1.5v-1.5H8l-.6-.6A3 3 0 0 1 10 3Zm.6 2.4h.01',
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  /** Square edge in px. Mercury's chrome uses 16; buttons 16, the FAB 24. */
  size?: number;
}

/**
 * An inline SVG glyph. Inherits `currentColor`, so it takes the colour of
 * whatever component it sits in — pass it to `Button.iconLeading`,
 * `SidebarItem.icon`, or `IconButton.children`.
 *
 * @example
 * <Button variant="primary" iconLeading={<Icon name="arrow-up-right" />}>Send</Button>
 */
export function Icon({ name, size = 16, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
