import { AvatarStack } from 'mercury-ds';

const crew = [
  'Priya Raman',
  'Sam Okafor',
  'Marcus Bell',
  'Yuki Sato',
  'Lena Vogt',
  'Mei Chen',
  'Zara Malik',
];

const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

export function Default() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        margin: 8,
        padding: 16,
        borderRadius: 12,
        border: '1px solid var(--ds-border-default)',
        background: 'var(--ds-background-surface-raised)',
      }}
    >
      <div>
        <div style={{ fontSize: 17, color: 'var(--ds-text-default)' }}>Room 901 turnover</div>
        <div style={{ ...label, marginTop: 4 }}>Riverside suite · due 14:00</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <AvatarStack names={crew.slice(0, 5)} size={28} />
        <span style={{ fontSize: 14, color: 'var(--ds-text-secondary)' }}>
          Priya, Sam and 3 others assigned
        </span>
      </div>
    </div>
  );
}

export function Sizes() {
  const sizes = [20, 24, 28, 32, 40] as const;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      {sizes.map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ ...label, width: 40, flex: 'none' }}>{s}px</span>
          <AvatarStack names={crew.slice(0, 4)} size={s} />
        </div>
      ))}
    </div>
  );
}

export function Overflow() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      {[2, 3, 4, 6].map((m) => (
        <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ ...label, width: 56, flex: 'none' }}>max {m}</span>
          <AvatarStack names={crew} size={28} max={m} />
        </div>
      ))}
    </div>
  );
}

export function ShiftBoard() {
  const teams = [
    { team: 'Front desk', names: ['Priya Raman', 'Marcus Bell', 'Mei Chen'] },
    { team: 'Housekeeping', names: crew },
    { team: 'Concierge', names: ['Lena Vogt', 'Omar Farouk'] },
    { team: 'Maintenance', names: ['Yuki Sato'] },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 8px' }}>
      {teams.map((t) => (
        <div
          key={t.team}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '12px 4px',
            borderBottom: '1px solid var(--ds-border-default)',
          }}
        >
          <div>
            <div style={{ fontSize: 15, color: 'var(--ds-text-default)' }}>{t.team}</div>
            <div style={{ ...label, fontSize: 12 }}>
              {t.names.length} {t.names.length === 1 ? 'person' : 'people'} on shift
            </div>
          </div>
          <AvatarStack names={t.names} size={24} max={4} />
        </div>
      ))}
    </div>
  );
}
