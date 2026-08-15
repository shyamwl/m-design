import { Icon } from 'mercury-ds';
import type { IconName } from 'mercury-ds';

const ALL: IconName[] = [
  'home',
  'card',
  'transactions',
  'accounts',
  'payments',
  'invoicing',
  'search',
  'bell',
  'settings',
  'plus',
  'check',
  'close',
  'chevron-down',
  'chevron-right',
  'chevron-left',
  'arrow-up-right',
  'arrow-down-left',
  'eye-off',
  'sparkle',
  'calendar',
  'user',
  'key',
];

const label: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
  textAlign: 'center',
};

export function Gallery() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, padding: 8 }}>
      {ALL.map((n) => (
        <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--ds-background-secondary)',
              color: 'var(--ds-text-default)',
            }}
          >
            <Icon name={n} />
          </span>
          <span style={label}>{n}</span>
        </div>
      ))}
    </div>
  );
}

export function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end', padding: 8 }}>
      {[16, 20, 24, 32].map((s) => (
        <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'var(--ds-text-default)', display: 'inline-flex' }}>
            <Icon name="key" size={s} />
          </span>
          <span style={label}>
            {s}px
            <div style={{ fontSize: 10 }}>
              {s === 16 ? 'chrome' : s === 24 ? 'FAB' : s === 32 ? 'empty state' : 'nav'}
            </div>
          </span>
        </div>
      ))}
    </div>
  );
}

export function InheritsColour() {
  const tones = [
    { token: 'var(--ds-text-default)', name: 'text-default' },
    { token: 'var(--ds-text-secondary)', name: 'text-secondary' },
    { token: 'var(--ds-text-tertiary)', name: 'text-tertiary' },
    { token: 'var(--ds-text-success)', name: 'text-success' },
    { token: 'var(--ds-text-error)', name: 'text-error' },
    { token: 'var(--ds-text-focused)', name: 'text-focused' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 8 }}>
      {tones.map((t) => (
        <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 10, color: t.token }}>
          <Icon name="sparkle" />
          <Icon name="check" />
          <Icon name="bell" />
          <span style={{ fontSize: 13 }}>{t.name}</span>
        </div>
      ))}
    </div>
  );
}

export function InContext() {
  const nav: { icon: IconName; name: string; meta: string }[] = [
    { icon: 'home', name: 'Front desk', meta: '12 arrivals' },
    { icon: 'calendar', name: 'Reservations', meta: 'Aug 14' },
    { icon: 'key', name: 'Rooms', meta: '128 keys' },
    { icon: 'invoicing', name: 'Folios', meta: '9 open' },
    { icon: 'user', name: 'Guests', meta: '2,410' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 8 }}>
      {nav.map((n) => (
        <div
          key={n.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            height: 32,
            padding: '0 8px',
            borderRadius: 8,
            color: 'var(--ds-text-secondary)',
            fontSize: 14,
          }}
        >
          <Icon name={n.icon} />
          <span style={{ flex: 1 }}>{n.name}</span>
          <span style={{ fontSize: 12, color: 'var(--ds-text-tertiary)' }}>{n.meta}</span>
          <Icon name="chevron-right" />
        </div>
      ))}
    </div>
  );
}
